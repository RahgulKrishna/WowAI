# Time Window: project handoff (as of 2026-12-08)

> **Newest handoff (2026-12-17): read [`handoff/START-HERE.md`](handoff/START-HERE.md) first.** It holds the current status, the owner's rules, the content and picture process, and what to do next. Where this README disagrees with it, START-HERE wins. This README stays for the older history.

## 0. Note to the next Claude (read this first)

This project was started with Claude in a different Claude account (Claude desktop app, Code tab) on 2026-12-07 and 2026-12-08. The owner has now moved to a new account and connected this folder to you. You have no memory of that earlier work: this folder IS the memory. Everything from that session is here:

- this README: decisions, what is done, every pending feature, and the owner's messages in summary;
- `memory-notes/`: the preferences notes the previous Claude saved;
- `session-transcript/`: the complete raw session log (JSONL), in case you need an exact detail.

Continue from section 4 ("Pending"). Talk to the owner in Tamil (they write in Tamil, often by voice typing, so wording can be rough: read for intent). Keep all app text in English.

Read this first. It records everything done so far, every decision the owner made, and what is still pending.
The next assistant should read this file, `brief/REQUIREMENTS.md`, `brief/LESSONS.md` and `memory-notes/` before doing anything.

## 1. What the app is

**Time Window** is a Duolingo-style learning app for kids aged 3–12. It shows, mostly in pictures, how people did everyday things long ago, how computers changed them, and how AI helps now.
The full brief is in `brief/REQUIREMENTS.md` (screens, design tokens, milestones, folder structure) and `brief/LESSONS.md` (lesson content and image sources).

## 2. Decisions the owner has made (follow these)

### Tech stack
- **.NET MAUI native** (XAML + MVVM with CommunityToolkit), **Android first**.
- Follow the conventions of the owner's other app, Enso (`D:\Working projects\Enso`):
  - net10.0-android, SupportedOSPlatformVersion 24, apk output.
  - Directory.Build.props with TreatWarningsAsErrors and LangVersion latest; a `.slnx` solution.
  - A Core library plus xunit tests.
  - GitHub Actions android.yml: `dotnet workload install maui-android`, `dotnet publish -f net10.0-android`, then an emulator smoke test.
- The owner chose MAUI over Flutter for their .NET career. Smooth animations are expected.

### Rules from the brief
- Offline only: no network calls, analytics, ads or login.
- Ask the owner before adding anything that is not in the brief files.
- Follow Milestones 1–2 (REQUIREMENTS Section 10) first, then show the owner before starting Milestone 3.
- Keep the Section 9 folder structure.

### Design direction
- **Real, meaningful images:** public-domain/CC0 photos. No toy-shape scenes, no company logos, no real children's photos, no stock or Google Images.
- **Story-led lessons:** how it was → the change (with music and sound effects) → what came next → why it's useful now. Cover automation across industries, from mail to driving.
- **Keep the Duolingo-style questions.**
- **App text is English only.** Never put Tamil text in the app. The owner chats in Tamil; reply in Tamil.
- **Do not deliver designs on the Claude Design canvas.** Give a real, runnable prototype or app.

### Teacher character (BYTE)
- BYTE is a **fox**, the app's main character. It reads every screen aloud.
- The owner **rejected every character Claude drew in SVG** (pebble BYTE, duck, panda, penguin, bunny) and anything Claude drew on top of sourced art (a mouth or cheeks added to the Microsoft 3D fox).
- **Rule:** use professionally made art only, never draw over it.
- **Current placeholder:** Google Noto fox, used unchanged. It is still when quiet and plays Google's own laughing animation while it talks (files in `prototype/img/teacher/`).
- **What the owner actually wants (latest):** a cute **full-body** fox teacher, dressed nicely (suit, cardigan, glasses, etc.), that talks with its mouth and does actions (point, think, celebrate, wave...).
  No free ready-made one exists. Three routes were offered; the owner has not chosen yet:
  1. **Recommended:** generate a character sheet with an image AI (ChatGPT/Gemini) using `FOX_CHARACTER_SHEET_PROMPTS.md`. It covers 11 poses plus mouth-open and mouth-closed frames for lip-sync. Then wire the frames into the app.
  2. Remix the Rive "Fox interactive character" (CC BY): https://rive.app/marketplace/19884-37363-fox-interactive-character/
  3. Pay a designer (e.g. Fiverr) for a talking fox mascot with full rights.
