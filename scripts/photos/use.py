"""Puts the chosen photos into the app.

    python scripts/photos/use.py <folder with find.py's candidates> <picks.json>

picks.json maps a stage ("3.2") to the chosen candidate: its number (3.2_<n>.jpg), or "<search key>:<n>" for one
found by a retry search (3.2b_<n>.jpg). Each pick is resized to 900 px
wide, saved as src/TimeWindow.UI/wwwroot/img/s<story>_<stage>.jpg, set as that stage's picture in stories.json, and
credited in img/credits.json (shown on the Grown-ups screen) and PHOTO_CREDITS.md.
"""
import json
import re
import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
IMG = ROOT / "src/TimeWindow.UI/wwwroot/img"
STORIES = ROOT / "src/TimeWindow.UI/wwwroot/stories.json"


def old_credits() -> list[dict]:
    """The first 14 photos, from PHOTO_CREDITS.md's first table."""
    out = []
    for line in (ROOT / "PHOTO_CREDITS.md").read_text(encoding="utf-8").splitlines():
        cells = [c.strip() for c in line.strip("|").split("|")]
        if len(cells) == 5 and cells[4].startswith("https://commons"):
            out.append({"what": cells[0].replace("_", " ").capitalize(), "author": cells[3], "license": cells[2],
                        "page": cells[4]})
    return out


def main(folder: str, picks_path: str) -> None:
    found = json.loads((Path(folder) / "found.json").read_text(encoding="utf-8"))
    picks = json.loads(Path(picks_path).read_text(encoding="utf-8"))
    data = json.loads(STORIES.read_text(encoding="utf-8"))
    credits = old_credits()
    rows = []
    for stage, pick in picks.items():
        story, index = (int(x) for x in stage.split("."))
        src, n = (pick.split(":")[0], int(pick.split(":")[1])) if isinstance(pick, str) else (stage, pick)
        cand = found[src][n]
        name = f"s{story}_{index}"
        with Image.open(Path(folder) / f"{src}_{n}.jpg") as im:
            im = im.convert("RGB")
            if im.width > 900:
                im = im.resize((900, round(im.height * 900 / im.width)), Image.LANCZOS)
            im.save(IMG / f"{name}.jpg", "JPEG", quality=80, optimize=True, progressive=True)
        st = data["stories"][story - 1]["stages"][index]
        st["picture"] = f"have:{name}"
        author = re.sub(r"\s+", " ", cand["author"]).strip()
        credits.append({"what": st["title"], "author": author, "license": cand["license"], "page": cand["page"]})
        rows.append(f"| {name} ({st['title']}) | {cand['title'][5:]} | {cand['license']} | {author} | {cand['page']} |")
    STORIES.write_text(json.dumps(data, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
    (IMG / "credits.json").write_text(json.dumps(credits, indent=1, ensure_ascii=False), encoding="utf-8")
    md = (ROOT / "PHOTO_CREDITS.md").read_text(encoding="utf-8")
    md = md.split("\n## Story photos")[0].rstrip() + "\n\n## Story photos\n\n" \
        "Chosen 2026-12-13 from Wikimedia Commons (public domain, CC0, CC BY or CC BY-SA; the app credits each one on " \
        "the Grown-ups screen).\n\n| Used for | File | Licence | Author | Source |\n| --- | --- | --- | --- | --- |\n" \
        + "\n".join(rows) + "\n"
    (ROOT / "PHOTO_CREDITS.md").write_text(md, encoding="utf-8")
    print(len(rows), "photos")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
