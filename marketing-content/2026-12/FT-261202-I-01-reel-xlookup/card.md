# Reel #4: «زوّدت عمود… والأرقام باظت؟» (VLOOKUP → XLOOKUP)

| | |
|---|---|
| **Codes** | Instagram `FT-261202-I-01` · Facebook `FT-261202-F-01` · TikTok `FT-261202-T-01` · YouTube `FT-261202-Y-01` |
| **Post** | Wed 2 Dec 2026, 20:30 Cairo, the same video on all 4 platforms |
| **Pillar / goal** | Learn live (one Excel tip) · reach and **saves** |
| **Build** | Animated in code, 1080×1920, 30 fps, **20.8 s**; original music + synced sound effects; no voice-over |
| **Version** | v3 (QA approved), hook **B** (chosen by the marketing manager) |
| **Status** | DRAFT, waiting for approval (`approved.txt` is empty) |

**Idea:** a real bug people hit. A VLOOKUP works, someone inserts a column, and the results silently turn into wrong
numbers (no error at all). Why: VLOOKUP counts columns with a fixed number. Fix: XLOOKUP points at the result column
itself, so inserting another column breaks nothing. Bonus: it searches in both directions and has an "if not found" value.

## Files

| File | What |
|---|---|
| `reel.mp4` | **Post this one**: video + original music + sound effects (not in git) |
| `reel-no-music.mp4` | Sound effects only, if you prefer app music (not in git) |
| `reel-silent.mp4` | No audio, backup (not in git) |
| `cover.png` · `preview-sheet.png` | Cover (inside the 4:5 grid crop) · 8 frames for review |
| `source/reel.html` · `source/cues.json` · `source/music.mjs` | Animation · sound-effect cues · music (`node source/music.mjs`, uses `tools/score-tip.mjs`) |

## Hook options (chosen: B)

| | On-screen text | Visual |
|---|---|---|
| A | «لسه بتستخدم VLOOKUP؟» | `=VLOOKUP(...)` typed; a ✕ slams over it |
| **B ★** | «زوّدت عمود… والأرقام باظت؟» | A working VLOOKUP; a new column slides in; the results flip to wrong values |
| C | «فورمولا واحدة بدل 3» | VLOOKUP, HLOOKUP and INDEX/MATCH merge into one XLOOKUP card |

## Scene table

The sheet is our own Excel-like drawing; all data is invented sample data (products and prices).