- The owner complained that the fox "keeps jumping". The idle bounce is now turned off; it only moves when talking or celebrating.

## 3. What is done

### `prototype/` (a clickable HTML prototype, not the real app)
To run it, from this folder:
```
python -m http.server 5077 --bind 127.0.0.1 --directory prototype
```
Then open http://localhost:5077.

**`index.html`: the full app flow.**
- Screens: splash → home → story → compare → quiz → done.
- Lesson 1.1 "Sending a message" is playable end to end:
  - story steps: envelope, writing a letter, postman, mail train ("Many days");
  - time jump to computers (email, "1 second");
  - time jump to AI (AI suggests birthday messages, the child picks one);
  - closing step: video calls with family.
- Compare: an old-versus-new slider wipe.
- Quiz: two questions, "Which came first?" and "Put them in order", with gentle try-again feedback.
- Done screen: "What you learned" cards and the museum reward.
- BYTE reads every screen aloud with the browser's speech voice. Tapping BYTE replays the line.
- Sound effects: whoosh and chime (WebAudio).
- Design tokens from REQUIREMENTS §12: cream #FFF8EC, yellow #FFC83D, success #4CC38A, try-again #FF9F43 (never red), violet #7B5CFF. Era colours: long ago #B5653A, computers #2E6F95, AI #7B5CFF.

**Teacher files:**
- `fox.js` and `fox.css`: the current fox teacher.
- `mascots.js`: switch teachers with `?m=fox|duck|panda|penguin|bunny`. The default is the fox.
- `duck.js`, `duck.css`, `teachers.html`, `duck-sheet.html`: the rejected drawn animals. They are kept only because the shared CSS hooks live in `duck.css`. Do not reuse those characters.
- `candidates.html`: review page comparing Microsoft Fluent 3D and Google Noto animals (it loads images from the web, so it is not part of the app).

**`img/`:** 14 public-domain/CC0 photos, each credited in `PHOTO_CREDITS.md`, plus `img/teacher/` (fox files and licences).

### Other files
- `PHOTO_CREDITS.md`: licence, author and source for every image. Keep it updated; the app needs a credits screen.
- `FOX_CHARACTER_SHEET_PROMPTS.md`: prompts for the new full-body teacher fox.
- `CHARACTER_PROMPTS.md`: older prompts for Tara, Grandpa Leo and pebble BYTE. Outdated for BYTE; the Tara and Leo parts may still help.
- `tools/search.py` and `tools/fetch.py`: Wikimedia Commons search and download scripts. They keep only PD/CC0 files and write credits.
- `memory-notes/`: notes the previous assistant kept about the owner's preferences.
- `.claude/launch.json`: preview server configuration for the prototype.

## 3a. The app code (Milestone 1, built 2026-12-12)

The app is named **WOW AI** (tagline "World of Wonders"; Android id com.rahgulkrishna.wowai), chosen by the owner on 2026-12-13. The code projects keep the old TimeWindow.* names inside; only what people see was renamed. GitHub: RahgulKrishna/WowAI.

Built like Ensō: .NET 10 MAUI Blazor Hybrid. Every screen is written once in Razor and shown both in a browser (for building) and in the Android app.

- `src/TimeWindow.Core`: stories, questions, age plans, progress, stars and badges (no UI).
- `src/TimeWindow.UI`: all screens (`Pages/`), Sunny and other parts (`Components/`), styles and `tw.js` (`wwwroot/`). `wwwroot/stories.json` is made from `content/stories/*.js` by `node tools/build-stories.js`.
- `src/TimeWindow.Web`: the browser preview. Run it with `dotnet run --project src/TimeWindow.Web` and open http://localhost:5080 (or the preview entry "app" in `.claude/launch.json`).
- `src/TimeWindow.Mobile`: the Android app (not in the .slnx). The APK is built by `.github/workflows/android.yml`, which needs a GitHub repo.
- `tests/TimeWindow.Core.Tests`: run in CI (`ci.yml`). Windows App Control on this PC blocks locally built test DLLs.

Works now: welcome (name only), home, books, all 25 stories playable (every age mode), time-travel, the 4 question types, stars, museum, rewards, Me, the grown-ups area, progress saved on the device, Sunny's voice.
Not yet: music and sound effects, photos for most stages (they need permission to download), the Lexend font (needs permission), Little mode questions as pictures.

