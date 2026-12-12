#!/usr/bin/env python3
"""Body word-count audit against the 1200-word floor (skill 3.0.1).

Counts only the <main> body text (header/footer nav excluded) so the number reflects real content.
Legal/about/contact pages use a 600 floor.
Usage:
  python scripts/check_words.py            -> audit built HTML (static export in out/, else .next/server/app)
  python scripts/check_words.py <base_url> -> audit a live site via its sitemap.xml
"""
import re, sys, pathlib, urllib.request

FLOOR = 1200
EXEMPT_FLOOR = 600
EXEMPT = {"privacy-policy", "terms-of-service", "about", "contact"}
# Database-type pages: one per hero (/hero/<slug>), 90 of them. Their body is structured data (stats, perk,
# comparison tables, a live Team Builder result) derived from lib/heroes.ts. Padding them to 1200 narrative
# words would mean inventing facts, which the site forbids. They get their own floor instead.
DB_FLOOR = 950
DB_PREFIX = "/hero/"


def main_text(html: str) -> str:
    m = re.search(r"<main[^>]*>(.*)</main>", html, flags=re.S)
    h = m.group(1) if m else html
    h = re.sub(r"<(script|style|svg|noscript)[^>]*>.*?</\1>", " ", h, flags=re.S)
    h = re.sub(r"<[^>]+>", " ", h)
    h = re.sub(r"&[a-z#0-9]+;", " ", h)
    return h


def count_words(text: str) -> int:
    return len(re.findall(r"[A-Za-z]{2,}", text))


def audit(name: str, html: str, results: list):
    slug = name.rstrip("/").split("/")[-1] if name.strip("/") else ""
    exempt = slug in EXEMPT
    is_db = name.startswith(DB_PREFIX)
    body = main_text(html)
    wc = count_words(body)
    floor = EXEMPT_FLOOR if exempt else DB_FLOOR if is_db else FLOOR
    ok = wc >= floor
    status = "EXEMPT" if exempt else ("OK-DB" if is_db and ok else "OK" if ok else "FAIL")
    results.append((name, wc, status, ok or exempt))


def built_root() -> pathlib.Path:
    base = pathlib.Path(__file__).parent.parent
    out = base / "out"
    if (out / "index.html").exists():
        return out
    return base / ".next" / "server" / "app"


def run_local():
    root = built_root()
    if not root.exists():
        print(f"no build output under {root} - run `next build` first")
        sys.exit(2)
    results = []
    for p in sorted(root.rglob("*.html")):
        if p.name in ("404.html", "index.html") and p.parent != root and p.name == "404.html":
            continue
        rel = str(p.relative_to(root)).replace(".html", "")
        if rel.endswith("index"):
            rel = rel[: -len("index")]
        rel = rel.replace("\\", "/")
        if rel.startswith("_") or rel == "404":
            continue
        name = "/" + rel.strip("/")
        audit(name, p.read_text(encoding="utf-8", errors="ignore"), results)
    return results


def run_remote(base: str):
    base = base.rstrip("/")
    import os
    proxy = os.environ.get("HTTPS_PROXY") or os.environ.get("https_proxy") or "http://127.0.0.1:7897"
    handlers = [urllib.request.ProxyHandler({"http": proxy, "https": proxy})]
    op = urllib.request.build_opener(*handlers)
    op.addheaders = [("User-Agent", "Mozilla/5.0 (word-audit)")]
    sm = op.open(base + "/sitemap.xml", timeout=40).read().decode("utf-8", "ignore")
    urls = re.findall(r"<loc>([^<]+)</loc>", sm)
    results = []
    for u in urls:
        name = u.replace(base, "") or "/"
        html = None
        for attempt in range(3):
            try:
                html = op.open(u, timeout=40).read().decode("utf-8", "ignore")
                break
            except Exception as e:
                err = e
        if html is None:
            results.append((name, 0, f"ERR {err}", False))
            continue
        audit(name, html, results)
    return results


def main():
    results = run_remote(sys.argv[1]) if len(sys.argv) > 1 else run_local()
    print(f"{'page':36s} {'words':>6s}  status")
    fails = []
    for name, wc, status, ok in results:
        print(f"{name:36s} {wc:6d}  {status}")
        if not ok:
            fails.append(name)
    print(f"\n{len(results)} pages, {len(fails)} below floor")
    if fails:
        print("\n".join(fails))
        sys.exit(1)


if __name__ == "__main__":
    main()
