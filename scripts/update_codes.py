#!/usr/bin/env python3
"""Daily codes check for animepixellegends.online (CF Pages + data/codes.json).

Design rules (skill 5.2-5):
  - multi-source scrape with retries; two extractor patterns (HTML table cells + plain-text heuristics)
  - case-insensitive diff (trackers drift on capitalisation)
  - CONSERVATIVE: only ADDS codes that >= MIN_SOURCES independent trackers list as active.
    Never auto-expires a code (a failed scrape must not wipe the table); expiry is a human/AI weekly check.
  - no change -> exit 0 without touching anything. change -> update JSON -> commit (repo identity) -> push ->
    `npm run deploy` (CF Pages direct upload; push alone does NOT deploy) -> IndexNow.
Usage: python scripts/update_codes.py [--dry-run]
"""
import json, re, sys, subprocess, time, urllib.request, urllib.error, os
from pathlib import Path

ROOT = Path(__file__).parent.parent
DATA = ROOT / "data" / "codes.json"
MIN_SOURCES = 2
PROXY = os.environ.get("CODES_PROXY", "http://127.0.0.1:7897")
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36"

# Trackers that render codes in server HTML (curl-able). CF-protected outlets (PGG) are excluded.
SOURCES = {
    # "dexerto" is intentionally excluded: its code table is client-rendered (curl sees only the TOC).
    # Manual reference: https://www.dexerto.com/roblox/anime-pixel-legends-codes-3433958
    "beebom":      "https://beebom.com/anime-pixel-legends-codes",
    "techwiser":   "https://techwiser.com/anime-pixel-legends-codes",
    "timesaver":   "https://timesaver.gg/blog/anime-pixel-legends-codes",
    "gamesgg":     "https://games.gg/roblox/guides/anime-pixel-legends-codes",
    "org":         "https://animepixellegends.org/codes/",
    "com":         "https://animepixellegends.com/codes",
}
# Strings that look like codes but are not
STOP = {"UPDATE", "NEW", "FAQ", "RSS", "URL", "SEO", "API", "CPU", "GPU", "HTML", "CSS", "USA", "VIP", " roblox ".strip().upper(),
        "MAINTENANCE", "DECEMBER", "REDEEM", "CODES", "CODE", "ACTIVE", "EXPIRED", "REWARDS", "GEMS", "ORE", "CREST", "ROLLS", "TOKENS",
        "COPY", "ROBLOX", "WIKI", "ENTER", "HOME", "TIER", "LIST", "BEST", "TEAM", "GUIDE", "PLAY", "MORE", "FREE", "CLAIM", "WORKING",
        "SORRY", "THANK", "THANKS", "JUSTICE", "PIXEL", "LEGENDS", "ANIME",
        "UPD", "UPD3", "UPD2", "UPD1", "SH0Y0SAN", "SH0Y0", "FAIRSGAMES", "FAIRS", "GAMES", "DISCORD", "SERVER", "IMAGE", "VIA",
        "SCREENSHOT", "TABLE", "ROW", "CLICK", "BUTTON", "ICON", "LEFT", "SIDE", "MENU", "TEXT", "BOX", "CASE", "SENSITIVE"}
# Codes in this game are mostly ALL-CAPS but at least one is mixed-case (Sorryreset!). Match the token shape
# case-insensitively and keep the surface form; a token only counts as a code if it is ALL-CAPS or is a
# known/whitelisted mixed-case string, so ordinary English words are not swept in.
# NB: no trailing \b after the optional '!' — a word boundary after '!' would only match if the next char is
# a word char, which drops the '!' from "Sorryreset! Copy". Lookaround keeps the punctuation in the token.
CODE_RE = re.compile(r"(?<![A-Za-z0-9_])([A-Za-z0-9][A-Za-z0-9_]{3,24}!?)(?![A-Za-z0-9_])")
MIXED_OK = {"sorryreset!"}   # verified mixed-case codes (lower-case; compared with c.lower())

def norm(c: str) -> str:
    """Comparison key: upper-case, punctuation stripped. 'Sorryreset!' == 'SORRYRESET' == 'sorryreset.'"""
    return re.sub(r"[^A-Z0-9]", "", c.upper())

# Known tracker typos -> the real code (beebom drops the leading J on JUSTICEFORCRYUX!)
TYPO_FIX = {"USTICEFORCRYUX": "JUSTICEFORCRYUX!"}   # keyed by norm(); beebom drops the leading J
def fix_typo(c: str) -> str:
    return TYPO_FIX.get(norm(c), c)

def fetch(url, tries=3):
    last = None
    for i in range(tries):
        try:
            op = urllib.request.build_opener(urllib.request.ProxyHandler({"http": PROXY, "https": PROXY}))
            req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept-Language": "en-US,en;q=0.9"})
            with op.open(req, timeout=35) as r:
                return r.read().decode("utf-8", "ignore")
        except Exception as e:
            last = e; time.sleep(3)
    print(f"  ! fetch failed {url}: {last}")
    return ""

def to_text(html):
    h = re.sub(r"<(script|style|noscript|svg)[^>]*>.*?</\1>", " ", html, flags=re.S | re.I)
    h = re.sub(r"<(br|/p|/div|/li|/h\d|/tr|/td|/th)[^>]*>", "\n", h, flags=re.I)
    import html as _h
    return _h.unescape(re.sub(r"<[^>]+>", " ", h))

HEADING_RE = re.compile(r"expired (anime pixel legends )?codes|inactive codes|codes (that )?(have )?expired|expired list")

