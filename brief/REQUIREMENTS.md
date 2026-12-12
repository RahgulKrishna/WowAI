# Time Window: Product Requirements (App)

A Duolingo-style learning app for children aged 3–12 that shows, mostly in pictures, how people did everyday things long ago, how computers changed them, and how AI helps today. This document is the build brief for development; lesson content lives in LESSONS.md.

## 0. App name

**Time Window** — store title: *Time Window: Before AI, After AI*.

The name comes straight from the story: BYTE opens a round Time Window so Tara can see how people did things long ago. It is short, easy for a 4-year-old to say, works in any language, and doesn't say "AI" so it won't age.

**App icon:** a round glowing window (violet-to-sunrise gradient ring) with BYTE's face peeking through, on a cream background. No text in the icon.

Before publishing, run a trademark search and check the Play Store for the exact name.

## 1. Vision and audience

**One-line goal:** a child taps through a short, picture-led story and comes away feeling *"People used to do this by hand, and now technology helps us do it differently, and I still have to think!"*

**Core message (every lesson must carry it):** past people were clever, every invention builds on an older one, AI is a helper that can be wrong, and people make the decisions.

**Age modes.** The same lesson and the same pictures serve three ages. A parent picks the mode once at setup; it can be changed in the parent area.

| | Little Explorer (3–5) | Explorer (6–8) | Innovator (9–12) |
| --- | --- | --- | --- |
| Reading needed | None. Everything is spoken | Very little: 6 words or fewer per screen, also spoken | Short sentences, voice optional |
| Screens per lesson | 4 | 6 | 6 + one "Dig deeper" card |
| Interaction | One big tap or one drag per screen | Tap, drag, match, order | Adds a 3-question quiz and "spot the AI mistake" |
| Facts | No dates, no names | Names of a few famous inventors | Dates, inventors, how it works inside |
| Lesson time | About 2 minutes | 3 minutes | 4–5 minutes |
| Wrong answer | Gentle wobble, the right answer glows | Wobble, hint from BYTE, try again | Short explanation of why |

**Not in scope:** teaching children to use chatbots, any live AI chat inside the app, ads, social features or leaderboards.

## 2. Characters

Three characters appear in every lesson. Their look and voice never change.

| Character | Who | Look (fixed) | Voice and role |
| --- | --- | --- | --- |
| **Tara** | 8-year-old girl, the child's stand-in | Warm brown skin, black hair in two round puffs with orange bands, mustard-yellow jacket with pockets, teal trousers, red sneakers, green notebook in her pocket | Curious, quick, sometimes wrong and happy to admit it. Asks the lesson's question |
| **Grandpa Leo** | Tara's grandfather, a retired engineer who keeps old machines in his attic | Tall, thin, white hair, grey moustache, round glasses on a cord, brown cardigan over a cream shirt | Warm and patient. Opens each world with an old object from his attic, shares memories ("When I was young, we…") |
| **BYTE** | A friendly AI helper who lives in Grandpa Leo's old tablet; the app's mascot | Small, round, frosted-white pebble shape that floats; face of two oval eyes and a line mouth on a soft screen; glowing ring around the middle; two little hands made of light. Never a humanoid robot, never red eyes | Guides lessons, cheers, gives hints. Says "Let's check it!" and sometimes "I'm not sure." Sometimes makes a mistake on purpose so the child can catch it |

Grandpa Leo uses an English name everywhere in the app, in all languages.

**BYTE grows with the child (the main progress toy).** Each finished world gives BYTE something new:

| After world | BYTE gets | Ring colour |
| --- | --- | --- |
| Start | Plain white BYTE | Soft white |
| 1 Everyday Things | A clay-tablet badge | Terracotta |
| 2 Machines Grow Up | Tiny brass gear ears | Brass |
| 3 Helpers at Work | Doctor's mirror, farmer's hat or headphones (child picks one) | Metallic blue |
| 4 How AI Learns | A sparkly pattern cape | Violet |
| 5 Being AI-Smart | "Super Checker" magnifying glass | Cyan |
| 6 Build the Future | A rocket backpack | Sunrise gold |

