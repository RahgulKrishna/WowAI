# WOW AI: handoff for the next Claude (as of 2026-12-17)

Read this file first. It is the whole memory of the project so far.

The owner has moved to a new Claude account. You have no memory of earlier sessions: this folder is the memory. Everything you need is here or linked from here.

Supporting material:
- `README.md`: the older, longer history (sections 0–9), which covers the brief, early decisions and the prototype. Where it disagrees with this file, **this file wins**.
- `brief/REQUIREMENTS.md` and `brief/LESSONS.md`: the owner's original brief.
- `session-transcript/`: raw logs of the earlier sessions, in case you need an exact detail. It is local only and not in git.

---

## 1. The project in one minute

**WOW AI** ("World of Wonders") is an offline Android learning app for children aged 3–13. A friendly yellow smiley guide called **Sunny** reads each story aloud. Each story shows how one everyday job was done before AI, how AI changed it step by step, and how that AI actually works. The code's old name is "Time Window", so the projects are named `TimeWindow.*`.

- **Folder:** `D:\Working projects\Kids`
- **Repo:** https://github.com/RahgulKrishna/WowAI. It is public. Work on the `main` branch; git user RahgulKrishna.
- **Latest release:** v0.1.133 (2026-12-16). It contains everything; no build is pending.
- **Install / update link:** https://github.com/RahgulKrishna/WowAI/releases/latest/download/WowAI.apk. The app itself shows "A new WOW AI is ready" when a newer release exists.

## 2. The owner and how to work with them (follow all of this)

**Talking to the owner**
- They write in Tamil, often by voice typing, so wording can be rough: read for intent. **Reply in Tamil, short and simple.** They dislike long replies ("வளவளன்னு இருக்கக்கூடாது").
- Keep all app text in English.
- They are impatient. Be fast and show real, runnable results: build, push, and give them the APK version.
- Bring fresh ideas. Don't just echo their own example back; they got annoyed when I did.
- When they want prompts for Gemini, give **one single prompt** that holds everything. They hate copy-pasting many small prompts.

**Ask first**
- Ask before downloading files, installing tools, or adding anything that is not in the brief.
- Never build an unrelated side project inside this folder. Ask where to build it first; they were very upset once.
- **Design and palette:** always show the options visually and wait for them to pick before applying. They were upset when a palette was applied without asking.

**Look and feel**
- Premium and polished, never cheap or childish.
- Light colours only, in the "Baby Rose" palette: pale pink pages #FDF2F5, white cards, plum-brown text #3D2A30, soft rose buttons #E38BA6, light pink chips #FADCE6 / #FCE4EC. **No blue, violet or yellow** in the app chrome.
- 3D pictures in the UI are Fluent Emoji 3D PNGs (MIT) in `wwwroot/art`. The font is Nunito.
- **Revert point:** the approved design is local git tag `design-ok-2026-12-14` (ab3b204). If the owner says "revert", restore `src/` from that tag as a new commit; never rewrite history. Since then the palette changed to Baby Rose, which the owner chose.

**Product rules**
- Offline only: no analytics, ads, login or network calls. The one exception is the update check against GitHub Releases.
- No real children's photos and no company logos in pictures. Don't show crude placeholders.

**Security**
- Never commit the signing keystore. `.gitignore` excludes `*.keystore` and `*.jks`.
- Never print the keystore password or its base64 in chat or in the repo.
- Don't type secrets into GitHub yourself; the owner adds them.
- Don't tell the owner to turn off Play Protect.
- The key files are in `Documents\WOW AI signing key` on the owner's PC. The GitHub secrets are `TW_KEYSTORE` (base64) and `TW_KEYSTORE_PASSWORD`.

## 3. Current status (2026-12-17)

