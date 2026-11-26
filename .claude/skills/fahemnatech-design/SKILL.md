---
name: fahemnatech-design
description: Design and render FahemnaTech still images (carousels, LinkedIn cards, feed posts, covers) at 1080x1350 or 1080x1080 from HTML with headless Chrome, with Arabic RTL layout rules and a visual check. Use when making any static image, carousel or image card.
---

# FahemnaTech still design

Load `fahemnatech-brand` first for colours, fonts and logo rules.

## Formats

| Use | Size |
|---|---|
| Instagram / Facebook feed, carousels, LinkedIn image | **1080×1350** (4:5), the default |
| Fallback square | 1080×1080 |
| Reel / Story cover | 1080×1920; keep the key content inside the centre 1080×1350 (the profile grid crops to 4:5) |

## Build

1. Copy `marketing-content/tools/templates/still.html` to `<piece folder>/source/slides.html`.
   One `<section class="slide" data-i="N">` per slide; the template already holds the brand tokens, fonts,
   header, footer and progress track.
2. Render (one PNG per slide index):
   ```
   node marketing-content/tools/render-reel.mjs <piece>/source/slides.html <tmpDir> --only 0,1,2 --size 1080x1350
   ```
   Then copy `check-NN-*.png` to `<piece>/slide-01.png`, `slide-02.png`, … Use the scratchpad for `<tmpDir>`.
3. Make a review sheet:
   ```
   ffmpeg -nostdin -v error -y -start_number 1 -i slide-%02d.png -vf "scale=432:540,tile=4x2:padding=8:color=0x333333" -frames:v 1 preview-sheet.png
   ```
4. **Look at the sheet and at least one slide at full size** before handing over.

## Layout rules

- 88–96 px outer margin. One idea per slide. Body text ≥ 44 px, titles 88–120 px.
- One Volt element per slide (the step number, one key phrase or one dot). Everything else white or Lilac.
- Carousels: the cover states the promise and says «اسحب ←»; the last slide holds the CTA (save / comment / follow) and the brand lockup.
- A consistent template across a carousel: same header, number style and footer on every slide.
- Fill the frame: if a large empty band appears, centre the main block (`.main` flex column) or enlarge the type.

## Arabic RTL rules (these went wrong before)

- Set `direction:rtl` on Arabic blocks. Wrap English terms in `<span class="en">` (`direction:ltr; unicode-bidi:isolate`) so they don't scramble the Arabic order.
- **A full stop or dot after an Arabic word sits on its LEFT.**
- Arrows show the reading flow: use **←** in Arabic sequences («المشكلة ← الحل»). The swipe arrow is «اسحب ←».
- Keep «لـ + English word» together: `<span style="white-space:nowrap">لـ <span class="en">Insight</span></span>`.
- A single tatweel in «فهمنـا» is barely visible in IBM Plex Sans Arabic. Keep the exact spelling anyway.
- Emoji render with the system emoji font. Use few, and never inside the brand name.

## Gotchas

- Fonts load per weight on first use. The renderer waits for `document.fonts.ready` before each capture; if a line is missing in a render, check this first.
- In PowerShell, ffmpeg sometimes hangs on stdin: always pass `-nostdin`. In bash, ffmpeg isn't on PATH; use
  `"$LOCALAPPDATA"/Microsoft/WinGet/Packages/Gyan.FFmpeg*/ffmpeg-*/bin/ffmpeg.exe`.
- Instructor photos: enhanced versions are in `img/enhanced/`. Never alter faces; cleanup only (light, contrast, overlays).

## Hand-over

Save in the piece folder: `slide-NN.png` (or `card-1080x1350.png`), `preview-sheet.png`, `source/`, `card.md`
(see `fahemnatech-social-copy`), and an empty `approved.txt`.
