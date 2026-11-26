# Reel #1: «ريبورت المدير» (1-on-1 chat teaser)

| | |
|---|---|
| **Codes** | Instagram `FT-261129-I-01` · Facebook `FT-261129-F-01` · TikTok `FT-261129-T-01` · YouTube `FT-261129-Y-01` |
| **Post** | Sun 29 Nov 2026, 20:30 Cairo, the same video on all 4 platforms |
| **Pillar / goal** | Behind the scenes (brand teaser) · awareness, follows, comments |
| **Build** | Animated in code, 1080×1920, 30 fps, **26.4 s**; **original music** + synced sound effects; no voice-over |
| **Version** | v4, idea 1 «ريبورت المدير» (chosen by the marketing manager) + a before → after scene with a real report page. v1–v3 are in git history |
| **Status** | DRAFT, waiting for approval (`approved.txt` is empty) |

**Story:** مي (you) and her colleague أحمد. The manager wants the sales report in an hour; the file is
`Final_Final_v7.xlsx`, made by someone who left two years ago. **No solution is given.** أحمد: «لو عايزين
الحل، لازم نلاقي حد يفهمنا» → shares the **فهمنـا تك** card → **before → after**: the messy sheet gets swept clean and
turns into a real dashboard page (Executive Overview from `Report Dashboard.pdf`) → logo → «استنونا… 👀 Stay tuned.»

## Files

| File | What |
|---|---|
| `reel.mp4` | **Post this one**: video + original music + sound effects, loudness −13.7 LUFS (not in git) |
| `reel-no-music.mp4` | The same video with sound effects only, if you prefer to add music in the app (not in git) |
| `reel-silent.mp4` | No audio, as a backup (not in git) |
| `cover.png` · `preview-sheet.png` | Cover (inside the 4:5 grid crop) · 8 frames for review |
| `source/reel.html` · `source/cues.json` · `source/music.mjs` | Animation · sound-effect cues · music arrangement (`node source/music.mjs`) |
| `source/assets/dashboard-overview.png` | Page 2 of `Report Dashboard.pdf`, rendered at 2830×1620 with `tools/pdf2png.mjs` (white margin trimmed; nothing else changed) |

## Chat script (exact)

