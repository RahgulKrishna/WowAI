"""Opens the WOW AI APK on an Android emulator and plays through first use, like a new child would.

Run by .github/workflows/android.yml (job "emulator") with the emulator already booted:
    python3 scripts/android/smoke.py out/WowAI.apk

It reads the screen through uiautomator (the app's web view shows up there with its text and button positions),
so it needs no test hooks in the app. Every step's screen text, and the app's errors from logcat, go to the run's
annotations and summary (both readable without signing in); screenshots go to the shots/ folder.
Exits 1 if a step didn't reach the screen it should. Adapted from Enso's scripts/android/smoke.py.
"""

import os
import re
import subprocess
import sys
import time

PKG = "com.rahgulkrishna.wowai"
APK = sys.argv[1] if len(sys.argv) > 1 else "out/WowAI.apk"
SHOTS = "shots"
os.makedirs(SHOTS, exist_ok=True)

failures: list[str] = []
summary: list[str] = ["# WOW AI on the Android emulator", ""]
shot_no = 0


def adb(*args: str, check: bool = False, timeout: int = 60) -> str:
    try:
        r = subprocess.run(["adb", *args], capture_output=True, text=True, timeout=timeout)
    except subprocess.TimeoutExpired:
        return ""
    if check and r.returncode != 0:
        raise RuntimeError(f"adb {' '.join(args)} failed: {r.stderr or r.stdout}")
    return r.stdout


last_dump = ""


def screen() -> str:
    """The current screen as uiautomator XML ('' if the dump failed, e.g. while the screen keeps moving)."""
    global last_dump
    adb("shell", "rm", "-f", "/sdcard/ui.xml")
    last_dump = adb("shell", "uiautomator", "dump", "/sdcard/ui.xml", timeout=30).strip()
    return adb("shell", "cat", "/sdcard/ui.xml", timeout=30)


def texts(xml: str) -> list[str]:
    found = []
    for m in re.finditer(r'(?:text|content-desc)="([^"]+)"', xml):
        t = m.group(1).replace("&amp;", "&").replace("&quot;", '"').replace("&#10;", " ").strip()
        if t and t not in found:
            found.append(t)
    return found


def wait_for(*wanted: str, seconds: int = 30) -> tuple[str | None, str]:
    """Waits until any of the texts is on screen. Returns (the text found or None, the last screen)."""
    end = time.time() + seconds
    xml = ""
    while time.time() < end:
        xml = screen()
        joined = " | ".join(texts(xml)).lower()
        for w in wanted:
            if w.lower() in joined:
                return w, xml
        time.sleep(1.5)
    return None, xml


def find(label: str, xml: str) -> tuple[int, int, int, int] | None:
    """Bounds of the first element whose text starts with the label ("Start$": whose text is exactly "Start")."""
    exact = label.endswith("$")
    label = label.rstrip("$").lower()
    for m in re.finditer(r"<node [^>]*>", xml):
        node = m.group(0)
        t = re.search(r'(?:text|content-desc)="([^"]*)"', node)
        b = re.search(r'bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"', node)
        text = t.group(1).strip().lower() if t else ""
        if t and b and (text == label if exact else text.startswith(label)):
            x1, y1, x2, y2 = map(int, b.groups())
            if x2 > x1 and y2 > y1:
                return x1, y1, x2, y2
    return None


