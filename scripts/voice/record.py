"""Records Sunny's voice: every line the app says, with the Kokoro voice model (Apache 2.0), as small MP3s.

    python scripts/voice/record.py            # records new or changed lines only
    python scripts/voice/record.py --all      # records everything again

Needs: pip install kokoro-onnx soundfile, and the model files kokoro-v1.0.onnx and voices-v1.0.bin
(github.com/thewh1teagle/kokoro-onnx, release model-files-v1.0) in %USERPROFILE%\\.cache\\kokoro (not in the repo).
Writes src/TimeWindow.UI/wwwroot/voice/<key>.mp3 and index.json (key -> milliseconds). The key is FNV-1a 64-bit of
the line's text, the same as Voice.Key in src/TimeWindow.UI/Services/Voice.cs. Keep LINES in step with what the app says.
"""
import json
import os
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "src/TimeWindow.UI/wwwroot/voice"
MODELS = Path(os.environ.get("USERPROFILE", "~")).expanduser() / ".cache/kokoro"
VOICE = "af_heart"  # Kokoro's warmest, clearest voice
SPEED = 0.95        # a touch slower, for children

# names and words the model would say wrongly: written as they sound
SAY = {"{Name}, ": "", "{Name}": "", "Jantar Mantar": "Jun-tur Mun-tur", "thinnai": "thin-nai", "mridangam": "mri-dung-um", "Paati": "Paahtee", "Chandrayaan": "Chundra-yaan",
       "Laennec": "Lay-neck", "Thane": "Thaa-nay", "Sundari": "Soon-dharee", "Meena": "Meenah"}
PRAISE = ["You got it!", "Brilliant!", "Super!", "Well done!", "Yes, that's right!"]
WELCOME = ["Hi, I'm Sunny, your time travel buddy! What's your name?"]


def key(text: str) -> str:
    h = 14695981039346656037
    for b in text.strip().encode("utf-8"):
        h ^= b
        h = (h * 1099511628211) & 0xFFFFFFFFFFFFFFFF
    return f"{h:016x}"


def lines() -> list[str]:
    """Everything StoryPlayer.razor and Welcome.razor say, as they pass it to Voice.SayAsync."""
    data = json.loads((ROOT / "src/TimeWindow.UI/wwwroot/stories.json").read_text(encoding="utf-8"))
    out = PRAISE + WELCOME + [g["say"] for g in data.get("greetings", [])]
    for s in data["stories"]:
        out.append(s["question"])
        for st in s["stages"]:
            out.append(st["line"])
            if st.get("line2"):
                out.append(st["line2"])
        # "How does the AI work?" (the AI-first stories): the same text as HowItWorks.Said in Catalog.cs
        if how := s.get("how"):
            out.append(f"How does the AI work? {how['little']}")
            out.append(f"How does the AI work? {how['senses']} {how['thinks']} {how['acts']} {how['like']}")
        out.append(f"Then: {s['then']}. Now: {s['now']}. {s['lastLine']}")
        for q in s["quiz"]:
            if q["kind"] == "sort":
                a, b = [g.strip() for g in q["prompt"].split("/")]
                out.append(f"{a} or {b}?")
            else:
                out.append(q["prompt"])
        out.append(f"Story complete! A new object for your museum: {s['museumObject']}.")
    return list(dict.fromkeys(line for line in out if line.strip()))


def spoken(text: str) -> str:
    for a, b in SAY.items():
        text = text.replace(a, b)
    return text.replace("→", "to").replace("·", ",")


def main() -> None:
    import soundfile as sf
    from kokoro_onnx import Kokoro

    OUT.mkdir(parents=True, exist_ok=True)
    index_path = OUT / "index.json"
    redo = "--all" in sys.argv
    index = {} if redo or not index_path.exists() else json.loads(index_path.read_text(encoding="utf-8"))
    wanted = {key(t): t for t in lines()}
    kokoro = Kokoro(str(MODELS / "kokoro-v1.0.onnx"), str(MODELS / "voices-v1.0.bin"))
    todo = [k for k in wanted if redo or k not in index or not (OUT / f"{k}.mp3").exists()]
    print(f"{len(wanted)} lines, {len(todo)} to record", flush=True)
    for n, k in enumerate(todo, 1):
        samples, rate = kokoro.create(spoken(wanted[k]), voice=VOICE, speed=SPEED, lang="en-us")
        sf.write(OUT / f"{k}.mp3", samples, rate, format="MP3", bitrate_mode="VARIABLE", compression_level=0.6)
        index[k] = int(len(samples) / rate * 1000)
        if n % 20 == 0:
            print(f"  {n}/{len(todo)}", flush=True)
            index_path.write_text(json.dumps(index, indent=0, sort_keys=True), encoding="utf-8")
    # lines no longer in the app
    for k in [k for k in index if k not in wanted]:
        index.pop(k)
        (OUT / f"{k}.mp3").unlink(missing_ok=True)
    index_path.write_text(json.dumps(index, indent=0, sort_keys=True), encoding="utf-8")
    print("done", len(index), flush=True)


if __name__ == "__main__":
    main()