**Phone app and updates (2026-12-13), the same way as Enso.**
- Every push to main builds the APK, tests it on an emulator (`scripts/android/smoke.py`: welcome → age → name → home → Story 1), and, if it passes and is signed with the WOW AI key, publishes it as the latest GitHub Release `v0.1.<n>`.
- The app checks GitHub Releases when it opens (and every 4 hours) and shows "A new WOW AI is ready" → Update. It installs over the old app; stars stay. This update check is the app's only network call.
- First install: https://github.com/RahgulKrishna/WowAI/releases/latest/download/WowAI.apk
- Signing key: `C:\Users\HP\Documents\WOW AI signing key\` (never in the repo). GitHub needs the secrets TW_KEYSTORE and TW_KEYSTORE_PASSWORD from that folder; without them nothing is released.

**Stories are walkthroughs (owner asked 2026-12-13, replacing the missions).** No Grandma, no "Hey Explorer". Each story opens with Sunny's hello (a different one each time from `greetings` in `stories.json`; the first story gets Sunny's introduction) and a "Have you ever wondered…?" question. Each of the 5 steps is told in two beats with two pictures: `line` with the photo of the time, then `line2` with two 3D pictures (`art`, files in `wwwroot/art/fx`, Fluent Emoji, MIT) of how it felt. Sunny's face follows the story (`mood`, `mood2`): sad in the hard old times, happy as things get better. The AI step fits the topic (email: AI writes from a few words and fixes grammar; phone: live Tamil ↔ English translation), and `lastLine` says how much AI has grown. Moving between steps is a time travel: the picture zooms into rings, the year flies in, the next picture zooms out, with a whoosh made by Web Audio (`tw.sfx`, follows the sounds switch). The age question is gone from the welcome screen (everyone starts as Explorer; grown-ups can still change it). To change a story, edit `stories.json` and run `scripts/voice/record.py` again.

**Comic pictures (owner's idea, 2026-12-13; stories 1 and 2 done).** The owner makes comic pictures with Google Gemini from a prompt we write (style: hand-drawn storybook comic, Arun the boy and Sunny the yellow ball in every picture, no text in the pictures, sepia for old times, bright for today) and brings them as a ZIP: `0.png` (cover), `1A.png`, `1B.png` … `5B.png`. We cut the ink border and the corner mark, save them 1080px as `wwwroot/img/c<story>_<n>.jpg`, and set `comic` (two pictures) and `bang` (two comic sound words, "BEEP BEEP!") on each stage. A comic step fades in with a light sweep and twinkling stars and soft bells (`tw.sfx("shimmer")`; time travel is a gentle dissolve with `"travel"` bells — the owner asked for no bangs), zooms slowly like a camera, and its sound word appears as a cream-paper label in the painted look. Stories without comics keep the photo + 3D picture beats. The comic cover (0.png) is not used: the owner prefers each story's old photo cover, so story covers never change.

**Storybook library screens (owner's Dribbble pick, 2026-12-13).** Tabs are Home, Stories, Saved and Me, centred near the bottom, no search button (owner: not needed). Museum and Rewards open from Me; the star pill on Home opens Rewards). Home has a big "continue" card (the story's picture with a frosted glass panel: title, step and minutes left, a progress bar and a play button), an "Up next" row of story cards and the book tiles. Book tiles on Home are picture cards (the first story's picture with a frosted label). Colours are calm: one violet accent, white cards, lavender icon chips. Stories has a search box, book filter chips and a two-column grid of cover cards. Each card opens the story's own page (`about/{n}`): the picture full size with glass back and heart buttons, then a sheet with the question, the times you'll visit (a picture per step), a big start button and a listen button. The heart keeps a story in Saved (`Progress.Saved`). No book-opening animation (owner said so).

**Baby Rose look (owner, 2026-12-14: "no blue", "no yellow", only light colours; picked baby rose from four rose options).** Pale pink pages (#FDF2F5), white cards, deep plum-brown text (#3D2A30), soft rose (#E38BA6) for the main buttons, progress bars and toggles, light pink (#FADCE6 / #FCE4EC) for the open tab, chosen chips and icon chips, deep rose (#B4577A) for icons and links. No blue, violet or yellow in the app chrome (Sunny himself stays a yellow face; story-era scenes keep their own look). Icons are Phosphor Icons (MIT, inlined in `Components/Icon.razor`): two-tone, rose lines with a light pink fill, and the filled version for the open tab. The approved design before these colour changes is the local git tag `design-ok-2026-12-14` (ab3b204): if the owner says "revert", restore `src/` from that tag in a new commit. Me shows the name (tap to change), a level every 5 stories (New traveller, Time explorer, History hunter, AI detective, Future builder, Time master), stories/stars/days in a row, each book's progress, Collections (rewards, museum, saved) and Settings.

**AI-first stories (owner, 2026-12-15/16).** Stories now cover only the last ten years (2016 to today), and AI is the hero: each one shows how people did a job before AI, then each AI step with its real year, then how that AI works. The owner writes the content with Google Gemini from our master prompt: 50 stories in 10 books, one book per reply, each with a fact-check table. We check every year and link before a book goes into the app; the checked text is in `content/ai-stories/` (it says what was fixed). Book 1, "Getting Around", has replaced the old Book 1 as stories 1–5. The old books 2–5 stay until their new books arrive.
- Each new story has a `how` block (`HowItWorks` in `Catalog.cs`): senses, thinks, acts, an "It's like…" comparison, a big-kids paragraph (Innovator only), a six-word caption for Little, and what people still do.
- After the last stage, StoryPlan adds a "How does the AI work?" step (`StepKind.How`) for every age. `scripts/voice/record.py` records its lines too.
- Pictures for the new stories are still to come: the owner makes them with Gemini from each stage's `picture` text. Until then each stage shows the era art and its 3D pictures, and story cards show the book's 3D car.

**Light look, real voice, real photos (owner asked 2026-12-13).** The design follows the owner's six Dribbble picks: soft lavender pages, white rounded cards, pastel tiles per book, 3D pictures (`wwwroot/art`, Fluent Emoji by Microsoft, MIT), the rounded Nunito font (`wwwroot/fonts`, OFL) and a floating tab bar. Story screens are light too. Sunny's voice is recorded: every line the app says is an MP3 in `wwwroot/voice`, made with the Kokoro voice model by `scripts/voice/record.py` (run it again after changing any line in `stories.json`; lines not recorded fall back to the phone's voice). 104 of 125 stages have a free photo from Wikimedia Commons (`scripts/photos/find.py` searches, `use.py` puts chosen ones in and writes credits); the Grown-ups screen lists every credit.

## 4. Pending, in order

1. **Teacher fox:** the owner picks a route (section 2). If they choose the prompts route, they generate the images and save them in `prototype/img/teacher/fox/`. Then:
   - wire the poses in: mouth frames swap while the voice speaks, and actions play per moment (point at pictures, celebrate on a right answer, "oops" on a wrong one);
   - remove the Google fox placeholder and the old drawn animals;
   - update the credits.
2. **Spoken lines:** the owner was unhappy with how the home line sounds ("Hi, I'm BYTE, your time-travel fox… Tap Sending a message to start"). Ask for the exact wording they want.
3. **Build location (not answered yet):** this PC has .NET SDK 10.0.102 and JDK 17, but no MAUI workload and no Android SDK. Either:
   - install them locally (about 5–10 GB; ask first), or
   - build in GitHub Actions like Enso.
4. **MAUI app, Milestones 1–2** (REQUIREMENTS §10), in the §9 folder structure:
   - port the prototype screens to XAML/MVVM;
   - load lessons from JSON;
   - TTS through the platform speech engine;
   - a reusable teacher view;
   - bundle the Andika font (the prototype loads it from Google Fonts, which breaks the offline rule);
   - age modes (little / explorer / innovator) and the parent screen.
5. **Show the owner the Milestone 1–2 result** before starting Milestone 3.
6. **Characters Tara and Grandpa Leo:** same rule as BYTE, professional art only.
7. **Credits screen** in the app, including "Noto Emoji Animation by Google" (CC BY 4.0) while that fox is used.

## 5. Working style the owner expects

- Be fast and show real, runnable results.
- Don't show crude placeholders.
- Explain choices simply in Tamil; keep all app text in English.
- Ask before downloading files, installing tools, or adding anything outside the brief.

## 6. Full feature checklist from the brief (nothing built in MAUI yet)

Status key: **[proto]** = shown in the HTML prototype only; **[ ]** = not started. Nothing exists in MAUI yet.

### Screens (REQUIREMENTS §4)
- [proto] Splash: BYTE appears, 2 s max, loads progress
- [ ] First-time setup (parent): age mode, language, optional child first name; defaults Explorer + English
- [proto] Path / home: lessons unlock in order, locked = grey with lock, done = 1–3 stars. Still to build: winding road per world, BYTE hops to the current lesson
- [proto] Lesson player: full-screen scenes, progress bar, big next arrow, narration
- [proto] Lesson complete. Still to build: stars flying into a jar, confetti, "Play again" / "Back to path"
- [ ] Tara's Museum: display stands; tap an object to replay a 10 s memory from Grandpa Leo
- [ ] BYTE's Room: wardrobe of unlocked items, drag onto BYTE
- [ ] Parent area behind the parent gate: progress, age mode, language, sound, time, credits

### Lesson engine (§5)
- [ ] Lessons as JSON, player shows screens in order
- Screen types:
  - intro [proto], scene [proto], compare [proto], outro [proto]
  - activity [ ], dig_deeper [ ], quiz [proto, 2 questions]
- Activities:
  - tap_target [ ]
  - drag_to_target [ ]
  - order_sequence [proto]
  - match_pairs [ ]
  - sort_groups [ ]
  - spot_difference [ ]
  - count_tap [ ]
  - choose_one [proto]
- [ ] Age-mode rules:
  - Little: no text, auto narration, accepts the answer after a second try
  - Explorer: captions of 6 words or fewer, hint after one wrong try
  - Innovator: adds dig_deeper and quiz
- [ ] Stars: 3 = at most one wrong try, 2 = more wrong tries, 1 = finished; replay to earn more

### Rewards (§6)
- [ ] Next lesson unlocks after 1 star
- [ ] Effort praise
- [ ] Gentle "days you played this week" sun chart that never resets or scolds
- [ ] Museum objects and BYTE accessories as collectibles
- Never add: leaderboards, lives, purchases, gems, guilt notifications

### Visual, animation, sound (§7)
- [proto] Design tokens and era colours (full list in §7: long ago, machines, computers, AI, future)
- [ ] Fonts: Andika (child screens) and Lexend (parent area), bundled; child text at least 20 sp
- [ ] Touch rules: targets at least 80 dp; at most 4 tappable items per screen; no double-tap or pinch
- Animations:
  - BYTE states [proto, placeholder fox]
  - Time Window portal, 1 s [proto, simple version]
  - compare wipe [proto]
  - correct pop / wrong wobble [proto]
  - complete screen: stars into the jar and confetti [ ]
  - path hop [ ]
- [ ] Lottie character animations: SKLottieView. The new fox will need either frames or Lottie/Rive files
- Sound:
  - TTS narration [proto]
  - recorded voices preferred [ ]
  - one music loop per world, lowered under the voice [ ]
  - sound effects: tap, drag, chime, star, confetti, whoosh [proto, partial]
  - era sounds [ ]
  - separate volume controls for voice, music and effects [ ]
- All audio CC0 or original

### Safety and accessibility (§8)
- [ ] No ads, no purchases, no links out of child screens; fully offline; progress stored locally
- [ ] Parent gate: hold a button 3 s, then answer an adult question ("Tap the number forty-seven")
- [ ] Optional play-time nudge (15/30/45 min). BYTE yawns and suggests a break; it never locks mid-lesson.
- [ ] Google Play Families policy
- [ ] Spoken descriptions of pictures, caption toggle, colour never the only signal, portrait + landscape, phones + tablets
- [ ] Credits screen listing every asset and font with its licence

### Tech (§9) and milestones (§10)
- Stack:
  - CommunityToolkit.Mvvm and CommunityToolkit.Maui
  - SkiaSharp.Extended.UI.Maui for Lottie
  - Plugin.Maui.Audio
  - MAUI TextToSpeech
  - sqlite-net-pcl or JSON for storage
  - content in Resources/Raw
- Use the folder tree in §9 exactly.
- Milestones:
  1. Foundation: project, navigation, Path with locks, progress storage, parent gate
  2. Lesson player: JSON; intro, scene, compare and outro; narration, captions, age-mode filter
  3. The 8 activities, feedback, hints, stars, complete screen
  4. Delight: Lottie BYTE, music, effects, Museum, BYTE's Room, final art and voices
  5. Release: accessibility, reduce motion, credits, tests, Play internal testing
  6. Worlds 2–6, then Tamil
- **Show the owner after Milestones 1–2 before starting 3.**
- Acceptance criteria are listed in §10 (for example, a 4-year-old finishes Lesson 1.1 alone; works in flight mode; progress survives a restart).

## 7. Exact prototype sequence (Lesson 1.1, "Sending a message")

1. **Splash:** "Time Window", "Travel through time with BYTE the fox", **Let's go!**
2. **Home:**
   - BYTE says "Hi! I'm BYTE, your time-travel fox. Let's see how people did things long ago. Tap Sending a message to start!"
   - World 1 "Everyday Things"
   - Lesson cards: 1 Sending a message (open); 2 Taking a test, 3 Doing sums, and more (locked)
3. **Story steps** (photo + BYTE line + caption chip). The chip notes are in square brackets.
   1. Envelope intro
   2. A person writing a letter
   3. Postman on a bicycle
   4. Mail train [chip "Many days"]
   5. Time jump (blue #2E6F95): "Then computers came!"
   6. Computer and email [chip "1 second"]
   7. Time jump (violet #7B5CFF): "Now, AI can help!"
   8. Typing with AI: the child picks a message, "Happy birthday, Grandma! I miss you." or "Happy birthday! See you soon."
   9. Phones: "Now families talk every day."
4. **Compare:** a slider wipes from the old letter to the new message.
5. **Quiz:**
   - Q1 "Which came first?" (letter is the answer)
   - Q2 "Put them in order: oldest first" (letter → email → AI)
   - Feedback: right = chime + happy; wrong = soft "oops" + hint, then the answer is shown
6. **Done:**
   - "Lesson complete! You did it! Hooray!"
   - "What you learned": Letter / many days, Email / one second, AI helper / you choose
   - "The old letter goes into Tara's Museum!"
   - BYTE dances

## 8. The owner's messages in this session (summary, in order)

1. **Initial request:** build Time Window in .NET MAUI Android MVVM with Enso conventions. Make a clickable prototype of the 5 screens in §12 with Lesson 1.1 playable from JSON; follow Milestones 1–2 and show the result before Milestone 3. Offline only. Ask before adding anything outside the files. Start with a short plan.
2. Asked which stack is best for a scalable Play Store app and for their .NET career. Answer given: MAUI.
3. Worried about smooth animations. Said Flutter and Figma are on their resume but they don't know Flutter. Advised: MAUI with Skia/Lottie is smooth enough; stay on .NET.
4. "Make it a native MAUI app, working perfectly. First show a mock design."
5. **Rejected the first design:**
   - it looked like a toy, the characters were low quality, and it had Tamil text;
   - wants real images and story-led lessons;
   - wants the Duolingo-style questions kept;
   - wants automation shown across industries, from mail to driving;
   - wants English-only app text.
6. "OK, do it": approved downloading about 12 public-domain photos.
7. Wants a funny animal teacher that talks with its mouth and an AI voice, like a duck kids love. Not in Claude Design, a beautiful real design.
8. "Try another animal" → panda, penguin and bunny were drawn.
9. **Rejected all drawn animals:** "take a cute 2D animal from the internet, a bird or a lion; don't create your own cheap comic ones."
10. Picked the **fox**: "use fox and make it good cute".
11. **Rejected the drawn mouth on the Microsoft fox:** "use the design you showed, don't draw your design; it is not even laughing." → switched to Google's laughing animated fox, used unchanged.
12. "Yes, keep it."
13. **"The fox just keeps jumping. Give a full fox, standing, in a coat-suit or nice dress, with glasses, teaching, talking, doing actions. The fox is our main character."** → no free one exists; three routes offered (section 2); the idle bounce was removed.
14. Moving to another Claude account: asked for this README with everything done and pending, the memory, and a note for the next Claude.

## 9. Saved memory notes (full text)

These are also in `memory-notes/`.

**time-window-design-direction:**
- Rejected toy/CSS-shape mockups.
- Wants real, meaningful images.
- Wants story-led lessons: how it was → change, with music and SFX → what came → why it's useful now; automation across industries.
- Keep the Duolingo-style Q&A.
- English-only app text; reply to the owner in Tamil.
- Characters must look beautiful.
- Teacher: BYTE the fox (Google Noto fox placeholder used unchanged).
- Never draw over sourced art.
- No Claude Design canvas; give a real runnable prototype.
- Prefer PD/CC0 photos.

**teacher-character-source:**
- The owner rejected all Claude-drawn SVG teachers as cheap.
- Use professionally made 2D art with a free, clearly stated licence. Prefer art with mouth frames or a rig.
- Show the options and get permission before downloading.
- Approved: Google Noto fox unchanged.
- The latest wish is a full-body, dressed fox teacher with glasses (see section 2).
