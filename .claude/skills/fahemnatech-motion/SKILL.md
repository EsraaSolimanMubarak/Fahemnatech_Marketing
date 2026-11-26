---
name: fahemnatech-motion
description: Plan, animate, render and sound-design FahemnaTech Reels, TikToks and Shorts (1080x1920, 30 fps) with HTML animation, headless Chrome frames, ffmpeg encoding and synthesised sound effects synced to cues. Use when making or editing any vertical video, animated Reel, cover frame or sound-effects track.
---

# FahemnaTech motion (Reels / TikTok / Shorts)

Load `fahemnatech-brand` first. Hooks and captions follow `fahemnatech-social-copy`.

## Spec

- 1080×1920, 30 fps, H.264 yuv420p, AAC audio, `+faststart`. 15–30 s, one idea.
- **Safe zones:** nothing important in the top **150 px** or the bottom **380 px**; keep the right ~120 px of the lower half clear (platform buttons).
- The **first frame already shows the hook** (no fade-in from black). End with a CTA and loop back to the first frame when you can.
- **Music:** only **original music composed in code** (no commercial tracks). Use it when asked; otherwise leave music to the app.
  Always also export `reel-no-music.mp4` (effects only) so the team can use app music instead. Sound effects: subtle, synthesised, synced.

## Concept rules (learned the hard way)

- The idea must be clear **with the sound off within 3 seconds**. Abstract symbolism (e.g. "the dot means…") is not
  enough on its own: show a concrete, relatable situation first, then the brand meaning.
- One message per Reel. If the explanation needs more than 2 on-screen lines, the idea is too complex.
- Always pitch **3 hook options** (or 4–5 directions for a brand-defining piece), recommend one, and get a pick before building.

## Build pipeline

1. **Animate.** Copy `marketing-content/tools/templates/reel.html` to `<piece>/source/reel.html`. The page must expose:
   - `window.__ready` (a promise: fonts loaded, anchors measured),
   - `window.render(t)`: a **pure function of time** (no CSS animations, no timers), so every frame is reproducible,
   - `window.DUR` (seconds), and optionally `window.cover()` for the cover frame.
   Use the helpers in the template (`prog`, `eo`, `eio`, `back`, `win`) and measure positions with anchor spans
   (`getBoundingClientRect`) instead of hard-coding glyph positions.
   Add `?guides=1` to the URL to see the safe zones while designing.
2. **Proof frames first** (fast):
   ```
   node marketing-content/tools/render-reel.mjs <piece>/source/reel.html <tmp>/check --only 0,1,2.5,5,8,12,16 --cover <tmp>/check/cover.png
   ```
   Tile them (`tile=4x2`, see `fahemnatech-design`) and **look**: Arabic connected and right to left, dots on the
   left of Arabic words, nothing in the safe zones, nothing cropped.
3. **Full render** (run in the background; ~2–3 min for 550 frames). **Write frames to `marketing-content/.frames/<piece>/`**
   (drive D, git-ignored): drive C has run out of space before (ENOSPC). ~1–2 MB per frame; delete a piece's frames once its MP4 is checked.
   ```
   node marketing-content/tools/render-reel.mjs <piece>/source/reel.html marketing-content/.frames/<piece> --cover <piece>/cover.png
   ```
4. **Encode** (give the silent audio a fixed length, or `-shortest` hangs):
   ```
   ffmpeg -nostdin -v error -y -framerate 30 -i <tmp>/frames/f%05d.png -f lavfi -t <DUR> -i anullsrc=r=48000:cl=stereo \
     -map 0:v -map 1:a -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -c:a aac -b:a 128k -t <DUR> -movflags +faststart <piece>/reel-silent.mp4
   ```
5. **Sound effects** (no re-render). Write `<piece>/source/cues.json` from the animation keyframes, then:
   ```
   node marketing-content/tools/sfx.mjs --video <piece>/reel-silent.mp4 --cues <piece>/source/cues.json --out <piece>/reel.mp4 --gain -6
   ```
   Sounds: `pop`, `thud`, `tick` (`f` = pitch Hz), `boop`, `notify` (phone message alert), `chime` (`a`,`b` = Hz), `whoosh` (`d` = seconds).
   Give the hook an audio cue in the first second (e.g. `notify` at 0.05 s) so the opening isn't silent.
   **With music:** write `source/music.mjs` (see the chat-reel pieces), run it to get `source/music.wav`, then add
   `--gain 0 --music source/music.wav --music-gain -3`. The music ducks under each effect and the mix is normalised to
   **−14 LUFS / −1.5 dB TP**; you also get `reel-no-music.mp4`. Check with `ffmpeg -i reel.mp4 -af ebur128 -f null -`.
   The tool prints the measured onsets and levels. Check that every onset is within ~30 ms of its cue (whooshes start
   slightly later because they fade in), peaks are ≤ −10 dBFS, and the video MD5 is unchanged.
6. **Preview sheet** from the final MP4 (`select` 8 frames + `tile=4x2`), then `card.md`.

## Chat-story Reels (reusable)

`marketing-content/tools/templates/chat-reel/` (engine + styles) renders a realistic 1-on-1 chat: bottom-anchored messages,
typing dots with «بيكتب…» in the header, a status chip on top, a shared-link **reveal card** on the beat, the logo end scene
and a loop. A piece defines `window.REEL` (timeline, typing windows, chip behaviour, cover time) and only its messages and
visuals; see `2026-11/FT-261129-I-02…` and `…-I-03…`. `tools/score-chat-reveal.mjs` is the matching score (100 BPM,
reveal on bar 5 = 12.0 s; options: transpose, melody, swing, bright). Lock message times to the beat grid (0.6 s).

## Real assets (reports, PDFs, screenshots)

- Render a PDF page to PNG without local tools: `node marketing-content/tools/pdf2png.mjs <file.pdf> <page> <out.png> [--width 2988]`
  (pdf.js in headless Chrome). Trim white margins, never edit the content, and save it in `<piece>/source/assets/`.
- Show it honestly: label examples (e.g. «مثال: داشبورد Power BI · شركة وهمية»), check that its labels are correct before
  zooming in, and ask who owns it (student work needs their OK and a credit line).
- To fix part of a full render, re-render just that span: `render-reel.mjs … .frames/<piece> --range 15.5,17.2`, then re-encode.

## Motion style

- Easing: ease-out for entrances, ease-in-out for moves, a little overshoot (`back`) for pops. Nothing linear.
- 0.3–0.45 s entrances; keep each text on screen long enough to read twice (~1 s per 3–4 words).
- One Volt element moving with purpose; a slow-drifting violet glow behind; kinetic type for Arabic (rise + fade, scale on key words).
- Charts are drawn by us (SVG) with neutral sample data; never fake real-looking business results.

## Gotchas

- Emoji newer than Windows' font (e.g. 🥲, 🫠) render as empty boxes: check proof frames and swap them for older emoji.
- Leftover headless Chrome processes can block new runs. Stop only processes whose command line contains `reel-chrome-` or `--headless`.
- `adelay` drops leading silence unless the mix has a silent bed starting at 0 (`tools/sfx.mjs` already does this).
- Files: `reel.mp4`, `reel-silent.mp4`, `*.wav` and the frames are git-ignored. Commit `source/`, `cover.png`, `preview-sheet.png`, `card.md`.
- Never generate or fake real people, students or testimonials. Footage of real people = a filming kit (script + shot list) for the team.
