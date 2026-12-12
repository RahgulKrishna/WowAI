# BYTE the fox: character sheet prompts

Use these in an image generator you have access to (for example ChatGPT image generation or Google Gemini).
Generate the **master image first**, then give that image back to the generator with each pose prompt,
so every picture shows the same fox.

Ask for: transparent or plain white background, PNG, at least 1024 × 1024, full body, nothing cut off.

## 1. Master look (generate this first)

> A cute, friendly cartoon fox teacher for a children's learning app, full body, standing upright on two legs, facing the viewer.
> Big warm amber eyes, small black nose, soft orange fur with a cream chest and a fluffy white-tipped tail.
> Wears round golden glasses, a soft violet (#7B5CFF) cardigan over a cream shirt, a small yellow (#FFC83D) bow tie, and brown shoes.
> Smiling kindly, looking clever and warm, like a favourite school teacher.
> Clean modern 2D illustration, smooth vector style, soft shading, bold clean outline, bright cheerful colours, for kids aged 3–12.
> Plain white background, no text, no logo, no other characters.

## 2. Poses (same fox, attach the master image each time)

| File name | Prompt (add after "Same fox character as the attached image, same outfit and style,") |
|---|---|
| fox_idle.png | standing relaxed, gentle smile, hands together in front |
| fox_talk_open.png | talking to the viewer, mouth open in a happy "ah" shape, one paw raised as if explaining |
| fox_talk_closed.png | exactly the same pose as fox_talk_open, but mouth closed in a smile (only the mouth differs) |
| fox_point.png | pointing with one paw to the right side, as if showing a picture on a board |
| fox_think.png | thinking, paw on chin, looking up, small curious smile |
| fox_happy.png | laughing with eyes closed, both paws up in celebration, jumping slightly |
| fox_oops.png | gentle "oops, try again" look, head tilted, small shrug, kind smile (not sad) |
| fox_wave.png | waving hello with one paw, big smile |
| fox_thumbs.png | giving a thumbs up, winking |
| fox_read.png | holding an open book, reading |
| fox_time.png | holding a glowing pocket watch, excited, for "time travel" moments |

## 3. Why two talking pictures

The app swaps `fox_talk_closed` and `fox_talk_open` quickly while the voice speaks, so the mouth moves.
They must be identical except the mouth, so ask for the second one by editing the first ("only change the mouth to closed").

Save all files in `prototype/img/teacher/fox/` and tell Claude; it will wire them into the app with the animations.
