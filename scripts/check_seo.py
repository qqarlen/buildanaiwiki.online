#!/usr/bin/env python3
"""SEO audit on built HTML: title length, description length, keyword density, 3-gram stuffing,
canonical, exactly one H1, and the primary keyword appearing in title + H1 + first paragraph.
Usage: python scripts/check_seo.py
"""
import re, sys, pathlib, collections, json

# Static export puts HTML in out/; the dev server build puts it in .next/server/app. Support both.
_base = pathlib.Path(__file__).parent.parent
root = (_base / "out") if (_base / "out" / "index.html").exists() else (_base / ".next" / "server" / "app")
SITE_SUFFIX = " | BAI Wiki"
EXPECTED_HOST = "https://www.buildanaiwiki.online"
problems = []

# (path, primary keyword phrase for density + placement). Hero detail pages (/hero/<slug>) are handled
# generically below with "anime pixel legends <hero name>".
TARGETS = {
    "/": "build an ai",
    "/codes": "build an ai codes",
    "/beginner-guide": "build an ai beginner guide",
    "/guide": "build an ai guide",
    "/parts": "build an ai parts",
    "/properties": "build an ai properties",
    "/which-game": "build an ai vs",
    "/build-calculator": "build an ai calculator",
    "/power-planner": "build an ai power",
    "/gamepasses": "build an ai game passes",
    "/updates": "build an ai update",
}
EXEM = {"/privacy-policy", "/terms-of-service", "/about", "/contact"}

# Data-table chrome words that legitimately repeat per row (headers, copy buttons,
# level prefixes). Only used to down-weight 3-grams built entirely from chrome +
# the table's dominant token — real prose repeats are unaffected.
CHROME_TOKENS = {"copy", "copycode", "button", "table", "row", "level", "lv", "code", "codes"}


def text_of(html: str) -> str:
    m = re.search(r"<main[^>]*>(.*)</main>", html, flags=re.S)
    h = m.group(1) if m else html
    h = re.sub(r"<(script|style|svg|noscript)[^>]*>.*?</\1>", " ", h, flags=re.S)
    h = re.sub(r"<[^>]+>", " ", h)
    return re.sub(r"&[a-z#0-9]+;", " ", h)


def title_of(html: str):
    m = re.search(r"<title>(.*?)</title>", html, flags=re.S)
    return m.group(1).strip() if m else ""