**Done and released (v0.1.133)**
- The full app: Home, Stories, Saved and Me tabs; Museum and Rewards; Welcome and Grown-ups screens; three age modes: Little (3–5), Explorer and Innovator.
- 25 stories in 5 books; Sunny's recorded voice; the Baby Rose look; signed release builds and in-app updates.
- **Book 1, "Getting Around"**, is now five AI-first stories (2016 to today), as stories 1–5:
  1. Cars With No Driver (robot taxis)
  2. Smart Green Lights (AI traffic lights, Kolkata and elsewhere)
  3. Flying Medicine Boxes (Zipline drones, Rwanda)
  4. Self-Steering Ocean Ships (Mayflower)
  5. Trains That Hear Elephants (Indian Railways' sensing cable)
- Every fact was checked against its source; the checked text and the list of fixes are in `content/ai-stories/book-01-getting-around.md`.
- New **"How does the AI work?"** screen after the last stop of each new story. It has three steps (it senses, it thinks, it acts), an "It's like…" comparison, what people still do, a big-kids paragraph (Innovator only) and a six-word caption for Little. Sunny's voice is recorded for all of it.

**Not done yet**
- **Book 1 pictures.** The owner is making 55 realistic pictures in Gemini from `content/ai-stories/book-01-image-prompts.md`. Until they arrive, the new stories show era art and 3D pictures, and the story cards show the book's 3D car.
- **Books 2–5** in the app are still the old long-ago-to-AI stories:
  - Book 2, "On the Move" (stories 6–10). It overlaps with Book 1, because it also has Driving and Travelling by train.
  - Book 3, "Home and Town" (11–15).
  - Book 4, "Making and Creating" (16–20).
  - Book 5, "Science and Health" (21–25).
- The new Books 2–10 content has not been written yet.

## 4. What to do next, in order

The owner's plan: first update all **25 stories (Books 1–5)** to the new AI-first content with pictures, quickly. After that, Books 6–10.

### 4.1 When the owner brings the Book 1 pictures (55 files, a ZIP or a folder)

1. **Unpack.** Put the ZIP in its own new empty folder in the scratchpad (it is untrusted data).
2. **Check every picture.** View each one with the Read tool and match it to its slot. Gemini's file names will probably be random, so match by content.
   - Slots: `S-0` is the cover of story S. `S-K` and `S-KB` are stop K's two pictures.
   - The full list of what each slot shows is in `content/ai-stories/book-01-image-prompts.md`.
   - Reject pictures with text, logos or anything scary. Tell the owner which ones to remake, in a single message.
3. **Convert** each picture to a 1080×1080 JPG (quality about 85) in `src/TimeWindow.UI/wwwroot/img/`. Pillow 13 is installed.
   - Name them by story number n, where n = (book − 1) × 5 + S:
     - `ai{n}_0.jpg`: the cover
     - `ai{n}_{K}a.jpg`: stop K, first line
     - `ai{n}_{K}b.jpg`: stop K, second line
   - Don't reuse the old `s1_0` / `c1_1a` names, which belong to the old stories.
4. **Wire them up in `stories.json`.** For each story, add `"comicCover": "ai{n}_0"`. For each stage, add `"comic": ["ai{n}_{K}a", "ai{n}_{K}b"]` and set `"picture": "have:ai{n}_{K}a"`.
   - `Stage.ComicFor(beat)` shows the first picture with line 1 and the second with line 2, with a slow zoom and a soft fade.
   - `Story.Cover` uses `comicCover`.
   - Don't add `bang` words: the owner dropped them.
5. **Decide on the dot overlay.** `.comic::after` in `app.css` lays a faint comic halftone-dot vignette over pictures. It was made for the old comic pictures; for realistic photos it is probably wrong. Show the owner before/after screenshots and let them choose.
6. **Check.** Run `dotnet build TimeWindow.slnx`, restart the web preview, and play story 1 at 375×812. Then commit, push and watch the release (see section 6).

### 4.2 Book 2 content (and then 3, 4, 5)

1. The owner asks Gemini, in the same chat as before: `Write Book 2. Use only facts you can link to an exact page, not a homepage. Do not add any number, place or date without a source.` They paste the result here.
2. **Check everything.**
   - Open every link: `curl` for status, then read the page.
   - Check every year and number against its source. Use WebSearch for missing ones.
   - Remove claims without a source and fix wrong years. Make activities safe (Gemini once suggested standing on a chair).
   - Watch for `google.com/search` links and homepages: they are not sources.
3. Save the checked book as `content/ai-stories/book-02-<name>.md`, with a "Fixed from Gemini" note per story (copy the format of `book-01-getting-around.md`).
4. Put it into `stories.json` as stories 6–10, replacing the old Book 2, and rename `books[1]`.
   - Copy `scripts/content/book1.py` to `book2.py`, change the data and run `python -I scripts/content/book2.py src/TimeWindow.UI/wwwroot/stories.json`.
   - Every story needs a `how` block.
   - Set the book's 3D icon in `Theme.cs` (`BookArt`), using a file that exists in `wwwroot/art`.
   - Extend the Book 1 test in `CatalogTests.cs` so it covers the new book too.
5. Record Sunny's voice (section 6), build, preview, commit, push.
6. **Pictures:** give the owner ONE prompt for all 55 pictures of the book, in the same format as `book-01-image-prompts.md`. Same WOW AI style, 11 per story, "continue" until done.

### 4.3 Later

**Books 6–10.** The app currently assumes 5 books and 25 stories: the tests check this, as do Home, Stories and the book colours in `Theme.cs`. Adding books needs code and test changes and a design check with the owner (how the Stories tab and Home show 10 books). Ask before building.

## 5. Content: the AI-first direction (since 2026-12-15)

The owner's core idea, in their words: show how a thing was done before AI, then how it is after AI (praising AI), then how that AI works.
- Only the last ten years (2016 to 2026). AI is the hero, always shown positively: people and AI work as a team.
- Informative tech content, not a child's adventure. There is no child character; Sunny is only the guide.
- The owner writes the content in **Google Gemini** (Pro/Thinking, one chat for all books) using the master prompt below: 50 stories in 10 books, one book per reply, each with a fact-check table. **Don't write the stories yourself unless they ask.**
- Gemini makes many mistakes: wrong years, made-up numbers, dead links, homepages used as sources, and things called "AI" that aren't (for example Kavach). Always verify everything before it goes into the app.

### 5.1 The master prompt (already given to Gemini on 2026-12-15)

```
ROLE
You are the head writer and fact-checker for WOW AI, a learning app for children aged 3–13.
You combine three skills:
- an award-winning picture-book author (warm, short, punchy sentences that are fun to hear aloud),
- a science journalist (every fact true, dated and sourced),
- a gifted teacher who can explain any technology with an everyday comparison a 6-year-old gets instantly.

THE APP IN ONE BREATH
A child opens a story. A friendly yellow smiley guide called Sunny reads it aloud. The child travels
through 5 "stops" in time. Each story shows ONE everyday job: how people did it about 10 years ago,
how AI changed it step by step up to today (2026), and how that AI actually works.
The child should finish every story thinking: "Wow, AI is amazing, and now I understand how it works!"

THEME AND TIME WINDOW
- Recent AI only: 2016 to 2026. No ancient history, no old inventions from the 1800s or 1900s.
- AI is the hero of every story. Celebrate it with real, checkable wins.
- People and AI are a team: AI does the heavy, boring, dangerous or super-fast part, while people
  guide, check and decide. Show this positively, never as a warning.

QUALITY BAR (every story must have all six)
1. A job kids can picture: something they have seen, used or heard of.
2. A clear "before" problem: slow, tiring, mistakes missed, dangerous, or only experts could do it.
   Use real numbers where possible (hours taken, people needed, mistakes missed).
3. A real WOW jump: the moment AI did something people could not do before, with its real year.
4. "How it works" made visible: explain the actual method (cameras and sensors that see,
   patterns learned from millions of examples, predicting what comes next, recognising sounds,
   planning a path, spotting what looks different) with a FRESH everyday comparison.
   Never reuse a comparison in another story.
5. A big wow number: one true, surprising statistic.
6. A child-sized takeaway: something they can notice or try at home today.

MUST-HAVE TOPICS (include all of these)
- Cars that drive themselves: a person drives everything, then driver-assist, then robot taxis
  with nobody in the driver's seat.
- Spotting mistakes: checking used to be done by human eyes (products in factories, cracks in
  bridges and railway tracks, bugs in apps and games). Now AI spots the problem, flags it and
  alerts people instantly.
- Robots: in warehouses, hospitals, farms, homes and rescue work, and how they learn to move and grip.
- Medicine: AI reading scans, spotting eye disease, and helping discover new medicines.

THE 50 STORIES
Organise 50 stories into 10 books of 5 stories each. Suggested books (improve the names if you
like, but keep this spread):
1. Getting Around (cars, drones, traffic, ships, trains)
2. Spot the Mistake (testing, inspection, finding problems)
3. Robots at Work
4. Doctors and Health
5. Talking and Languages
6. Planet and Animals (weather, wildfires, floods, wildlife)
7. Space and Science
8. Learning, Art and Music
9. Food and Farming
10. Keeping People Safe and Helping Everyone (emergencies, people with disabilities)
Every story must be about a DIFFERENT job. No two stories may share the same main AI breakthrough.
Include examples from India and from around the world, not only one country.

HOW WE WORK TOGETHER
Step 1 (now): reply ONLY with the plan for all 50 stories, as a table:
  Book | Story title | The job | Biggest AI breakthrough | Year | Source link
Then stop and wait for me.
Step 2: when I write "Write Book 1" (later 2, 3 ... 10), write that book's 5 full stories using the
STORY TEMPLATE below. Never write more than one book per reply, so nothing gets cut short.

STORY TEMPLATE (use these exact headings every time)
STORY [number]: [title, max 5 words]
BOOK: [book name]
HOOK QUESTION: [one curious question Sunny asks to open the story, max 25 words]
BEFORE vs NOW: [time or effort before] -> [time or effort now]   (example: "3 hours" -> "5 seconds")

STOP 1, around 2016: [title, max 5 words]   (life before AI helped)
  Line 1: (max 20 words)
  Line 2: (max 20 words)
  Who did the work, and how long it took:
  Sound effect: (fun and short, like "Beep beep!")
  Picture idea: (one scene an illustrator can draw, with no words in the picture)
STOP 2, [year]: [title]   (same five fields)
STOP 3, [year]: [title]
STOP 4, [year]: [title]
STOP 5, 2026: [title]   (today, plus a peek at what is coming next)

HOW DOES THE AI WORK?
  1. It senses: what it sees, hears or reads (max 15 words)
  2. It thinks: what it compares, learns or predicts (max 15 words)
  3. It acts: how it helps, decides or alerts people (max 15 words)
  Everyday comparison: "It's like ..." (one fresh sentence)
  For big kids (10–13): 2 sentences using the real technical words (for example lidar,
  neural network, training data), each explained simply.
  For little ones (3–5): one caption of max 6 words.

AI AND PEOPLE TEAMWORK: [one positive sentence about what people still do]
WOW NUMBER: [one true, surprising statistic] (Source: link)
4 BENEFITS (one sentence each, max 15 words):
  Automatic: ...
  Easier: ...
  Smarter: ...
  Faster: ...
FUN FACTS: 3 true facts, each with a source link.
QUIZ: 3 questions, 3 choices each, with the right answer marked. Wrong choices must be
believable, not silly.
MUSEUM OBJECT: [one real object from the "before AI" days that the child collects,
for example "a paper road map"]
TRY IT AT HOME: [one safe thing the child can notice or do today]
CLOSING LINE: [one exciting sentence Sunny says at the end, max 20 words]

FACT CHECK TABLE (at the end of every story)
| Claim | Year | Source link | How sure: High or Medium |
List every year, number and named event in the story. If you cannot find a source, remove the
claim or mark it "NOT SURE". Never invent a year, a number, a name or a link.

TRUSTED SOURCES (prefer these)
Stanford AI Index Report; Nature; Science; MIT Technology Review; IEEE Spectrum; official reports
and announcements from NASA, ISRO, WHO, the US FDA, the International Federation of Robotics and
government press offices (such as India's PIB); the organisations' own announcements; and major
news agencies (Reuters, AP, BBC). Avoid blogs and social media. Do not use Wikipedia as the final
source.

WRITING RULES
- English only. Short, warm, exciting sentences that sound good read aloud.
- No brackets or abbreviations in the lines children hear. Round big numbers
  ("over 2 million", not "2,147,385").
- Show what AI can DO, not what the machine looks like.
- In the lines children hear, prefer simple words ("a robot taxi") over company or product names.
  Famous AI project names are fine if they help (for example "an AI called AlphaFold").
  Companies may appear in the sources.
- Nothing scary: no crashes, injuries, weapons, fear of losing jobs, or "AI taking over".
  Danger may be mentioned gently, only as the problem AI helps solve.
- No real children's names. No brand logos.
- Every story must feel different: vary the hook, the comparison and the wow moment.

SELF-CHECK before every reply:
Is every year real and sourced? Would a 6-year-old understand every line?
Would a 12-year-old still say "wow"? Is AI clearly the hero?

Start with Step 1 now.
```

### 5.2 The agreed 50-story plan

The owner pasted this table from Gemini on 2026-12-15, after I asked Gemini to fix it. Each breakthrough and year below is still **Gemini's claim** until the book is checked.

| Book | Stories |
|---|---|
| 1. Getting Around (**done**) | 1 Cars With No Driver · 2 Smart Green Lights · 3 Flying Medicine Boxes · 4 Self-Steering Ocean Ships · 5 Trains That Hear Elephants |
| 2. Spot the Mistake | 6 Eagle-Eye Factory Helpers (AI visual inspection, 2021) · 7 Bridge Crack Detectives (inspection drones, 2021) · 8 Railway Track Spotters (UK Network Rail, 2020) · 9 App Bug Catchers (Meta Sapienz/SapFix, 2018) · 10 Card Safety Watchers (card-fraud AI, 2016) |
| 3. Robots at Work | 11 Speedy Warehouse Helpers (Amazon Sparrow, 2022) · 12 Gentle Hospital Runners (Moxi, 2019) · 13 Fruit-Picking Robots (2023) · 14 Smart Floor Cleaners (robot vacuum that avoids cords, 2021) · 15 Search and Rescue Dogs (ANYmal, DARPA SubT, 2021) |
| 4. Doctors and Health | 16 Eye Doctors' AI Helper (IDx-DR, FDA 2018) · 17 X-Ray Super Readers (WHO TB X-ray AI, 2021, India) · 18 Protein Shape Solvers (AlphaFold 2020/2022, Nobel 2024) · 19 New Medicine Inventors (halicin, MIT 2020) · 20 Heartbeat Watchers (watch heart-rhythm alerts, 2018) |
| 5. Talking and Languages | 21 Pocket Translators (neural translation, 2016) · 22 Voices for Every Tongue (AI4Bharat/Bhashini, 22 Indian languages, 2022) · 23 Live Captions Everywhere (2019) · 24 Smart Homework Buddies (Khanmigo, 2023) · 25 Talking Voice Assistants (real-time voice AI, 2024) |
| 6. Planet and Animals | 26 Ten-Day Weather Wizards (GraphCast, 2023) · 27 Wildfire Smoke Spotters (AI cameras, California 2023) · 28 Flood Warning Heroes (flood forecasting, Patna 2018 → 80 countries 2023) · 29 Counting Whales From Space (2020) · 30 Listening to Rainforests (Rainforest Connection, 2018) |
| 7. Space and Science | 31 Mars Rover Pathfinders (Perseverance AutoNav, 2021) · 32 Sharper Black Hole Picture (PRIMO, 2023) · 33 Hunting New Planets (Kepler-90i, 2017) · 34 Moon Lander Eyes (Chandrayaan-3, "self-guided", 2023) · 35 Fusion Plasma Tamers (DeepMind/EPFL, 2022) |
| 8. Learning, Art and Music | 36 Restoring Ancient Scrolls (Vesuvius Challenge, 2024) · 37 Finishing Beethoven's Tenth (2021) · 38 Fixing Old Family Photos (2021) · 39 Turning Words Into Pictures (2021) · 40 Cleaning Up Old Songs (Beatles "Now and Then", 2023) |
| 9. Food and Farming | 41 Laser Weed Zappers (2021) · 42 Soil Health Checkers (India, 2022) · 43 Sorting Apples at Lightning Speed (2020) · 44 Smart Beehive Guardians (2020) · 45 Cutting Kitchen Food Waste (2019) |
| 10. Keeping People Safe and Helping Everyone | 46 Eyes in a Smartphone (Seeing AI, 2017) · 47 Earthquake Seconds Early (Android alerts, India 2023–24) · 48 Reading Brain Signals to Speak (UCSF, 2023) · 49 Voices Everyone Understands (Project Euphonia, 2019) · 50 Ocean Plastic Trackers (2022) |

Things I already flagged for Gemini to fix in the plan:
- Kavach is not AI.
- Copilot is not app testing.
- "Fake money" was really card fraud.
- The 2019 black-hole image was not made by AI; the 2023 sharpening was.
- The pool/drowning story was too scary and was removed.
- `google.com/search` links are not sources.

## 6. Tech: how everything works

**Stack:** .NET 10 MAUI Blazor Hybrid. `global.json` pins .NET 10, because GitHub's machines also have .NET 11. TreatWarningsAsErrors is on.
- `src/TimeWindow.Core` (net10.0): `Catalog.cs` holds the records (Story, Stage, HowItWorks, Benefit, quiz…) and `StoryPlan.cs` holds the step order. JSON is read with a source generator, case-insensitive.
- `src/TimeWindow.UI`: the Razor class library with all pages (`Pages/*.razor`), `Services/Theme.cs` (book colours and 3D art) and `wwwroot/`:
  - `app.css`
  - `stories.json`: an embedded resource with all content
  - `img/`: story pictures
  - `art/` and `art/fx/`: Fluent 3D PNGs
  - `voice/`: Sunny's MP3s and `index.json`
  - `fonts/`
- `src/TimeWindow.Web`: a WebAssembly preview of the same UI, for checking in a browser.
- `src/TimeWindow.Mobile`: the Android app.
- `tests/TimeWindow.Core.Tests`: xunit tests. **`dotnet test` fails locally** (the test assembly fails to load); the tests run in CI. Locally, check the same rules with a short Python script instead.

**Story player steps:** Start → 5 stages → How (new stories only) → Then/Now → Facts (Innovator only) → Question → Complete.
- Each stage has two beats: line 1, then line 2.
- Little mode plays stages 1, 3 and 5, with one question.

**`stories.json` rules (enforced by `CatalogTests`)**
- Format: Python `json.dumps(ensure_ascii=False, indent=1)` plus a final newline.
- 25 stories in 5 books. Each story has 5 stages, 4 benefits (Automatic, Easier, Smarter, Faster), 3 quiz items with distinct answers, and non-empty facts.
- `question` starts with "Have you ever wondered"; `lastLine` contains "AI has grown".
- Every stage has `line2`, a valid `mood2` and exactly 2 `art` names that exist in `wwwroot/art/fx`. The last stage's `mood2` is "love".
- Valid moods: happy, laugh, wow, think, wink, love, sleepy, oops, sad, excited.
- A `picture` of the form `have:name` means `img/name.jpg`; any other text is shown as era art.
- `howHard` is "Time · Helpers".
- `how` = {senses, thinks, acts, like (starts "It's like"), bigKids, little (≤ 6 words), team}.

**Sunny's voice**
- Run `python scripts/voice/record.py` (Kokoro TTS, voice af_heart). The model files are in `%USERPROFILE%\.cache\kokoro`.
- It records only new lines and deletes old ones; each file name is a hash of the line.
- Run it after any change to spoken text. It takes a few minutes, so run it in the background. Commit `wwwroot/voice/` with the change.

**Preview in the browser**
- `.claude/launch.json` has a configuration "app": `dotnet run --project src/TimeWindow.Web --launch-profile lan`, on port 5080. Start it with the preview tool, then open http://127.0.0.1:5080.
- **Restart it after any change to `stories.json` or Razor files.**
- Check at a phone size of 375×812.

**Build and release**
- Local check: `dotnet build TimeWindow.slnx` should give 0 warnings and 0 errors.
- `.github/workflows/android.yml` runs on every push to `main` that touches `src/**`, `global.json`, `scripts/android/**` or the workflow itself.
  - It builds the signed APK, tests it on an emulator and publishes GitHub Release `v0.1.<100 + run number>`. Phones then offer the update.
  - It takes about 5–10 minutes.
- A separate CI workflow runs the tests.
- To see when a release is out, check the redirect of https://github.com/RahgulKrishna/WowAI/releases/latest. The GitHub API is rate-limited without a login.
- A push that touches only files outside those paths, such as `content/`, `handoff/` or the README, does not make a new APK. A change to `stories.json` does, because it lives under `src/`.
- Commit messages end with a `Co-Authored-By` line for Claude.

**Other scripts**
- `scripts/content/book1.py`: how Book 1 was written into `stories.json`. Copy it for the next books.
- `scripts/photos/find.py` and `use.py`: Wikimedia Commons public-domain photos, used by the old stories. Credits are in `PHOTO_CREDITS.md`.
- `scripts/android/smoke.py`: the emulator test used by CI.

## 7. Pictures: "WOW AI style" (owner's choice, 2026-12-16)

- **Realistic, high-quality AI pictures**, never cartoon or comic, in one house style for every story. They go into the app as they are, with no editing.
- **The style:** photorealistic and cinematic, like a science documentary. Warm golden light; cream, rose and pale-sky colours; shallow depth of field; one clear subject in the centre.
- **The signature:** a faint rose-gold "firefly" glow wherever AI is working, and no glow in pictures from before AI.
- People look real, with light skin tones, never as close-up portraits. Children appear only small, with family. No text, logos or anything scary.
- **Square, 1:1.** Every picture area in the app is roughly square and crops with object-fit: cover.
- **11 pictures per story, 55 per book:** a cover plus two per stop, one for each of Sunny's two lines. The owner was angry when I first asked for only one per stop: the old stories had two per stop.
- **One prompt per book.** The owner pastes it once into Gemini ("Create image", best model) and types "continue" until all are made. The Book 1 prompt is in `content/ai-stories/book-01-image-prompts.md`; reuse its exact style block for every book.
- Gemini usually can't bundle its pictures into a ZIP. The owner downloads them into one folder, and you match them by looking at each one.

## 8. History of recent decisions (2026-12-12 to 2026-12-17)

- **12-12:** The owner moved here from an earlier account; Milestone 1 of the app was built. An unrelated portfolio was wrongly built inside this folder and reverted (so: never do that).
- **12-13:**
  - Real voice (Kokoro) and real photos.
  - Phone updates like the owner's other app, Enso.
  - Stories became walkthroughs with Sunny.
  - Comic pictures from Gemini for stories 1–2.
  - Dribbble-style library screens: Home, Stories, Saved, Me.
- **12-14:**
  - The owner approved the design (tag `design-ok-2026-12-14`).
  - Then the Baby Rose palette: no blue, no yellow, light colours only. Rejected: violet, honey, coral, green, yellow-charcoal, caramel beige.
- **12-15:** New content direction: AI-first stories from 2016–2026 only. The master prompt went to Gemini, the 50-story plan was made and corrected.
- **12-16:**
  - Book 1 was checked, fixed and put into the app with the new "How does the AI work?" screen.
  - Released v0.1.133.
  - Picture style decided (WOW AI style, 55 per book, one prompt).
- **12-17:** The owner is moving to another Claude account. This handoff was written.

## 9. Saved memory notes from this account (full text, newest rules win)

These were my private notes. They are copied here because the new account cannot see them.

**Picture style (2026-12-16).** Story pictures are photorealistic "WOW AI style", 1:1, with a faint rose-gold AI glow and no glow before AI.
- 11 per story: a cover plus 2 per stop.
- One single prompt per book, with "continue". The pictures go in as they are.
- Check each picture, save it as a 1080px JPG in `wwwroot/img`, and wire it as described in section 4.1.

**Content: recent AI only (2026-12-15).**
- Stories cover only 2016–2026. Each one shows a job before AI, how AI changed it step by step, and how the AI works. AI is the hero, shown positively.
- The owner's examples: driver → self-driving; checking by eye → AI spots the problem and alerts people; robotics; medicine.
- The owner makes the content in Gemini from the master prompt (10 books × 5, one book per reply, with a fact-check table).
- Check every year and link before importing. Don't write the stories yourself unless asked. Discuss app design for the new content only after the content is ready.

**Design revert point (2026-12-14).**
- If the owner says "revert", restore `src/` from local tag `design-ok-2026-12-14` (ab3b204) as a new commit; never rewrite history.
- No blue accent, no yellow, light colours only. The palette is Baby Rose. Always show palette options visually and wait for the owner's pick.
- The note "story covers stay the old photos" applied to the old stories. The new AI stories get the new Gemini covers.

**No childish art (2026-12-12/13).**
- The owner wants a premium, polished look even for a kids' app.
- No flat emoji glyphs and no crude drawings. Polished 3D art (Fluent 3D) in a soft pastel layout is wanted.
- Character art only if professionally made.
- Sunny is a simple geometric smiley with many moods. That is fine; a detailed cartoon character drawn by Claude is not.

**Lessons follow the brief (2026-12-12), superseded for story order on 2026-12-15.**
- Use the owner's brief, not invented syllabi. The owner was annoyed when I replaced their lessons with an AI-history syllabus.
- The mascot's name is not final ("Sunny" is the working name).
- The 30 lesson models in `content/lesson-models/` (games, quizzes, age modes) are kept as a later step.

**Ask before a new folder (2026-12-12).** Never create files for an unrelated side project inside this folder. Ask where to build first.

**Taste Skill reference.** For web or portfolio design (not this app), the owner likes the Leonxlnx "taste-skill" rules: https://github.com/Leonxlnx/taste-skill. That was used for their brother Dharan's HR portfolio in `D:\Working projects\Dharan Portfolio`, a separate project.
