"""Finds free photos for the story stages on Wikimedia Commons and downloads candidates for review.

    python scripts/photos/find.py <folder> [queries.json]

A second queries file retries stages with other words: its keys may carry a letter ("1.2b"), kept as separate results.

For each stage in queries.json: searches Commons, keeps only public-domain, CC0 and CC BY / CC BY-SA files, and saves
up to 4 candidates as <folder>/<stage>_<n>.jpg with their details (title, author, licence, page) in <folder>/found.json.
"""
import json
import re
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path

API = "https://commons.wikimedia.org/w/api.php"
UA = {"User-Agent": "WowAI-content-tool/1.0 (offline children's learning app; photo licence check)"}
FREE = re.compile(r"^(public domain|pd|cc0|cc by(-sa)? [0-9.]+)", re.I)


def get(url: str) -> bytes:
    for attempt in range(4):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60) as r:
                return r.read()
        except Exception:
            time.sleep(2 + attempt * 3)
    raise RuntimeError(url)


def search(query: str) -> list[dict]:
    params = {"action": "query", "format": "json", "generator": "search", "gsrnamespace": "6", "gsrlimit": "20",
              "gsrsearch": f"{query} filetype:bitmap", "prop": "imageinfo", "iiprop": "url|extmetadata|size",
              "iiurlwidth": "900"}
    pages = json.loads(get(API + "?" + urllib.parse.urlencode(params))).get("query", {}).get("pages", {})
    found = []
    for p in sorted(pages.values(), key=lambda p: p.get("index", 99)):
        info = (p.get("imageinfo") or [{}])[0]
        meta = info.get("extmetadata", {})
        lic = meta.get("LicenseShortName", {}).get("value", "")
        if not FREE.match(lic) or info.get("width", 0) < 600:
            continue
        artist = re.sub(r"<[^>]+>", "", meta.get("Artist", {}).get("value", "")).strip() or "Unknown"
        found.append({"title": p["title"], "license": lic, "author": artist[:120], "page": info.get("descriptionurl"),
                      "thumb": info.get("thumburl"), "width": info.get("width"), "height": info.get("height")})
    return found


def main(folder: str, queries_file: str | None = None) -> None:
    out = Path(folder)
    out.mkdir(parents=True, exist_ok=True)
    queries = json.loads(Path(queries_file or Path(__file__).parent / "queries.json").read_text(encoding="utf-8"))
    results_path = out / "found.json"
    results = json.loads(results_path.read_text(encoding="utf-8")) if results_path.exists() else {}
    for stage, query in queries.items():
        if stage in results:
            continue
        cands = []
        for c in search(query):
            if len(cands) == 4:
                break
            try:
                (out / f"{stage}_{len(cands)}.jpg").write_bytes(get(c["thumb"]))
                cands.append(c)
            except RuntimeError:
                pass  # a file Commons won't send now: skip it
            time.sleep(0.3)
        results[stage] = cands
        results_path.write_text(json.dumps(results, indent=1, ensure_ascii=False), encoding="utf-8")
        print(stage, query, len(cands), flush=True)
        time.sleep(0.5)


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else None)
