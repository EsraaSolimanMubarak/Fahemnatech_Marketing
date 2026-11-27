# Reel #7: «عايز تبدأ داتا… ومرعوب من البرمجة؟» (myth vs fact)

| | |
|---|---|
| **Codes** | Instagram `FT-261205-I-01` · Facebook `FT-261205-F-01` · TikTok `FT-261205-T-01` · YouTube `FT-261205-Y-01` |
| **Post** | Sat 5 Dec 2026, 20:30 Cairo, the same video on all 4 platforms |
| **Pillar / goal** | Career (myth vs fact) · reach and **comments** |
| **Build** | Animated in code, 1080×1920, 30 fps, **20.4 s**; original music + synced sound effects; no voice-over |
| **Version** | v2 (QA approved), hook **A** (chosen by the marketing manager) |
| **Status** | DRAFT, waiting for approval (`approved.txt` is empty) |

**Idea:** name the fear (a wall of code), bust the myth «لازم تبقى مبرمج», then show the truth concretely: with Excel
alone you can clean data, build a Pivot and make a dashboard. SQL and Python come later, step by step. Ends on a comment question.

## Files

| File | What |
|---|---|
| `reel.mp4` | **Post this one**: video + original music + sound effects (not in git) |
| `reel-no-music.mp4` | Sound effects only, if you prefer app music (not in git) |
| `reel-silent.mp4` | No audio, backup (not in git) |
| `cover.png` · `preview-sheet.png` | Cover (inside the 4:5 grid crop) · 8 frames for review |
| `source/reel.html` · `source/cues.json` · `source/music.mjs` | Animation · sound-effect cues · music (`node source/music.mjs`, uses `tools/score-tip.mjs`) |

## Hook options (chosen: A)

| | On-screen text | Visual |
|---|---|---|
| **A ★** | «عايز تبدأ داتا… ومرعوب من البرمجة؟» | A wall of code scrolls fast; it freezes when the volt dot lands |
| B | «أشهر كدبة عن الداتا 👇» | The myth appears, then a volt line strikes through it |
| C | «لازم برمجة عشان تبدأ داتا؟» + «آه / لأ» | A poll card; the dot lands on «لأ» |

## Scene table

The code, the sheets and the chart are our own drawings; all numbers are invented sample data.

| Time | Visual | On-screen text |
|---|---|---|
| 0.0–2.4 | **Frame 0:** a wall of generic Python / SQL code scrolling up fast behind the hook; 1.25 s: the **volt dot** drops in, the code brakes to a stop at 1.6 s, then blurs and dims | **«عايز تبدأ داتا… / ومرعوب من البرمجة؟ 😰»** |
| 2.45–4.7 | The dot glides to the start of the myth; 3.45 s: it **stretches into a line** that strikes the myth through; the words fade to grey | «الخرافة 👇» · **«لازم تبقى مبرمج»** |
| **4.8** (hit) | The code wall is gone; the truth pops in with «Excel» in Volt; the Lilac line under it enters at 5.6 | «الحقيقة ✅» · **«تقدر تبدأ بـ Excel»** · «من غير ولا سطر كود 👌» |
| 7.2–9.2 | Step 1 card: a City column with messy values (extra spaces drawn as grey «·», mixed case, «Cairo.»); 7.55–8.25: a violet scan line sweeps down and each row becomes «Cairo» / «Giza» | «بـ Excel بس تقدر:» · «1 تنضّف الداتا 🧹» |
| 9.2–11.2 | Step 2 card: 5 rows of City / Sales collapse (9.55–10.05) into a Pivot: **Cairo 3400 · Giza 2100**, header «Sum of Sales»; held to 10.95 | «2 تعمل Pivot 📊» |
| 11.2–13.2 | Step 3 card: «Total Sales» counts up to **5,500** (11.35–12.0); two bars grow (Cairo 3,400 · Giza 2,100); held to 12.95 | «3 تطلّع Dashboard 📈» |
| 13.2–15.85 | Three rising steps, edge to edge: **Excel** (filled Violet) → SQL → Python (13.35 / 13.65 / 13.95); the volt dot lands on Excel (13.8); «👆 ابدأ من هنا» under it (14.4) | «SQL وPython بييجوا بعدين… / خطوة خطوة… مش كله مرة واحدة» |
| 15.95–19.8 | f● → «فهمنـا تك» (16.25) → **«قولّنا في الكومنتات: / إيه أكتر حاجة مخوّفاك في الداتا؟ 👇»** (16.7) → «Learn live. Build for real.» (17.4) | |
| 19.8–20.4 | Loop: the end scene fades out (19.8–20.05), then the code wall fades in | |

## Music and sound

- **Music: original, composed in code** (`tools/score-tip.mjs`, the problem → fix version of the house score; no samples). 100 BPM:
  a tense A-minor bar under the code wall (0–2.4 s) → riser and snare build under the myth while it gets struck (2.4–4.65 s) →
  0.15 s of silence → **impact on the truth (4.8 s)** → a bright groove through the 3 steps and the stairs → accents on the stairs (13.2 s) and the logo (15.95 s) → fade for the loop.
- **Measured:** effect onsets within 20 ms of their cues; final loudness −14.1 LUFS, peak −1.5 dB; video frames identical across all three files.
- If you add app music, post `reel-no-music.mp4` instead (two tracks at once would clash).
- **Sound effects:** a fast "typing" tick run under the scrolling code (from 0.05 s), a thud as the dot lands (1.6 s), a whoosh as it glides,
  a long whoosh as it strikes the myth, pops for each step, a scan sweep, a tick-run for the KPI count-up, thuds as the stairs land, thud / whoosh / pop on the logo.