The child can dress BYTE with any unlocked item on the BYTE's Room screen.

## 3. Story arc and worlds

**Frame story:** Tara finds Grandpa Leo's attic full of old machines covered in dust. Each world, Grandpa Leo brings down one object and BYTE opens a round "Time Window" so Tara can see how people used it. After each world the object is cleaned and placed in **Tara's Museum**, a room that fills up as the child plays. The final lesson opens the museum to visitors.

**Lesson pattern:** Tara's question → *Long ago* → *With computers* → *With AI* → a game → star. Same place, same camera angle in all three scenes.

| World | Theme | Attic object | Lessons |
| --- | --- | --- | --- |
| 1 Everyday Things | Messages, tests, sums, answers | An old letter with a stamp | 1.1 Message to Grandma · 1.2 Taking a test · 1.3 Doing sums · 1.4 Finding an answer · 1.5 Review game |
| 2 Machines Grow Up | How computers changed | A room-sized computer photo | 2.1 How big was a computer? · 2.2 Taking a photo · 2.3 Finding the way · 2.4 Talking far away · 2.5 Review |
| 3 Helpers at Work | Doctor, farmer, musician | A stethoscope | 3.1 Doctor · 3.2 Growing food · 3.3 Making music · 3.4 When AI gets it wrong · 3.5 Review |
| 4 How AI Learns | Rules vs learning from examples | A box of picture cards | 4.1 Follow the recipe · 4.2 Learning from examples · 4.3 Spotting patterns · 4.4 Guess the next word · 4.5 Review |
| 5 Being AI-Smart | Checking, fakes, privacy, kindness | A magnifying glass | 5.1 Let's check it! · 5.2 Real or made by AI? · 5.3 Keep secrets safe · 5.4 Who decides? · 5.5 Review |
| 6 Build the Future | Space, building, inventing | A model rocket | 6.1 Robots that help · 6.2 To the Moon and beyond · 6.3 Jobs of tomorrow · 6.4 Invent something! · 6.5 Museum opening |

Content for worlds 1–3 is in LESSONS.md. Worlds 4–6 need content written in the same format before building. Every future idea is labelled "Maybe one day".

## 4. App structure and screens

Icon-only navigation, always visible, home button on every screen.

| Screen | What the child sees | What it does |
| --- | --- | --- |
| **Splash** | BYTE floats in and waves (2 s max) | Loads progress |
| **First-time setup** (parent) | Age mode, language, optional child first name | Behind the parent gate; defaults: Explorer, English |
| **The Path (home)** | Winding road; each lesson a big round button; BYTE hops to the current lesson; locked = grey with lock; done = 1–3 stars | Road surface changes per world: dirt path, cobbles, railway, circuit lines, light |
| **Lesson player** | Full-screen scenes, dot progress bar, big "next" arrow | Plays narration, animation, activity (section 5) |
| **Lesson complete** | Stars fly into a jar, confetti, BYTE dances | Awards stars, unlocks next; "Play again" / "Back to path" |
| **Tara's Museum** | Display stands filling with attic objects | Tap object to replay a 10 s memory from Grandpa Leo |
| **BYTE's Room** | BYTE with wardrobe of unlocked items | Drag items onto BYTE |
| **Parent area** (locked) | Progress, age mode, language, sound, time, credits | Only via parent gate |

## 5. Lesson engine

Every lesson is JSON data, not code. The player reads a lesson file and shows its screens in order.

**Screen types:** `intro` (Tara asks the question), `scene` (one era scene with narration and light animation), `compare` (2–3 era scenes with a wipe slider), `activity` (game), `dig_deeper` (Innovator-only fact card with source), `quiz` (Innovator-only, 3 picture questions), `outro` (takeaway and reward).

**Activity types (build these 8 first)**