def split_active_expired(text):
    """Return (active_text, expired_text). Pages put a table-of-contents at the top that ALSO contains the
    words 'Expired codes', so the first match is the TOC, not the section. Use the LAST heading-like match
    whose position is past the page's first 'active codes' heading, and prefer a match that is followed by
    a known code within ~400 chars (a real section, not a nav link)."""
    low = text.lower()
    ms = list(HEADING_RE.finditer(low))
    if not ms: return text, ""
    first_active = low.find("active codes")
    best = None
    for m in ms:
        if first_active != -1 and m.start() < first_active: continue   # TOC before the real content
        window = low[m.end(): m.end() + 400]
        if re.search(r"\b(UPDATE3!|PIXELLEGENDS|RELEASE|THANKYOU1|UPDATE2|QOLUPDATE|SORRY4BUGS|THANKS1K|THANK YOU)\b", window):
            best = m
    cut = best.start() if best else ms[-1].start()
    return text[:cut], text[cut:]

def extract(text):
    codes = set()
    for c in CODE_RE.findall(text):
        # keep ALL-CAPS tokens; drop ordinary Title/lowercase words — UNLESS the token normalises to a code we
        # already record (so a mixed-case code like "Sorryreset!" is always recognised, whatever its casing)
        if c.rstrip("!") != c.rstrip("!").upper() and norm(c) not in KNOWN_NORM and c.lower() not in MIXED_OK:
            continue
        cu = c.upper()
        if norm(cu) in STOP: continue
        if re.fullmatch(r"\d+", cu): continue              # pure numbers
        if len(re.sub(r"[^A-Z]", "", cu)) < 3: continue   # needs letters
        # must look code-like: has a digit, or an underscore, or a '!', or is >= 2 dictionary-ish words joined,
        # or is already known. Plain single English words in caps (HTTP, ALERTS, EVERYTHING) are noise.
        letters = re.sub(r"[^A-Z]", "", cu)
        if not (re.search(r"\d", cu) or "_" in cu or cu.endswith("!") or norm(cu) in KNOWN_NORM or len(letters) >= 9):
            continue
        codes.add(c if c != c.rstrip("!").upper() or c.endswith("!") else cu)
    return codes

KNOWN_NORM = set()  # filled in main() from data/codes.json so already-recorded codes always pass the filter

def main():
    dry = "--dry-run" in sys.argv
    data = json.loads(DATA.read_text(encoding="utf-8"))
    global KNOWN_NORM
    KNOWN_NORM = {norm(c["code"]) for c in data["active"]} | {norm(c["code"]) for c in data["expired"]}
    known_active = {norm(c["code"]): c["code"] for c in data["active"]}
    known_expired = {norm(c["code"]) for c in data["expired"]}

    seen = {}   # UPPER -> {canonical, sources:set}
    for name, url in SOURCES.items():
        html = fetch(url)
        if not html: continue
        active_txt, _ = split_active_expired(to_text(html))
        found = extract(active_txt)
        for cu in found:
            cu = fix_typo(cu)
            k = norm(cu)
            if k in known_expired: continue
            # canonical = the form with punctuation (e.g. with '!') if any source shows one
            ent = seen.setdefault(k, {"canonical": cu, "sources": set()})
            if k in known_active:
                ent["canonical"] = known_active[k]          # keep the recorded spelling (e.g. "Sorryreset!")
            elif len(cu) > len(ent["canonical"]):
                ent["canonical"] = cu
            ent["sources"].add(name)
        print(f"  {name:10s} active-candidates={len(found)}")

    # candidate = listed by >= MIN_SOURCES, not already recorded (normalised comparison)
    new = []
    for k, v in seen.items():
        if k in known_active: continue
        if len(v["sources"]) >= MIN_SOURCES:
            new.append((v["canonical"], sorted(v["sources"])))
    print(f"known active: {len(known_active)} | candidates seen: {len(seen)} | NEW (>= {MIN_SOURCES} sources): {len(new)}")
    for cu, src in new: print(f"  + {cu}  <- {src}")

    # soft report: codes we list as active that NO source lists anymore (never auto-expire)
    silent = [known_active[k] for k in known_active if k not in seen]
    if silent: print(f"  ? listed active but absent from every scraped source (needs human check, NOT auto-expired): {silent}")

    if not new or dry:
        print("no change" if not new else "dry-run: would add")
        return 0

    today = time.strftime("%Y-%m-%d")
    for cu, src in new:
        data["active"].append({
            "code": cu, "gems": 0, "ore": 0, "crestRolls": 0, "crestTokens": 0,
            "added": today, "sources": len(src),
            "note": f"Added {today}; listed by {', '.join(src)}. Reward values pending verification - redeem to confirm.",
        })
    data["lastChecked"] = today
    DATA.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"wrote {DATA} (+{len(new)})")

    env = {**os.environ}
    for k in ("https_proxy", "http_proxy", "HTTPS_PROXY", "HTTP_PROXY"): env.pop(k, None)
    def run(cmd, **kw):
        print("  $", cmd); subprocess.run(cmd, shell=True, cwd=ROOT, env=env, check=True, **kw)
    # commit with the repo identity (avoids Vercel BLOCK-style author mismatch), push via Clash, deploy (push != deploy on CF Pages)
    run('git add data/codes.json')
    run(f'git -c user.name=qqarlen2025 -c user.email=qqarlen2025@163.com commit -m "codes: add {", ".join(c for c,_ in new)} ({today})"')
    run("git -c http.proxy=http://127.0.0.1:7897 push")
    run("npm run deploy")
    run("node scripts/submit-indexnow.mjs https://www.animepixellegends.online/codes https://www.animepixellegends.online/")
    return 0

if __name__ == "__main__":
    sys.exit(main())