## Captions (Egyptian Arabic)

### Instagram (`FT-261205-I-01`) and Facebook (`FT-261205-F-01`)
```
عايز تبدأ في الداتا… بس البرمجة مخوّفاك؟ 😰
دي أشهر خرافة: «لازم تبقى مبرمج».

الحقيقة: تقدر تبدأ بـ Excel، من غير ولا سطر كود 👌
✅ تنضّف الداتا
✅ تعمل Pivot وتلخّص آلاف الصفوف
✅ تطلّع Dashboard حد يفهمه من أول نظرة

وSQL وPython؟ بييجوا بعدين، خطوة خطوة… مش كله مرة واحدة.

قولّنا في الكومنتات 👇 إيه أكتر حاجة مخوّفاك في الداتا؟
وابعتها لصاحبك اللي مأجّل البداية بسبب البرمجة 😉

#فهمنا_تك #تحليل_البيانات #داتا #اكسل #DataAnalytics
```
Max **5 hashtags** (Instagram's cap); use the same 5 on Facebook.
**Pinned first comment (from the brand):** «نبدأ إحنا: أول مرة شفنا VLOOKUP كنا فاكرينها برمجة 😂 وإنتوا؟»

### TikTok (`FT-261205-T-01`)
```
«لازم تبقى مبرمج عشان تبدأ داتا» ❌
تقدر تبدأ بـ Excel: تنضيف، Pivot، Dashboard ✅
إيه أكتر حاجة مخوّفاك؟ 👇
#داتا #اكسل #تحليل_البيانات #كارير #فهمنا_تك
```

### YouTube Shorts (`FT-261205-Y-01`)
**Title:** `لازم تبقى مبرمج عشان تبدأ داتا؟ ❌ ابدأ بـ Excel | فهمنـا تك #Shorts`
**Description:**
```
مش محتاج برمجة عشان تبدأ في تحليل البيانات: بـ Excel تنضّف الداتا، تعمل Pivot، وتطلّع Dashboard.
SQL وPython بييجوا بعدين، خطوة خطوة.
#Shorts #تحليل_البيانات #Excel
```

**Cover text:** «عايز تبدأ داتا… ومرعوب من البرمجة؟ 😰» over the struck-through myth «لازم تبقى مبرمج».
**Cover alt text:**
```
خلفية سودا فيها كود باهت، ومكتوب كبير: عايز تبدأ داتا… ومرعوب من البرمجة؟ وتحتها جملة «لازم تبقى مبرمج» عليها خط أخضر فسفوري.
```

## CTA and link

**Comment** (the question on screen and in the caption) + a share line in the caption. **No site link** (the site still shows test data).
Later: `https://fahemnatech.com/ar?utm_source=instagram&utm_medium=social&utm_content=FT-261205-I-01`.

## Checks

| Check | Result |
|---|---|
| Concept | Clear with the sound off: code = fear → the myth struck through → three concrete things you can do in Excel |
| Claims | General career advice: you can start analysing data in Excel without code. Nothing about our curriculum, prices, dates or jobs; no "guaranteed" |
| Facts | Cleaning, PivotTables and dashboards are all native Excel features (TRIM/PROPER or Power Query, PivotTable, charts). The Pivot sums are correct (Cairo 1200 + 900 + 1300 = 3400; Giza 800 + 1300 = 2100; total 5500) |
| Code wall | Generic, illustrative Python / SQL written by us, blurred out; not copied from anywhere |
| Arabic | Proofread; RTL with English terms isolated; «فهمنـا تك» exact |
| Colours / logo | One Volt element per frame on the dark background (the dot / strike line, «Excel», the step badge, the logo dot); never on the white cards. **Placeholder logo** (f + dot) |
| Safe zones | Captions start at y 190 (code is shaded solid to y 470 behind the hook); content 520–1510; the stairs span x 40–940 (clear of the ~960 px button line); end scene ends ~1310 (< 1540) |
| Tatweel | One tatweel in «فهمنـا تك» renders very short at 140 px; kept as the owner's confirmed spelling (same as Reels #1 and #4) |
| Copyright | Our own drawings; original music and effects; OFL fonts; the code font is the system Courier New (rendered into the video, not redistributed) |
| Not checked | How it looks and sounds inside each app. I can't listen, so audio is checked by measurement |

## QA

Reviewed by the same QA agent as Reel #4 on 2026-11-27.

- **Round 1:** changes needed (hook 8, story 8, copy 8, visuals 7, marketing 8). Applied: code fully shaded behind the hook; «من غير ولا سطر كود» moved under «Excel» (reading order); 2.0 s per Excel step with longer result holds; visible messy data (grey «·» spaces, «Cairo.»); stairs edge to edge and clear of the button zone; bigger «👆 ابدأ من هنا» under the Excel step; stairs at 13.2 and a shorter end card (logo 15.95); pinned comment wording; «Sum of Sales» Pivot header.
- **Round 2:** **APPROVED, no comments** (hook, story, copy, visuals and marketing all 9/10).
- After approval, in the final render: the dot's resting point before the strike was moved 40 px to the right so it no longer touches the «ل» of «لازم» (frames 2.4–4.8 s re-rendered).

**Pre-publish checklist (not creative):** marketing manager's sign-off (write it in `approved.txt`) · listen once on a phone at low volume.