| Time | Who | On screen |
|---|---|---|
| before | — | امبارح: أحمد «الاجتماع بكرة 9 الصبح ☕» · «والريبورت الشهري عليكي المرة دي 😅» · مي «ماشي… سهلة إن شاء الله 😌» · أحمد «هنشوف 😏» |
| 0.0 | مي | أحمد… المدير عايز ريبورت المبيعات كمان ساعة 😰 *(hook caption on top: «المدير: عايز الريبورت كمان ساعة 🙂»)* |
| 1.2 | أحمد | الفايل اللي اسمه… 📄 Final_Final_v7.xlsx 💀 |
| 2.4 | مي | هو 😩 فاتحاه من الصبح ومش فاهمة منه حاجة *(countdown chip starts: «⏳ فاضل 60:00», speeding up)* |
| 3.6 | مي | *[screenshot: a messy sheet full of #REF!, #N/A, ???, and tabs "Final · Final2 · Copy of Final · DON'T TOUCH · +37"]* |
| 4.5–6.0 | أحمد | *(typing… stops… typing again)* |
| 6.0 | أحمد | مين اللي عامل الشيت ده أصلًا؟! 😳 |
| 7.2 | مي | واحد ساب الشركة من سنتين 😂 |
| 9.0 | أحمد | بصي… لو عايزين الحل، لازم نلاقي حد **يفهمنا** |
| 10.2 | مي | يفهمنا؟ 🤔 |
| 10.6–12.0 | أحمد | *(typing… the music builds, then a split-second of silence)* |
| **12.0** | أحمد | **[shared card: f● فهمنـا تك · «بنشرحهالك… لحد ما تقول: فهمت. خلاص.» · أكاديمية داتا · لايف]** *(on the beat: impact, flash, chip «👀 لقينا حد يفهمنا»)* |
| 13.0 | أحمد | اسمهم كده حرفيًا 😂 |
| 13.8 | مي | ده متفصّل علينا 😂👌 |
| 14.7–15.6 | — | **Before:** the phone drops away; the messy sheet flies in full size; chip «قبل 😵» |
| 15.6–16.6 | — | **Clean-up:** a violet scan line sweeps down; each row straightens and its errors turn into clean numbers (Month · Net Sales · Ad Spend · ROAS · Orders); 40 tabs collapse into «Sales Report ✓» |
| **16.8** | — | **After** (second musical hit): the sheet turns into a screen showing the **real report page** (Executive Overview), tilting from 3D to flat; chip «بعد ✨ ريبورت جاهز»; note «مثال: داشبورد Power BI · شركة وهمية» |
| 17.8–20.2 | — | Slow push-in on "Net Sales & Ad Spend by month"; the rest of the page dims and a violet frame highlights the chart; caption «المبيعات والإعلانات شهر بشهر… في صفحة واحدة 📊» |
| 20.2–21.4 | — | Zoom back out; the screen fades and blurs away |
| 21.6–25.8 | — | f● → «فهمنـا تك» → «بنشرحهالك… لحد ما تقول: فهمت. خلاص.» → **«استنونا… 👀»** → "Stay tuned." |
| 25.8–26.4 | — | Cross-fade back to the first frame (loop) |

## Music and sound

- **Music: original, composed in code** (`tools/score-chat-reveal.mjs`, no samples, so we own it). 100 BPM, locked to the
  picture: a tense A-minor intro with a "heartbeat" kick (0–9.6 s) → a riser and snare build (9.6–11.85 s) → 0.15 s of
  silence → **impact on the reveal (12.0 s)** → a bright, friendly C-major groove → a sweep riser while the sheet is cleaned
  (15.6–16.65 s) → **second hit as the dashboard appears (16.8 s)** → the groove carries the dashboard and the logo → it fades so the
  loop restarts quietly. 11 bars = 26.4 s.
- **Sound effects:** notification at 0.05 s, a pop for each incoming message, a soft tick for each sent one, whoosh / thud / pops on
  the logo sequence. The music dips slightly under each effect.
- **Measured:** effect onsets within 25 ms of their cues; final loudness −13.7 LUFS (social-media standard); video frames identical across all three files.
- If you add app music, post `reel-no-music.mp4` instead (two tracks at once would clash).

## Captions (Egyptian Arabic)

### Instagram (`FT-261129-I-01`) and Facebook (`FT-261129-F-01`)
```
المدير: «عايز الريبورت كمان ساعة» 🙂
وإنت فاتح Final_Final_v7.xlsx ومش فاهم منه حرف 💀

حصلت معاك قبل كده؟ 😅
لما الشيت يبقى لغز… لازم تلاقي حد يفهمك.
ولما تفهم، الفوضى دي بتبقى داشبورد واضح في صفحة واحدة 📊

إحنا فهمنـا تك 👋
بنشرحهالك… لحد ما تقول: فهمت. خلاص.

حاجة جاية قريب… استنونا 👀
وقولّنا في الكومنتات: إيه أغرب اسم فايل شفته في شغلك؟ 👇

#فهمنا_تك #تحليل_البيانات #داتا #اكسل #مصر #الشغل #DataAnalytics #Excel #Reports #LearnLive #FahemnaTech
```

### TikTok (`FT-261129-T-01`)
```
المدير: «الريبورت كمان ساعة» 🙂 والفايل اسمه Final_Final_v7 💀
لازم نلاقي حد يفهمنا… ومن الفوضى لداشبورد واضح 📊
فهمنـا تك 👀 استنونا · إيه أغرب اسم فايل شفته؟ 👇
#فهمنا_تك #داتا #اكسل #تحليل_البيانات #الشغل #تعلم_على_التيك_توك
```

### YouTube Shorts (`FT-261129-Y-01`)
**Title:** `«الريبورت كمان ساعة» والفايل اسمه Final_Final_v7 💀 | فهمنـا تك #Shorts`
**Description:**
```
لما الشيت يبقى لغز… لازم تلاقي حد يفهمك 😅 ومن الفوضى لداشبورد واضح في صفحة واحدة 📊
فهمنـا تك: بنشرحهالك لحد ما تقول فهمت. خلاص. اشترك… حاجة جاية قريب 👀
#Shorts #تحليل_البيانات #فهمنا_تك
```

**Cover text:** الريبورت كمان ساعة 😰 / والشيت محدش فاهمه 💀 / f● فهمنـا تك
**Cover alt text:**
```
شات بين اتنين زمايل، ومكتوب عليه كبير «الريبورت كمان ساعة» و«والشيت محدش فاهمه»، وتحت لوجو فهمنـا تك.
```

## CTA and link

Comment question + follow. The teaser ("Stay tuned") sets up the next posts. **No site link** (the site still shows test data).
Later: `https://fahemnatech.com/ar?utm_source=instagram&utm_medium=social&utm_content=FT-261129-I-01`.

## Checks

| Check | Result |
|---|---|
| Concept | Clear with the sound off: a real office panic → «لازم نلاقي حد يفهمنا» → the brand. No solution shown, as requested |
| Facts | No prices, dates, course details or instructor names. Sheet errors are generic, the numbers are nonsense on purpose |
| People | مي and أحمد are **fictional**; no faces, no real company |
| UI | Our own chat design in brand colours (not WhatsApp's). The green "X" file icon only depicts an .xlsx file |
| Arabic | Proofread; right to left with connected letters; «فهمنـا تك» exact; «يفهمنا» written without a shadda to mirror the name |
| Colours / logo | Volt only on dark or violet. **Placeholder logo** (f + dot) |
| Safe zones | Top chip at y≈168 (> 150); the phone ends at 1500 and the end scene at ~1360 (< 1540) |
| Report page | Page 2 (Executive Overview) of `Report Dashboard.pdf`, shown **unaltered** (margin trimmed only). The report itself labels Saffa Home a **fictional company**, and the Reel adds «مثال: داشبورد Power BI · شركة وهمية» so it isn't read as a real client or a result we promise |
| ⚠ Report label | The first KPI card on that page says **"Gross Margin 87.02M"**, but the cover page calls 87.02M **Net Sales** (and "Gross Margin" is 38.0% on the last card). The Reel zooms into the sales chart, not the KPI row, so it's hard to see; fix it in Power BI and re-export, and I'll re-render the page |
| [CONFIRM: report owner] | Who built this report? If it's a student's project (a "Saffa Home" report appears on the test /results page), we need their OK and a credit line in the caption |
| Clean-sheet numbers | The cleaned sheet's numbers (Jan 3.1M / 0.6M / 5.2 …) are illustrative and internally consistent (sales ÷ spend ≈ ROAS) |
| Copyright | Original music and sound effects; fonts under OFL |
| Not checked | How it looks and sounds inside each app. I can't listen, so audio is checked by measurement; please give it a listen |