def tap(label: str, xml: str | None = None) -> bool:
    b = find(label, xml or screen())
    if b is None:
        return False
    adb("shell", "input", "tap", str((b[0] + b[2]) // 2), str((b[1] + b[3]) // 2))
    return True


def shot(name: str) -> None:
    global shot_no
    shot_no += 1
    try:
        png = subprocess.run(["adb", "exec-out", "screencap", "-p"], capture_output=True, timeout=30).stdout
    except subprocess.TimeoutExpired:
        return
    with open(f"{SHOTS}/{shot_no:02d}-{name}.png", "wb") as f:
        f.write(png)


def annotate(kind: str, title: str, message: str) -> None:
    message = message.replace("%", "%25").replace("\r", "").replace("\n", "%0A")
    print(f"::{kind} title={title}::{message[:3500]}", flush=True)


def step(name: str, ok: bool, xml: str, note: str = "") -> None:
    on_screen = " | ".join(texts(xml))[:1500] or "(nothing readable on screen)"
    good = ok and not any(w in on_screen for w in ("Something went wrong", "Exception", "taking too long"))
    if not good:
        failures.append(name)
    shot(re.sub(r"\W+", "-", name.lower()).strip("-"))
    summary.extend([f"## {'✅' if good else '❌'} {name}", note, "", "```", on_screen, "```", ""])
    annotate("notice" if good else "error", ("OK: " if good else "FAILED: ") + name, (note + "\n" if note else "") + on_screen)


def app_errors() -> str:
    """The app's errors and web view console lines from logcat."""
    log = adb("logcat", "-d", "-v", "brief", timeout=60)
    keep = [line for line in log.splitlines()
            if re.search(r"CONSOLE|chromium.*(Uncaught|Error)|Exception|DOTNET|mono-rt|monodroid|FATAL|"
                         r"AndroidRuntime.*(FATAL|Exception)|blazor|Blazor|TimeWindow|wowai", line)
            and "ExceptionHandler" not in line]
    return "\n".join(keep[-80:])


def diagnose() -> None:
    """Why a screen couldn't be read: is the app running, what's in front, what the screen reader said, the app's log."""
    devices = subprocess.run(["adb", "devices"], capture_output=True, text=True).stdout.strip().replace("\n", " ; ")
    echo = subprocess.run(["adb", "shell", "echo", "alive"], capture_output=True, text=True)
    annotate("warning", "Emulator", f"adb devices: {devices}\nshell echo: {echo.stdout.strip()} {echo.stderr.strip()}")
    # the log recorded on this machine from launch, so it survives the emulator going away
    try:
        lines = open(f"{SHOTS}/logcat.txt", encoding="utf-8", errors="replace").read().splitlines()
    except OSError:
        lines = []
    key = [l for l in lines if re.search(r"FATAL|AndroidRuntime|DEBUG|crash|Crash|ANR|chromium|CONSOLE|WowAI|monodroid|"
                                         r"mono-rt|DOTNET|wowai|libc|lowmemory|Kill|died|tombstone", l)]
    annotate("warning", "Log before it stopped", "\n".join(key[-45:]) or "(nothing)")
    annotate("warning", "Last log lines", "\n".join(lines[-25:]) or "(nothing)")
    pid = adb("shell", "pidof", PKG).strip()
    focus = [line.strip() for line in adb("shell", "dumpsys", "window").splitlines() if "mCurrentFocus" in line][:1]
    ready = [line for line in adb("logcat", "-d", "-s", "WowAI:I", timeout=60).splitlines() if "ready" in line][:1]
    tail = adb("logcat", "-d", "-v", "brief", "--pid", pid, timeout=60).splitlines()[-40:] if pid else []
    annotate("warning", "Why", f"App process: {pid or 'NOT RUNNING'}\nIn front: {' '.join(focus) or '?'}\n"
             f"Screen reader said: {last_dump or '(nothing)'}\nApp says: {' '.join(ready) or '(no ready line)'}\n\n"
             + "\n".join(tail))


def finish() -> None:
    if failures:
        diagnose()
    errors = app_errors()
    if errors:
        annotate("warning" if not failures else "error", "App log", errors)
        summary.extend(["## App log", "```", errors, "```"])
    with open(os.environ.get("GITHUB_STEP_SUMMARY", "summary.md"), "a", encoding="utf-8") as f:
        f.write("\n".join(summary) + "\n")
    sys.exit(1 if failures else 0)


# ---------- the run ----------

try:
    adb("wait-for-device", timeout=300)
    adb("install", "-r", "-g", APK, check=True, timeout=300)
except Exception as e:  # say why in the annotations, not only in the log
    annotate("error", "Could not install the APK", str(e))
    sys.exit(1)
adb("logcat", "-c")
recorder = subprocess.Popen(["adb", "logcat", "-v", "brief"], stdout=open(f"{SHOTS}/logcat.txt", "w"),
                            stderr=subprocess.STDOUT)

started = time.time()
adb("shell", "monkey", "-p", PKG, "-c", "android.intent.category.LAUNCHER", "1")

# 1. the welcome splash: Sunny, "World of Wonders" and Start
found, xml = wait_for("World of Wonders", "Something went wrong", "taking too long", seconds=120)
step("Welcome screen", found == "World of Wonders", xml,
     f"Opened in {time.time() - started:.0f} s." if found == "World of Wonders" else "The app never drew its first screen.")
if found != "World of Wonders":
    finish()

# 2. age, then name
tap("Start$", xml)
found, xml = wait_for("How old is our explorer", seconds=20)
step("Pick an age", found is not None, xml)
tap("Innovator", xml)
time.sleep(1)
tap("Next$")
found, xml = wait_for("What's your name", seconds=20)
step("Type a name", found is not None, xml)
tap("Name", xml)
time.sleep(1)
adb("shell", "input", "text", "Aarav")
adb("shell", "input", "keyevent", "111")  # close the keyboard
time.sleep(1)
tap("Let's go")

# 3. home, then Story 1
found, xml = wait_for("My books", seconds=20)
step("Home", found is not None, xml)
tap("Start$", xml)
found, xml = wait_for("Start the story", seconds=20)
step("Story 1 opens", found is not None, xml)
tap("Start the story", xml)
found, xml = wait_for("Runners", "Next", seconds=20)
step("First stage of Story 1", found is not None, xml)

finish()