| Time | Visual | On-screen text |
|---|---|---|
| 0.0–2.4 | **Frame 0:** the sheet with `=VLOOKUP(A9, A2:C6, 3, FALSE)` in B9; Headset 450 · Speaker 1200 · Mouse 250. 0.1 s: chip «+ عمود جديد»; 0.35 s: a **Stock** column opens between Category and Price (the range becomes A2:D6, the 3 stays); 0.9 s: the results flip to **12 · 5 · 40** in red and shake | **«زوّدت عمود… والأرقام باظت؟ 😳»** |
| 2.2–4.2 | The wrong values stay (c2 rises while c1 fades, so there is no empty frame) | «الأرقام بقت غلط… / ومن غير ولا Error واحد!» |
| 4.2–7.2 | The «3» in the formula is highlighted; markers **1 · 2** (Lilac) and **3** (Volt) pop above columns A, B, C at 4.6 / 5.1 / 5.6; on «3» the Stock header turns red and the Stock cells **40 · 12 · 5** get red outlines while the wrong results pulse, so you see where the wrong numbers came from | «السبب: VLOOKUP بتعدّ الأعمدة / برقم ثابت… والعمود رقم 3 بقى Stock» |
| **7.2** (hit) | The formula is selected and `=XLOOKUP(A9, A2:A6, D2:D6)` is typed | «الحل: XLOOKUP ✨ / بتختار عمود النتيجة نفسه… مش رقمه» |
| 8.0–10.1 | Results come back **450 ✓ · 1200 ✓ · 250 ✓**; a violet outline sits on the Price column (the formula's `D2:D6` is violet too); the version note fades in | (same) |
| 10.2–12.0 | Chip «+ عمود كمان»: a **Code** column opens before Price; the formula updates to `E2:E6`, the outline follows, the ✓ marks pulse | «زوّد عمود تاني… / ولا حاجة اتغيرت ✓» |
| 12.0–16.4 | The sheet drops away; bonus. A cell (Violet border) shows red `#N/A` and flips to «مش موجود ✓» at 14.6 | «وكمان XLOOKUP:» · «⇄ بتجيب النتيجة من أي عمود / حتى لو على شمال عمود البحث» · «مش لاقية القيمة؟ / تكتب «مش موجود» بدل ~~#N/A~~» |
| 7.8–11.9 | Lilac note under the sheet (38 px), only while the sheet is on screen | «XLOOKUP موجودة في Excel 2021 وMicrosoft 365 / في النسخ الأقدم استخدم INDEX + MATCH» |
| 16.6–20.2 | f● → «فهمنـا تك» → **«احفظ الريل ده 📌 هتحتاجه»** (17.2) → «قولّنا: VLOOKUP ولا XLOOKUP؟ 👇» (17.9) → «Learn live. Build for real.» (18.5) | |
| 20.2–20.8 | Loop: the end scene fades out (20.2–20.45), then frame 0 fades in (20.45–20.8) | |

## Music and sound

- **Music: original, composed in code** (`tools/score-tip.mjs`, a problem → fix version of the house score; no samples). 100 BPM:
  tense A-minor intro with a "heartbeat" kick while things break (0–4.8 s) → riser and snare build under the "why" (4.8–7.05 s) →
  0.15 s of silence → **impact on the fix (7.2 s)** → bright C-major groove to the end → an accent on the bonus (12.0 s) → fade for the loop. 8⅔ bars = 20.8 s.
- **Measured:** effect onsets within 15 ms of their cues; final loudness −13.8 LUFS, peak −1.5 dB; video frames identical across all three files.
- If you add app music, post `reel-no-music.mp4` instead (two tracks at once would clash).
- **Sound effects:** pop on the insert chip, whoosh as the column opens, a low thud when the numbers go wrong, rising ticks on 1-2-3 with a boop on «3»,
  keyboard ticks while XLOOKUP is typed, a pop per ✓, a chime when the second column changes nothing, pops on the bonus lines, thud / whoosh / pops on the logo.

## Captions (Egyptian Arabic)

### Instagram (`FT-261202-I-01`) and Facebook (`FT-261202-F-01`)
```
زوّدت عمود في الشيت… والأرقام كلها اتغيرت؟ 😳
ومن غير ولا Error… يعني ممكن تبعت ريبورت غلط وإنت مش واخد بالك.

السبب: VLOOKUP بتعدّ الأعمدة برقم ثابت.
زوّدت عمود؟ الرقم 3 بقى بيجيب عمود تاني خالص.

الحل: XLOOKUP 👇
=XLOOKUP(A9, A2:A6, D2:D6)
يعني: دوّر على A9 في عمود المنتجات… وهات من عمود السعر نفسه.
بتختار عمود النتيجة نفسه، فمهما تزوّد أعمدة… النتيجة ثابتة ✓
وكمان بتجيب النتيجة من أي عمود (حتى لو على شمال عمود البحث)، ولو مش لاقية القيمة تكتب اللي إنت عايزه بدل #N/A.

📌 موجودة في Excel 2021 وMicrosoft 365. في النسخ الأقدم استخدم INDEX + MATCH.

احفظ الريل ده 📌 هتحتاجه
وقولّنا: إنت لسه على VLOOKUP ولا خلاص قلبت على XLOOKUP؟ 👇

#فهمنا_تك #اكسل #Excel #XLOOKUP #تحليل_البيانات
```
Max **5 hashtags** (Instagram's cap); use the same 5 on Facebook.
**Pinned first comment (from the brand):** «تريك صغير: لو مش متأكد نسختك فيها XLOOKUP، اكتب ‎=XLO في أي خلية وشوف هيقترحها ولا لأ 👀»

### TikTok (`FT-261202-T-01`)
```
زوّدت عمود… والأرقام باظت من غير ولا Error 😳
السبب VLOOKUP… والحل XLOOKUP ✓ احفظه 📌
إنت على أنهي واحدة؟ 👇
#اكسل #Excel #XLOOKUP #داتا #فهمنا_تك
```

### YouTube Shorts (`FT-261202-Y-01`)
**Title:** `زوّدت عمود والأرقام باظت؟ 😳 الحل XLOOKUP | فهمنـا تك #Shorts`
**Description:**
```
VLOOKUP بتعدّ الأعمدة برقم ثابت، فلو زوّدت عمود ممكن تجيبلك أرقام غلط من غير ولا Error.
XLOOKUP بتختار عمود النتيجة نفسه (Excel 2021 وMicrosoft 365؛ في الأقدم: INDEX + MATCH).
#Shorts #Excel #XLOOKUP
```

**Cover text:** «زوّدت عمود… والأرقام باظت؟ 😳» over the sheet with the red wrong values.
**Cover alt text:**
```
شيت Excel فيه جدول منتجات وأسعار، والنتايج في آخره بقت أرقام غلط باللون الأحمر، ومكتوب فوقه: زوّدت عمود… والأرقام باظت؟
```

## CTA and link

**Save** («احفظ الريل ده 📌» on screen and in the caption) + the comment question. **No site link** (the site still shows test data).
Later: `https://fahemnatech.com/ar?utm_source=instagram&utm_medium=social&utm_content=FT-261202-I-01`.

## Checks

| Check | Result |
|---|---|
| Concept | Clear with the sound off: working numbers → a column is inserted → wrong numbers. One idea, one fix |
| Excel facts | Inserting a column inside `A2:C6` expands the range to `A2:D6` while `col_index_num` stays 3, so VLOOKUP returns the new column, with no error (exactly what is shown). XLOOKUP's return array is a reference, so it shifts with inserted columns (`D2:D6` → `E2:E6`). XLOOKUP can return columns to the left of the lookup column and has an `if_not_found` argument. Availability: Excel 2021, Microsoft 365 and Excel for the web, not 2016/2019 (on screen and in the captions) |
| Sample data | Invented products and prices; the lookups are consistent (Headset 450 / Stock 12, Speaker 1200 / 5, Mouse 250 / 40) |
| Arabic grammar | VLOOKUP and XLOOKUP are treated as feminine («دالة»): «بتعدّ», «بتختار», «موجودة», «لاقية» |
| Claims | No course details, prices, dates or job promises; a general Excel tip |
| Arabic | Proofread; RTL with English terms isolated; «فهمنـا تك» exact |
| Colours / logo | One Volt element per frame, only on the dark background (marker «3», the logo dot), never on the white sheet; markers 1–2 are Lilac; the sheet uses Violet for selection, outline and ✓. Red is used only for the wrong values. **Placeholder logo** (f + dot) |
| Safe zones | Captions start at y 190; chips/markers at 410–474; the sheet 500–1370 and at most x 126–954 wide (clear of the ~960 px button line); the note ends ~1510 (< 1540); the end scene ends ~1320 |
| Copyright | Our own drawing of a spreadsheet (no Microsoft UI screenshot or logo); original music and effects; OFL fonts |
| Emoji | 📌 instead of 🔖 (Windows' emoji font draws 🔖 like a price tag) |
| Tatweel | One tatweel in «فهمنـا تك» renders very short in IBM Plex Sans Arabic at 140 px, so it reads almost like «فهمنا تك» (two tatweels would show clearly). Kept as the owner's confirmed spelling; same as Reel #1 |
| Not checked | How it looks and sounds inside each app. I can't listen, so audio is checked by measurement |

## QA

Reviewed by a QA agent (content writer, motion, Reels and marketing reviewer for the Egyptian ed-tech market) on 2026-11-27.

- **Round 1:** changes needed (hook 8, story 7, copy 7, visuals 7, marketing 7). Applied: break by 0.9 s; longer "why" with the Stock cells outlined at «3»; markers 1–2 Lilac (one Volt per frame); «بتعدّ» (feminine); clearer bonus line + the #N/A → «مش موجود» cell; shorter end card (20.8 s total); 📌 for 🔖; narrower columns (right edge 954 px); 38 px note shown only with the sheet; caption formula line, «خلاص قلبت على», YouTube title. **Declined:** doubling the tatweel (owner's confirmed spelling); the reviewer accepted.
- **Round 2:** approved with polish (all 9). Applied: «تجيبلك» in the YouTube description, c2 overlaps c1 so 2.2–2.4 s is never empty, the loop fades out then in (no blend), ⇄ in Lilac instead of the blue ↔️ emoji.
- Polish confirmed in the final render (preview sheet).

**Pre-publish checklist (not creative):** marketing manager's sign-off (write it in `approved.txt`) · listen once on a phone at low volume.