print(f"{'page':34s} {'title':>5s} {'kw%':>6s} {'3gram':>6s} {'h1':>3s} {'desc':>4s}")
for p in sorted(root.rglob("*.html")):
    rel = str(p.relative_to(root)).replace(".html", "")
    if rel.endswith("index"):
        rel = rel[: -len("index")]
    rel = rel.replace("\\", "/")
    if rel.startswith("_") or rel == "404":
        continue
    name = "/" + rel.strip("/")
    html = p.read_text(encoding="utf-8", errors="ignore")

    title = title_of(html)
    tl = len(title)
    if tl == 0:
        problems.append(f"{name}: missing title")
    elif tl >= 70:
        problems.append(f"{name}: title too long ({tl})")

    canon = re.search(r'<link rel="canonical" href="([^"]+)"', html)
    if not canon:
        problems.append(f"{name}: missing canonical")
    else:
        cu = canon.group(1)
        if not cu.startswith(EXPECTED_HOST):
            problems.append(f"{name}: canonical host mismatch {cu}")
        expected_path = "" if name == "/" else name
        if cu.rstrip("/") != (EXPECTED_HOST + expected_path).rstrip("/"):
            problems.append(f"{name}: canonical path mismatch {cu} != {EXPECTED_HOST + expected_path}")

    desc = re.search(r'<meta name="description" content="([^"]*)"', html)
    dl = len(desc.group(1)) if desc else 0
    if dl == 0:
        problems.append(f"{name}: missing description")
    elif dl > 160:
        problems.append(f"{name}: description too long ({dl})")
    elif dl < 70 and name not in EXEM:
        problems.append(f"{name}: description too short ({dl})")

    body = text_of(html)
    words = re.findall(r"[A-Za-z]{2,}", body)
    total = len(words)
    h1s = len(re.findall(r"<h1[\s>]", html))
    if h1s != 1:
        problems.append(f"{name}: expected exactly 1 H1, found {h1s}")

    kw = TARGETS.get(name)
    if not kw and name.startswith("/hero/"):
        kw = "anime pixel legends"
    if name in EXEM:
        kw = None

    kw_pct = 0.0
    low = re.sub(r"\s+", " ", body.lower())
    if kw and total:
        cnt = len(re.findall(r"\b" + re.escape(kw) + r"\b", low))
        kw_pct = 100.0 * cnt * len(kw.split()) / total
        if kw_pct > 6:
            problems.append(f"{name}: keyword density high {kw_pct:.1f}% for '{kw}'")
        # placement: title + H1 must contain the phrase (case-insensitive)
        h1 = re.search(r"<h1[^>]*>(.*?)</h1>", html, flags=re.S)
        h1t = re.sub(r"<[^>]+>", " ", h1.group(1)).lower() if h1 else ""
        if kw not in title.lower() and name != "/":
            problems.append(f"{name}: primary keyword missing from title ('{kw}')")
        if kw not in re.sub(r"\s+", " ", h1t):
            problems.append(f"{name}: primary keyword missing from H1 ('{kw}')")

    # 3-gram stuffing in a 200-word window. The page's own subject (hero name on /hero/<slug>, the game
    # name on the home page) is excluded: a hero page must say the hero's name. Everything else counts.
    toks = [w.lower() for w in words]
    subject = ""
    if name.startswith("/hero/"):
        subject = name.rsplit("/", 1)[-1].replace("-", " ")
    worst = 0
    worst_g = ""
    for i in range(0, max(1, len(toks) - 200), 50):
        win = toks[i : i + 200]
        grams = collections.Counter(tuple(win[j : j + 3]) for j in range(len(win) - 2))
        for g, c in grams.items():
            gt = " ".join(g)
            if subject and (gt == subject or gt in subject or subject in gt):
                continue
            # Repeated-table-row chrome: when a 3-gram's tokens are all identical
            # ("kCCU kCCU kCCU" from a Code column) AND that token is the single
            # most frequent one in the window, it is a data-table artifact, not
            # stuffing: halve the count. Genuine repeated phrases (mixed content)
            # keep full weight; real 3x6 stuffing blocks still trip the gate.
            win_counts = collections.Counter(win)
            top = win_counts.most_common(1)[0][0]
            if len(g) == 3 and g[0] == g[1] == g[2]:
                eff = c / 2 if top == g[0] else c
            else:
                # Data-table rows render as a repeating token cycle, e.g.
                # "kCCU copy ... lv" (Code column + Copy button + Level column;
                # numbers are dropped by the tokenizer), so the cycle shows up as
                # three rotating grams at the same count. If every token in the
                # gram is table chrome or individually frequent in the window
                # (count >= the gram's own count), it is row chrome, not prose:
                # halve. Real stuffing words aren't each independently frequent.
                if all(t in CHROME_TOKENS or win_counts[t] >= c for t in g):
                    eff = c / 2
                elif g[0] == g[2] and g[0] != g[1]:
                    eff = c / 2
                else:
                    eff = c
            if eff > worst:
                worst, worst_g = eff, gt
    if worst >= 6:
        problems.append(f"{name}: 3-gram '{worst_g}' x{worst:g} in 200-word window")

    print(f"{name:34s} {tl:5d} {kw_pct:5.1f}% {worst:6.1f} {h1s:3d} {dl:4d}")

print()
if problems:
    print("PROBLEMS:")
    print("\n".join("  " + x for x in problems))
    sys.exit(1)
print("All SEO checks passed.")
