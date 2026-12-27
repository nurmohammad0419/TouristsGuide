#!/usr/bin/env python3
"""Outside links on the built pages that no longer open, as Markdown (Bangla) for a GitHub issue.

  npm run build && python3 tools/link_check.py report.md

Run by .github/workflows/link-check.yml. Standard library only; changes nothing on the site.
Wikipedia pages are looked up together through its API; other sites are opened one by one.
Prints the number of things to look at. Exits with an error only if the check itself breaks.
"""
import collections, concurrent.futures, html, http.client, json, re, socket, ssl, sys, time
import urllib.error, urllib.parse, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DOMAIN = "https://gospotguide.com"
# search and affiliate links made from a template, and social pages: opening them one by one tells nothing
SKIP = {"www.booking.com", "tp.media", "www.google.com", "www.facebook.com", "www.tiktok.com", "www.youtube.com", "wa.me"}
WIKI = re.compile(r"https://([a-z-]+)\.wikipedia\.org/wiki/([^?#]+)")
UA = "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Mobile Safari/537.36"
LINK = re.compile(r'<a\b[^>]*?\bhref="(https?://[^"]+)"')


def collect(site):
    """{outside url: [pages that link to it]}"""
    found = collections.defaultdict(set)
    for f in site.rglob("*.html"):
        page = "/" + f.relative_to(site).as_posix().removesuffix("index.html")
        for h in LINK.findall(f.read_text(encoding="utf-8")):
            u = html.unescape(h).split("#")[0]
            host = urllib.parse.urlsplit(u).hostname or ""
            if host not in SKIP and host != "gospotguide.com":
                found[u].add(page)
    return {u: sorted(p) for u, p in found.items()}


def classify(code):
    """404 and 410 mean the page is gone; any other error may only be the site refusing a script."""
    if code in (404, 410):
        return "broken"
    return "ok" if 200 <= code < 400 else "look"


def fetch(url):
    # addresses may hold Arabic letters or spaces: escape those, keep what is already escaped
    safe = urllib.parse.quote(url, safe="%/:=&?~#+!$,;'@()*[]")
    req = urllib.request.Request(safe, headers={"User-Agent": UA, "Accept": "text/html,*/*", "Accept-Language": "en,ar;q=0.8"})
    try:
        with urllib.request.urlopen(req, timeout=25) as r:
            return classify(r.status), f"HTTP {r.status}"
    except urllib.error.HTTPError as e:
        return classify(e.code), f"HTTP {e.code}"
    except urllib.error.URLError as e:
        if isinstance(e.reason, socket.gaierror):
            return "broken", "ঠিকানাটাই পাওয়া যায়নি (DNS)"
        if isinstance(e.reason, ssl.SSLError):
            return "look", "নিরাপত্তা সনদে (SSL) সমস্যা"
        return "look", "সংযোগ হয়নি"
    except (OSError, http.client.HTTPException, ValueError):
        return "look", "সংযোগ হয়নি বা সময় শেষ"


def check(url):
    res = fetch(url)
    if res[0] != "ok":
        time.sleep(5)
        res = fetch(url)
    return url, res


def links_report(results, pages):
    out = []
    for kind, title in (("broken", "## ❌ ভাঙা লিংক — ঠিক করতে হবে"),
                        ("look", "## 👀 হাতে খুলে দেখুন\n\nসাইটগুলো হয়তো ঠিকই আছে, শুধু বটকে ঢুকতে দেয়নি। ফোনে একবার খুলে দেখুন।")):
        rows = sorted((u, why) for u, (k, why) in results.items() if k == kind)
        if rows:
            out += [title, ""]
            for u, why in rows:
                p = pages[u]
                more = f" (+{len(p) - 3})" if len(p) > 3 else ""
                out.append(f"- {u} — {why}  \n  পাতা: " + ", ".join(f"[{x}]({DOMAIN}{x})" for x in p[:3]) + more)
            out.append("")
    return "\n".join(out)


def check_wiki(urls):
    """{url: result} for Wikipedia pages, 50 at a time"""
    out, langs = {}, collections.defaultdict(dict)
    for u in urls:
        lang, title = WIKI.match(u).groups()
        langs[lang].setdefault(urllib.parse.unquote(title).replace("_", " "), []).append(u)
    for lang, titles in langs.items():
        names = sorted(titles)
        for i in range(0, len(names), 50):
            part = names[i:i + 50]
            data = urllib.parse.urlencode({"action": "query", "format": "json", "formatversion": 2, "titles": "|".join(part)}).encode()
            req = urllib.request.Request(f"https://{lang}.wikipedia.org/w/api.php", data, {"User-Agent": "GoSpotGuide-link-check/1.0 (https://gospotguide.com/contact/)"})
            try:
                with urllib.request.urlopen(req, timeout=60) as r:
                    q = json.load(r)["query"]
            except (OSError, http.client.HTTPException, ValueError, KeyError):
                out.update((u, ("look", "Wikipedia উত্তর দেয়নি")) for n in part for u in titles[n])
                continue
            renamed = {x["from"]: x["to"] for x in q.get("normalized", [])}
            gone = {p["title"] for p in q["pages"] if p.get("missing") or p.get("invalid")}
            for n in part:
                bad = renamed.get(n, n) in gone
                out.update((u, ("broken", "Wikipedia-তে এই পাতা নেই") if bad else ("ok", "")) for u in titles[n])
            time.sleep(1)
    return out


def main(out):
    pages = collect(ROOT / "dist")
    if not pages:
        sys.exit("no outside links found: run npm run build first")
    wiki = [u for u in pages if WIKI.match(u)]
    with concurrent.futures.ThreadPoolExecutor(8) as ex:
        results = dict(ex.map(check, [u for u in pages if not WIKI.match(u)]))
    results.update(check_wiki(wiki))
    n = collections.Counter(k for k, _ in results.values())
    if not n["ok"]:
        sys.exit("no link opened at all: the network is the problem, not the links")
    head = f"{len(pages)}টা লিংক দেখা হয়েছে: ✅ {n['ok']} ঠিক, ❌ {n['broken']} ভাঙা, 👀 {n['look']} হাতে দেখার।\n\n"
    Path(out).write_text((head + links_report(results, pages))[:60000], encoding="utf-8")   # GitHub's limit for an issue is 65536
    print(n["broken"] + n["look"])


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(sys.argv[1])
