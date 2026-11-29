# FT-261209-I-01 · Reel «رقم واحد بوّظ العرض كله!» (mean vs median, a story with a voice-over)

**Status:** DRAFT. The manager writes "approved" in `approved.txt`. Nothing is published or scheduled.
**Slot:** Wed 9 Dec 2026, 20:30 Cairo · Instagram Reel `FT-261209-I-01` · Facebook Reel `FT-261209-F-01` · TikTok `FT-261209-T-01` · YouTube Shorts `FT-261209-Y-01`
**Pillar:** Learn live (a concept explained through a story).
**Length:** 61 s, 1080×1920, 30 fps. Voice-over 0.3–56.8 s; the logo shows alone from 57.1 s (no voice).

## Files

| File | What |
|---|---|
| `reel.mp4` | Final: voice + original music (ducked under the voice) + effects, −14 LUFS |
| `reel-no-music.mp4` | Voice + effects, for when the team adds music in the app |
| `cover.png` | Cover frame (18.6 s: the bars and the 492 average line) |
| `preview-sheet.png` | 8 frames from the final video |
| `source/reel.html` | Animation (`render(t)` is a pure function of time; timed to the voice-over word timings) |
| `source/vo.mp3` | Voice-over: ElevenLabs v4, voice **Fatima - Expressive Egyptian**, via Creative Claw (git-ignored) |
| `source/music.mjs`, `source/cues.json` | Original score (code) and sound-effect cues |

## Story (scenario)

The manager asks how much the typical customer pays, to build an offer on it. You open the sheet: 100, 110, 120, 130… and one order
of 2000. You send the average, 492. The offer is set at 500, and nobody buys. Why? Nobody pays around 500; one big order pulled
the average up. The fix: the median (sort, take the middle one) = 120, the real typical customer. In Excel: `=MEDIAN(A2:A6)`.
The rule, then «لو عايز تفهم أكتر… تابعنا», then the logo on its own.

The story is an illustration with made-up numbers (5 sample orders). It is not a real company case.

## Voice-over script (what the voice reads)

```
مديرك بعتلك رسالة: عايز أعرف العميل عندنا بيدفع كام في الأوردر… عشان نعمل عرض على أساسه.
فتحت الشيت: خمس أوردرات. مية… مية وعشرة… مية وعشرين… مية وتلاتين… وواحد… بألفين جنيه!
حسبت المتوسط بسرعة: أربعمية اتنين وتسعين جنيه. وبعتّه.
المدير عمل عرض بخمسمية جنيه… والنتيجة؟ ولا عميل اشترى!
ليه؟ عشان ولا عميل أصلًا بيدفع حوالي خمسمية. أربعة دفعوا بين مية ومية وتلاتين، وواحد بس دفع ألفين… وهو اللي شدّ المتوسط لفوق.
اللي كان المفروض تبعته: الوسيط. رتّب الأرقام من الصغير للكبير، وخد اللي في النص: مية وعشرين. ده العميل العادي بجد.
وفي الإكسل؟ سهلة: اكتب دالة ميديان، وحدّد الأرقام.
الخلاصة: لو عندك رقم شاذ، ماتعتمدش على المتوسط لوحده… بص على الميديان كمان.
لو عايز تفهم أكتر… تابعنا.
```
The brand name is not spoken (the TTS mispronounces it). The logo appears on screen at the end.

## Timeline (video time)

| Time | Screen |
|---|---|
| 0–6.4 | Hook title «رقم واحد بوّظ العرض كله!» + the manager's chat message (visible from frame 0) |
| 6.6–16 | «فتحت الشيت»: 5 bars pop in as each number is spoken (caption «100 · 110 · 120 · 130 …»); the 2000 bar shoots up at 14.6 (music hit) |
| 16.5–20.4 | The average line rises to 492 · «492 جنيه ✓✓» sent |
| 20.5–25.2 | Offer card «عرض: أوردر بـ 500» → stamp «0 مبيعات ❌» |
| 25.3–35.2 | «طب ليه العرض فشل؟»: the four small bars light up, then the big one; the average line is pulled up |
| 35.3–44.4 | «الحل: الوسيط (Median)»: bars sort, the middle one turns Volt, the median line = 120 ✅ |
| 44.6–48.7 | Excel: `=MEDIAN(A2:A6)` typed, range selected, result 120 |
| 48.8–54.7 | Rule card: three lines |
| 54.8–57.2 | «لو عايز تفهم أكتر… تابعنا» |
| 57.1–61 | Logo alone (music only) |

## Captions

**Instagram / Facebook (AR):**
```
رقم واحد بوّظ العرض كله 😳

مديرك سألك: العميل بيدفع كام في الأوردر؟
حسبت المتوسط وطلع 492… والعرض اتعمل على 500… ومحدش اشترى!

السبب؟ أوردر واحد بـ 2000 شدّ المتوسط لفوق.
الحل: الوسيط (Median) = 120، ده العميل العادي بجد.
وفي Excel: ‎=MEDIAN(A2:A6)

📌 القاعدة: لو فيه رقم شاذ، ماتعتمدش على المتوسط لوحده.

احفظ الريل ده 🔖 وقولنا: كنت بتستخدم المتوسط ولا الوسيط؟ 👇

#فهمنا_تك #تحليل_البيانات #داتا #اكسل #احصاء #مصر #DataAnalytics #Excel #Statistics #LearnLive
```

**TikTok (AR):**
```
المتوسط ضيّع العرض كله 😳 والحل في الوسيط ✅
Median في Excel بمعادلة واحدة
#فهمنا_تك #تحليل_البيانات #اكسل #DataAnalytics #LearnOnTikTok
```

**YouTube Shorts (AR):**
- Title: `رقم واحد بوّظ العرض كله! المتوسط ولا الوسيط؟ #Shorts`
- Description:
```
أوردر واحد كبير ممكن يخلّي المتوسط يكدب عليك. اعرف إمتى تستخدم الوسيط (Median) وإزاي تحسبه في Excel.
#فهمنا_تك #DataAnalytics #Excel
```

**Accessibility description:** a chat message from a manager asks what the typical customer pays. Five bars appear (100, 110, 120,
130 and a very tall 2000). A dashed line marks the average at 492, an offer at 500 gets "0 sales". Then the bars sort, the middle
bar (120) turns lime as the median, Excel shows =MEDIAN(A2:A6) = 120, a summary card, "follow us" and the FahemnaTech logo.

## Checks

- Maths: (100+110+120+130+2000) ÷ 5 = 492 ✓; the sorted middle value = 120 ✓. The bar heights are to scale (0.24 px per EGP).
- No real company, customer or result is claimed; the numbers are an illustration.
- The brand name isn't spoken; the logo is placeholder art (real SVG not delivered yet).
- Safe zones: nothing important in the top 150 px or the bottom 380 px; the right 120 px of the lower half is clear.
- One Volt element per frame (hook word → median bar/line → Excel result → «Median» → «تابعنا» → the logo dot).
- Music: original, composed in code (`source/music.mjs`, using `tools/score-tip.mjs`), ducked under the voice.
- AI voice: ElevenLabs stock voice used through the user's Creative Claw account. Say so if a platform asks about AI-generated audio.

## QA log

(filled in below)
