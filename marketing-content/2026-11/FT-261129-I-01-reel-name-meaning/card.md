# Reel #1: «ريبورت المدير» (1-on-1 chat teaser)

| | |
|---|---|
| **Codes** | Instagram `FT-261129-I-01` · Facebook `FT-261129-F-01` · TikTok `FT-261129-T-01` · YouTube `FT-261129-Y-01` |
| **Post** | Sun 29 Nov 2026, 20:30 Cairo, the same video on all 4 platforms |
| **Pillar / goal** | Behind the scenes (brand teaser) · awareness, follows, comments |
| **Build** | Animated in code, 1080×1920, 30 fps, **30.0 s**; **original music** + synced sound effects; no voice-over |
| **Version** | v5 (final), idea 1 «ريبورت المدير» (chosen by the marketing manager) + a before → after scene: a tour of 3 visuals on 3 pages of the real report, then all 4 pages in a grid. Earlier versions are in git history |
| **Status** | DRAFT, waiting for approval (`approved.txt` is empty) |

**Story:** مي (you) and her colleague أحمد. The manager wants the sales report in an hour; the file is
`Final_Final_v7.xlsx`, made by someone who left two years ago. **No solution is given.** أحمد: «لو عايزين
الحل، لازم نلاقي حد يفهمنا» → shares the **فهمنـا تك** card → **before → after**: the messy sheet gets swept clean and
turns into the real dashboard (`Report Dashboard.pdf`): a quick tour of one visual on each of 3 pages, then all 4 pages in a grid → logo → «تابعنا… حاجة جاية قريب 👀» + the comment question.

## Files

| File | What |
|---|---|
| `reel.mp4` | **Post this one**: video + original music + sound effects, loudness −13.7 LUFS (not in git) |
| `reel-no-music.mp4` | The same video with sound effects only, if you prefer to add music in the app (not in git) |
| `reel-silent.mp4` | No audio, as a backup (not in git) |
| `cover.png` · `preview-sheet.png` | Cover (inside the 4:5 grid crop) · 8 frames for review |
| `source/reel.html` · `source/cues.json` · `source/music.mjs` | Animation · sound-effect cues · music arrangement (`node source/music.mjs`) |
| `source/assets/dashboard-*.png` | Pages 2–5 of `Report Dashboard.pdf` (overview, channels, ramadan, customers), rendered at 2830×1620 with `tools/pdf2png.mjs` (white margin trimmed; nothing else changed) |

## Chat script (exact)