| Activity | How it works | Example |
| --- | --- | --- |
| `tap_target` | Tap the right object | Find the bone in the X-ray |
| `drag_to_target` | Drag object to a spot | Letter into the post box |
| `order_sequence` | Drag 3–4 pictures old-to-new | Letter → email → AI |
| `match_pairs` | Drag to match pairs | "Hello" to languages |
| `sort_groups` | Drag items into two bins | People jobs vs machine jobs |
| `spot_difference` | Tap differences between two pictures | Fake tree AI added |
| `count_tap` | Tap each item to count | Spider's legs |
| `choose_one` | Pick one of 2–3 picture answers | Which helper is honest? |

**Age-mode rules:** Little Explorer hides text, shows `intro`, two `scene`s and one `activity`, auto-plays narration, accepts answer after second try (right one glows). Explorer shows all standard screens, captions ≤6 words, BYTE hint after one wrong try. Innovator adds `dig_deeper` and `quiz`, full-sentence captions.

**Stars:** 3 = finished with at most one wrong try; 2 = more wrong tries; 1 = finished. Replay to earn more.

## 6. Rewards and progress

| Keep | Change for children | Drop |
| --- | --- | --- |
| Path of lessons unlocking in order | Next lesson unlocks after 1 star | Leaderboards |
| Short lessons | 2–5 min by age mode | Hearts/lives that block play |
| Celebration animations and sounds | Celebrate effort ("You checked! Great thinking") | Guilt-trip notifications |
| Daily streak | Gentle "days you played this week" sun chart, never resets or scolds | Paid streak freezes, in-app purchases, gems |
| Collectibles | Museum objects and BYTE accessories | Loot boxes |

## 7. Visual design, animation and sound

**Style:** soft, rounded, painterly 2D; warm light; thick friendly outlines; no scary images. AI drawn as flowing dots and BYTE, never menacing robots.

**Era colours**

| Era | Colours |
| --- | --- |
| Long ago | Parchment #E8D5A9, terracotta #B5653A, ochre #C99A3B |
| Machines | Brass #B08D57, bronze #8C6A3F, steam cream #EDE3CF |
| Computers | Metallic blue #2E6F95, phosphor green #3FAE6A, cyan #19D3E6 |
| AI | Violet #7B5CFF, indigo #3B3FBF, luminous blue #5AB8FF |
| Future | Sunrise peach #FFB38A, leaf green #6CCB8A, gold #FFD66B |

**Type:** Andika (children), Lexend (parent area); both SIL Open Font License. Min 20 sp child text.
**Touch:** at least 2 cm × 2 cm (~80 dp); max 4 tappable things per screen; no double-tap, pinch or multi-finger.

**Animation**

| Moment | Animation | Length |
| --- | --- | --- |
| BYTE idle | Gentle float, blinks | Loop |
| BYTE reactions | Happy bounce, thinking tilt, "oops" shrug, dance | 0.8–1.5 s |
| Time Window | Round portal opens with swirling era colour | 1 s |
| Compare | Wipe slider old → new | Child-controlled |
| Correct | Pop, sparkles, bounce | 0.5 s |
| Wrong | Wobble, slide back | 0.4 s |
| Lesson complete | Stars into jar, confetti, BYTE dances | 3 s |
| Path | BYTE hops to next lesson | 1.2 s |

Character animations are Lottie files. "Reduce motion" setting turns off confetti and big movement.

**Sound**

| Layer | What | Rules |
| --- | --- | --- |
| Voice-over | Every on-screen line + Tara, Grandpa Leo, BYTE | Recorded human voices preferred; device TTS as fallback for drafts |
| Music | One calm loop per world matching its era | Auto-lowered under voice |
| Sound effects | Tap pop, drag pickup/drop, correct chime, soft "hmm", star ding, confetti, portal whoosh, BYTE beeps | Under 1 s, soft, no harsh buzzers |
| Era sounds | Quill, stamp thump, bicycle bell, typewriter, dial-up beeps, phone ping | One per scene |

Separate volume for voice, music, effects. All audio original or CC0 (e.g. Kenney CC0 audio, Freesound filtered to CC0).

## 8. Safety, privacy, accessibility, parents

