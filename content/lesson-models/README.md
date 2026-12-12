# Lesson models (v1, 2026-12-12)

Kept as the next step: the games, quizzes, age modes and facts here get attached to the stage-by-stage stories in `../stories/`.

This folder holds the lesson content for all six books. It builds on `brief/LESSONS.md`: Books 1–3 keep the brief's lessons and improve them, and Books 4–6 are new, written in the same format.
These files are the source for the lesson JSON (`Resources/Raw/content/lessons/*.json`) later.

| File | Book |
| --- | --- |
| [book-1.md](book-1.md) | Everyday Things |
| [book-2.md](book-2.md) | Machines Grow Up |
| [book-3.md](book-3.md) | Helpers at Work |
| [book-4.md](book-4.md) | How AI Learns |
| [book-5.md](book-5.md) | Being AI-Smart |
| [book-6.md](book-6.md) | Build the Future |
| [facts.md](facts.md) | Every fact and its check status |

## 1. What we found in the old content

| # | Problem in `brief/LESSONS.md` | Fix in this version |
| --- | --- | --- |
| 1 | Books 4–6 had titles only, no lessons | All 15 lessons written |
| 2 | Only 1 of the 12 written lessons had a "Dig deeper" fact; none had a source | Every lesson has 1–2 checked facts, each with its source |
| 3 | No Innovator quiz anywhere, though the brief requires 3 questions | Every lesson has a 3-question quiz |
| 4 | No Little Explorer version, though the brief requires 4 screens with no reading | Every lesson says which 4 screens Little mode keeps |
| 5 | Many games and screen actions were not one of the 8 activity types (race, trace a path, paint, plug a cable, jump stones, tap a rhythm) | Every game uses one of the 8 types, so the engine stays small |
| 6 | Pictures were described as drawings of Tara; the app now uses real photos | Every step names a public-domain photo to use, or says it is still to find |
| 7 | The review lessons (1.5, 2.5, 3.5) had no content | Each review is written as 4 mini games |
| 8 | Some lines had no "AI can be wrong" or "people decide" moment | Every AI step shows a person choosing or checking |

## 2. The rules every lesson follows

**One job, three times.** Same everyday job, shown long ago → with computers → with AI, then a game and a takeaway.

**The message (in every lesson):** people long ago were clever, every invention grows from an older one, AI is a helper that can be wrong, and people decide.

**True and checked.** Every date, number and name comes from a museum, archive or space agency (listed under "Dig deeper"). Numbers say "about" when sources differ. `facts.md` lists every fact; 3 are checked with links so far, the rest still need a link before release.

**Kind and safe.** No scary pictures, no robots taking over, no shaming a wrong answer. A wrong answer gets "Let's try again!", never a red cross.

**Short.**

| Mode | Age | Caption on screen | Sunny's line |
| --- | --- | --- | --- |
| Little | 3–5 | none (everything spoken) | 1 short sentence |
| Explorer | 6–9 | 6 words or fewer | 1–2 sentences |
| Innovator | 10–13 | a full sentence | 2–3 sentences, plus "Dig deeper" and the quiz |

The tables show the Explorer version. Innovator adds the "Dig deeper" card and the quiz. Little keeps 4 steps (listed under each lesson) and uses the simplest form of the game.

**Sunny's face.** Each line starts with a reaction tag that tells the app which face to show: `[happy]`, `[laugh]`, `[wow]`, `[think]`, `[wink]`, `[love]`, `[sleepy]`, `[oops]`, `[sad]`, `[excited]`.

**Games use only the 8 activity types** from REQUIREMENTS §5: `tap_target`, `drag_to_target`, `order_sequence`, `match_pairs`, `sort_groups`, `spot_difference`, `count_tap`, `choose_one`. At most 4 choices on a screen.

**Pictures.** Real photos that are public domain or CC0 (Wikimedia Commons, Library of Congress, NASA, ISRO, Smithsonian CC0). "Have" means the photo is already in `prototype/img/`. "Find" means a public-domain photo exists and is still to download (needs your OK). No company logos, no real children's faces.

## 3. Feedback lines (shared by all lessons)

| Moment | Sunny says |
| --- | --- |
| Right first time | `[laugh]` "Yes! Great thinking!" · "You got it!" · "Super!" |
| Right after a try | `[happy]` "You kept trying. That's how inventors work!" |
| Wrong, first time | `[sad]` "Not quite. Let's try again!" then the lesson's hint |
| Wrong, second time | `[wink]` "Look, this one glows!" (the right answer glows) |
| Lesson done | `[excited]` "You did it! Lesson complete!" |
| Long time, no taps | `[sleepy]` "Shall we take a little break?" |
