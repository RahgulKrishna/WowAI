"""Download a 900px copy of Commons files (public domain / CC0 only) and record their credits.

usage: python -I fetch.py OUTDIR key=File:Title.jpg [key=File:Other.jpg ...]
Writes OUTDIR/<key>.jpg and appends to OUTDIR/credits.json.
"""
import json, os, re, sys, time, urllib.parse, urllib.request

UA = {"User-Agent": "TimeWindowPrototype/0.1 (design mock-up)"}
out = sys.argv[1]
credits_path = os.path.join(out, "credits.json")
credits = json.load(open(credits_path, encoding="utf-8")) if os.path.exists(credits_path) else {}

def get(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60).read()

for arg in sys.argv[2:]:
    key, title = arg.split("=", 1)
    q = {"action": "query", "format": "json", "titles": title, "prop": "imageinfo",
         "iiprop": "url|extmetadata", "iiurlwidth": "900"}
    page = next(iter(json.loads(get("https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(q)))["query"]["pages"].values()))
    ii = page["imageinfo"][0]; m = ii["extmetadata"]
    lic = m.get("LicenseShortName", {}).get("value", "")
    if not re.search(r"public domain|^pd|cc0", lic, re.I):
        print(f"SKIP {key}: licence {lic!r}"); continue
    dest = os.path.join(out, key + ".jpg")
    if not os.path.exists(dest):
        with open(dest, "wb") as f:
            f.write(get(ii["thumburl"]))
    data = open(dest, "rb").read()
    artist = re.sub("<[^>]+>", "", m.get("Artist", {}).get("value", "")).strip()
    credits[key] = {"title": title, "licence": lic, "artist": artist, "source": ii["descriptionurl"]}
    print(f"OK {key}: {len(data)//1024} KB, {lic}, {artist[:50]}")
    json.dump(credits, open(credits_path, "w", encoding="utf-8"), indent=2, ensure_ascii=False)
    time.sleep(6)