- No ads, no in-app purchases, no links out from child screens.
- No personal data leaves the device. No account, no analytics SDKs, no network calls in child area. Progress stored locally.
- Works fully offline; all content bundled.
- Parent gate: hold a button 3 s, then answer an adult question ("Tap the number forty-seven").
- Optional play-time nudge (15/30/45 min): BYTE yawns and suggests a break; never locks mid-lesson.
- Follow Google Play Families policy (and Apple Kids category if iOS later).
- Accessibility: spoken descriptions for pictures, caption toggle, colour never the only signal, portrait and landscape, phones and tablets.
- Credits screen lists every CC0/open asset and font with licence.

## 9. Tech stack, structure, content format

| Area | Choice |
| --- | --- |
| Framework | .NET MAUI (current .NET LTS), Android first, iOS later |
| Pattern | MVVM with CommunityToolkit.Mvvm; CommunityToolkit.Maui |
| Animation | SkiaSharp.Extended.UI.Maui (`SKLottieView`) for Lottie; MAUI view animations for pops/wobbles |
| Audio | Plugin.Maui.Audio (separate players; duck music under voice) |
| Narration fallback | MAUI `TextToSpeech` when a voice file is missing |
| Storage | Local JSON or SQLite (sqlite-net-pcl) |
| Content | Lesson JSON + WebP images + OGG/M4A audio in `Resources/Raw` |

```
TimeWindow/
  App/
    Views/              SplashPage, PathPage, LessonPlayerPage, CompletePage, MuseumPage, ByteRoomPage, ParentPage
    ViewModels/
    Controls/           ByteView, EraSceneView, CompareSlider, StarJar
    Activities/         TapTarget, DragToTarget, OrderSequence, MatchPairs, SortGroups, SpotDifference, CountTap, ChooseOne
    Services/           LessonLoader, ProgressStore, AudioService, NarrationService, ParentGate
    Resources/Raw/content/  worlds.json, lessons/w1_l1.json …
    Resources/Raw/audio/    vo/, music/, sfx/
    Resources/Raw/anim/     byte_idle.json, byte_happy.json …
    Resources/Images/       scenes/, objects/, ui/
  Tests/                Lesson JSON validation, progress and unlock rules
```

**Lesson JSON example (Lesson 1.1, shortened)**

```json
{
  "id": "w1_l1",
  "world": 1,
  "title": { "en": "Message to Grandma" },
  "screens": [
    { "type": "intro", "modes": ["little", "explorer", "innovator"],
      "image": "scenes/w1_l1_intro.webp", "anim": "byte_wave",
      "caption": { "en": "Send it to Grandma!" },
      "voice": { "en": "vo/w1_l1_01.m4a" },
      "say": { "en": "Grandma lives far away. How can Tara send her drawing?" } },
    { "type": "scene", "era": "long_ago", "modes": ["little", "explorer", "innovator"],
      "image": "scenes/w1_l1_letter.webp", "sfx": "sfx/bicycle_bell.ogg",
      "caption": { "en": "Many days" },
      "say": { "en": "Long ago, a letter travelled by hand, cycle and train. It took many days!" } },
    { "type": "activity", "activity": "order_sequence", "modes": ["explorer", "innovator"],
      "items": ["objects/letter.webp", "objects/email.webp", "objects/ai_helper.webp"],
      "answer": [0, 1, 2],
      "say": { "en": "Put them in order: oldest first!" },
      "hint": { "en": "Which one needs a stamp?" } },
    { "type": "dig_deeper", "modes": ["innovator"],
      "fact": { "en": "The first email between computers was sent in 1971." },
      "source": "Computer History Museum" },
    { "type": "outro", "modes": ["little", "explorer", "innovator"],
      "caption": { "en": "Both make Grandma happy" },
      "say": { "en": "Fast or slow, a message made with love makes Grandma smile." } }
  ]
}
```

Every text field is a language map (`en`, later `ta`). A test validates every lesson file.

## 10. MVP scope, milestones, acceptance

