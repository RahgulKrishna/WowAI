"""Search Wikimedia Commons for files and print only public-domain / CC0 ones.

usage: python -I search.py "query" [limit]
"""
import json, sys, urllib.parse, urllib.request, re

UA = {"User-Agent": "TimeWindowPrototype/0.1 (design mock-up; contact via project)"}
q, limit = sys.argv[1], int(sys.argv[2]) if len(sys.argv) > 2 else 30
params = {
    "action": "query", "format": "json", "generator": "search", "gsrsearch": q + " filetype:bitmap",
    "gsrnamespace": "6", "gsrlimit": str(limit), "prop": "imageinfo",
    "iiprop": "url|size|extmetadata", "iiurlwidth": "900",
}
url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(params)
data = json.load(urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30))
for p in (data.get("query", {}).get("pages", {}) or {}).values():
    ii = p["imageinfo"][0]; m = ii.get("extmetadata", {})
    lic = m.get("LicenseShortName", {}).get("value", "")
    if not re.search(r"public domain|^pd|cc0", lic, re.I):
        continue
    desc = re.sub("<[^>]+>", "", m.get("ImageDescription", {}).get("value", ""))[:120].replace("\n", " ")
    print(f"{p["title"]} | {lic} | {desc[:70]}")