| Time | Who | On screen |
|---|---|---|
| before | — | امبارح (dimmed): أحمد «الريبورت الشهري عليكي المرة دي 😅» · مي «ماشي… سهلة إن شاء الله 😌» · أحمد «هنشوف 😏» |
| 0.0 | مي | أحمد الحقني 😰 ريبورت المبيعات لازم يتسلّم كمان ساعة *(hook caption on top: «المدير: عايز الريبورت كمان ساعة 🙂»)* |
| 1.2 | أحمد | الفايل اللي اسمه…؟ 💀 📄 Final_Final_v7.xlsx |
| 2.4 | مي | هو 😩 فاتحاه من الصبح ومش فاهمة منه حاجة *(countdown chip: «⏳ فاضل ساعة» → «58 دقيقة» → … speeding up; it fades out on the reveal)* |
| 3.6 | مي | *[screenshot: a messy sheet full of #REF!, #N/A, ???, and tabs "Final · Final2 · Copy of Final · DON'T TOUCH · +37"]* |
| 4.5–6.0 | أحمد | *(typing… stops… typing again)* |
| 6.0 | أحمد | مين اللي عامل الشيت ده أصلًا؟! 😳 |
| 7.2 | مي | واحد ساب الشركة من سنتين 😂 |
| 9.0 | أحمد | بصي… لو عايزين الحل، لازم نلاقي حد **يفهمنا** |
| 10.2 | مي | يفهمنا؟ 🤔 |
| 10.6–12.0 | أحمد | *(typing… the music builds, then a split-second of silence)* |
| **12.0** | أحمد | **[shared card: f● فهمنـا تك · «بنشرحهالك… لحد ما تقول: فهمت. خلاص.» · أكاديمية داتا · لايف]** *(on the beat: impact, flash, chip «👀 لقينا حد يفهمنا»)* |
| 13.0 | أحمد | اسمهم كده حرفيًا 😂 |
| 13.5 | مي | ده متفصّل علينا 😂👌 |
| 14.7–15.6 | — | **Before:** the phone drops away; the messy sheet flies in full size; chip «قبل 😵» |
| 15.6–16.6 | — | **Clean-up:** a violet scan line sweeps down; each row straightens and its errors turn into clean numbers (Month · Net Sales · Ad Spend · ROAS · Orders); 40 tabs collapse into «Sales Report ✓» |
| **16.8** | — | **After** (second musical hit): the sheet turns into a screen showing the **real report**, tilting from 3D to flat; chip «بعد ما فهمنا ✨». «يفهمنا» fades from Volt to white at 12.0 s so only one Volt element is on screen |
| 16.8–19.0 | — | Page 1 · Executive Overview → zoom + spotlight (rest of the page dimmed to ~80%) on *Net Sales & Ad Spend by month* (zoom framed below the KPI row, so the mislabelled card stays out of frame) · «المبيعات والإعلانات شهر بشهر 📊» |
| 19.0–20.8 | — | Slide to Channel Performance → *Conversion Funnel* · «من الإعلان… لحد الأوردر 🛒» |
| 20.8–22.7 | — | Slide to Ramadan Deep Dive → *ROAS by channel: Ramadan vs regular days* · «رمضان: أنهي قناة بتكسب أكتر؟ 🌙» |
| **22.8–24.9** | — | Third hit: all 4 report pages spread into a 2×2 grid · «نفس الداتا… بس مفهومة ✨» |
| 25.2–29.4 | — | f● → «فهمنـا تك» → «بنشرحهالك… لحد ما تقول: فهمت. خلاص.» → **«تابعنا… حاجة جاية قريب 👀»** → «قولّنا في الكومنتات: إيه أغرب اسم فايل شفته؟ 👇» |
| 29.4–30.0 | — | Cross-fade back to the first frame (loop) |

## Music and sound

- **Music: original, composed in code** (`tools/score-chat-reveal.mjs`, no samples, so we own it). 100 BPM, locked to the
  picture: a tense A-minor intro with a "heartbeat" kick (0–9.6 s) → a riser and snare build (9.6–11.85 s) → 0.15 s of
  silence → **impact on the reveal (12.0 s)** → a bright, friendly C-major groove → a sweep riser while the sheet is cleaned
  (15.6–16.65 s) → **second hit as the dashboard appears (16.8 s)** → the groove carries the dashboard and the logo → it fades so the
  loop restarts quietly. A third hit lands on the 2×2 grid (22.8 s). 12.5 bars = 30.0 s.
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
ولما تفهم، الفوضى دي بتبقى داشبورد واضح يفهمه أي حد 📊

إحنا فهمنـا تك 👋
بنشرحهالك… لحد ما تقول: فهمت. خلاص.

تابعنا… حاجة جاية قريب 👀
وقولّنا في الكومنتات: إيه أغرب اسم فايل شفته في شغلك؟ 👇

#فهمنا_تك #تحليل_البيانات #اكسل #DataAnalytics #FahemnaTech
```
Max **5 hashtags** (Instagram's cap since Dec 2025, comments included); use the same 5 on Facebook.
**Pinned first comment (from the brand):** «عندنا واحد اسمه FINAL_bgd_bgd_akher_marra.xlsx 😂 وإنتوا؟»

### TikTok (`FT-261129-T-01`)
```
المدير: «الريبورت كمان ساعة» 🙂 والفايل اسمه Final_Final_v7 💀
لازم نلاقي حد يفهمنا… ومن الفوضى لداشبورد يفهمه أي حد 📊
فهمنـا تك 👀 تابعنا · إيه أغرب اسم فايل شفته؟ 👇
#فهمنا_تك #داتا #اكسل #تحليل_البيانات #الشغل
```

### YouTube Shorts (`FT-261129-Y-01`)
**Title:** `«الريبورت كمان ساعة» والفايل اسمه Final_Final_v7 💀 | فهمنـا تك FahemnaTech #Shorts`
**Description:**
```
لما الشيت يبقى لغز… لازم تلاقي حد يفهمك 😅 ومن الفوضى لداشبورد واضح يفهمه أي حد 📊
فهمنـا تك (فهمنا تك): بنشرحهالك لحد ما تقول فهمت. خلاص. اشترك… حاجة جاية قريب 👀
#Shorts #تحليل_البيانات #فهمنا_تك
```

**Cover text:** الريبورت كمان ساعة 😰 / والشيت محدش فاهمه 💀 / f● فهمنـا تك
**Cover alt text:**
```
شات بين اتنين زمايل، ومكتوب عليه كبير «الريبورت كمان ساعة» و«والشيت محدش فاهمه»، وتحت لوجو فهمنـا تك.
```

## CTA and link

Follow («تابعنا… حاجة جاية قريب 👀» on screen) + the comment question on screen and in the caption. **No site link** (the site still shows test data).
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
| Safe zones | Top caption/chips at y≈192–290 (clear of TikTok's tabs); phone 318–1500; dashboard screen 90–990 px wide (clear of the right-hand buttons); end scene ends ~1320 (< 1540) |
| Report pages | Pages 2–5 of `Report Dashboard.pdf`, shown **unaltered** (margins trimmed only). Per the marketing manager, no on-screen "example / fictional company" note; the report's own cover says Saffa Home is fictional, and nothing in the Reel or captions presents it as a real client or a promised result |
| ⚠ Report label | Page 1's first KPI card says **"Gross Margin 87.02M"** (the cover calls 87.02M **Net Sales**). In the Reel the page-1 zoom keeps the KPI row out of frame and the spotlight dims the rest, so the label never reads on screen. Still worth fixing in Power BI for the report itself; no re-render needed |
| ✅ Report owner | Confirmed by the owner (2026-11-27): an original internal FahemnaTech project built by Abd Elrahman Ashour and Esraa Mubarak. No student credit needed; captions don't need to call it an academy project |
| Clean-sheet numbers | The cleaned sheet's numbers (Jan 3.1M / 0.6M / 5.2 …) are illustrative and internally consistent (sales ÷ spend ≈ ROAS) |
| ✅ Power BI in the curriculum | Confirmed by the owner (2026-11-27): Power BI is taught in the first batch, so the Power BI "after" is accurate |
| Tatweel | One tatweel in «فهمنـا تك» renders very short in IBM Plex Sans Arabic, so it reads like «فهمنا تك». Kept as the owner's confirmed spelling |
| Payoff wording | «بعد ما فهمنا ✨» and «نفس الداتا… بس مفهومة ✨» frame the result as learning, not a done-for-you service; no time promise |
| Emoji | Noto Color Emoji (SIL OFL) for a consistent, platform-neutral look |
| Copyright | Original music and sound effects; fonts under OFL |
| Not checked | How it looks and sounds inside each app. I can't listen, so audio is checked by measurement; please give it a listen |

## QA

Reviewed by a QA agent (content writer, motion, Reels and marketing reviewer for the Egyptian ed-tech market) over 3 rounds on 2026-11-27.

- **Round 1:** changes needed. Fixed: payoff wording, follow CTA, hashtags (5), pacing (3 visuals and a longer grid hold), hook frame, one Volt per frame, copy, safe zones, cover, emoji font.
- **Round 2:** approved with polish. Applied: «الحقني», the page-1 zoom now keeps the mislabelled KPI row out of frame, end-screen width, «؟» placement, name timing.
- **Round 3:** **APPROVED, no comments** (hook, story, copy, visuals and marketing all 8/10).

**Pre-publish checklist (not creative):** ~~report owner's OK~~ ✅ internal project · ~~Power BI in the curriculum~~ ✅ confirmed · optional: fix the "Gross Margin" label in the Power BI file (not visible in the Reel) · listen once on a phone at low volume.