**MVP = World 1 (5 lessons) end to end on Android**, all three age modes, BYTE animations, sound, stars, unlocks, Museum (1 object), parent area. Placeholder art and TTS allowed in milestones 1–2.

1. **Foundation:** MAUI project, navigation, Path screen with locked/unlocked lessons, progress storage, parent gate.
2. **Lesson player:** loads JSON; `intro`, `scene`, `compare`, `outro` with narration and captions; age-mode filtering.
3. **Activities:** 8 activity types, feedback, hints, stars, Lesson complete screen.
4. **Delight:** BYTE Lottie states, music, effects, Museum, BYTE's Room, final World 1 art and voices.
5. **Release:** accessibility, reduce-motion, credits, tests, Play Store internal testing.
6. **Then:** Worlds 2–3, write and build Worlds 4–6, then Tamil.

**Acceptance criteria**
- A 4-year-old finishes Lesson 1.1 in Little Explorer mode without reading or adult help.
- An 8-year-old finishes all World 1 lessons in Explorer mode in under 20 minutes.
- Every touch target ≥ 2 cm; ≤ 4 tappable choices per screen.
- Works in flight mode; no network calls from child screens.
- Every asset listed in Credits with a CC0, open or original licence.
- Progress survives app restart.
- Every lesson JSON passes validation.

## 11. Research references

- Duolingo streak blog: https://blog.duolingo.com/how-duolingo-streak-builds-habit
- Why Duolingo's gamification works (and when it doesn't): https://dev.to/pocket_linguist/why-duolingos-gamification-works-and-when-it-doesnt-1d4
- When Gamification Spoils Your Learning: https://arxiv.org/pdf/2203.16175
- Khan Academy Kids: https://www.khanacademy.org/kids
- Google, Designing engaging apps for kids: https://developers.google.com/building-for-kids/designing-engaging-apps
- Nielsen Norman Group, children's UX: https://www.nngroup.com/articles/children-ux-physical-development/
- Smashing Magazine, Designing for Children: https://www.smashingmagazine.com/2024/02/practical-guide-design-children/
- SkiaSharp.Extended Lottie for MAUI: https://mono.github.io/SkiaSharp.Extended/docs/lottie.html

## 12. Design style for the prototype

| Token | Value |
| --- | --- |
| Background | Cream #FFF8EC; cards white #FFFFFF |
| Primary button | Sunshine yellow #FFC83D, text #2B2118, 3 dp darker bottom edge #E0A400 |
| Secondary button | White, 3 dp border #2B2118 |
| Success | Green #4CC38A |
| Try again | Orange #FF9F43 (never red) |
| Text | Dark brown #2B2118; soft #6B5E52 |
| BYTE ring / links | Violet #7B5CFF |
| Corner radius | 24 dp cards; fully round buttons and lesson nodes |
| Shadow | 0 4 dp 0 rgba(43,33,24,0.15) |
| Spacing | 8 dp grid; 24 dp page padding |
| Fonts | Andika 22 sp body, 32 sp titles; Lexend 16 sp parent area |
| Touch size | Lesson nodes 96 dp; buttons ≥ 80 dp tall |

**Screens to prototype first**
1. **The Path:** top bar (home, stars count, BYTE's Room); curving dotted road; 96 dp round nodes in a zig-zag; current node pulses; BYTE floats beside it; world banner with era colour and attic object.
2. **Lesson player:** full-bleed scene in 24 dp rounded card; dot progress bar; caption in white pill at bottom; big round speaker button; big yellow "next" arrow bottom-right; small BYTE reacting in a corner.
3. **Compare:** two scenes stacked (phone) or side by side (tablet) with a draggable round wipe handle; era icons (scroll, computer, BYTE).
4. **Activity:** objects as large white cards with thick outline; dashed rounded drop zones that glow when an item is near.
5. **Lesson complete:** star jar fills, confetti, BYTE dances, attic object shines; "Play again" (secondary) and "Next" (primary).

**Feel:** chunky, soft, tactile, calm. Every tap gives a sound and a small bounce.
