# FT-261216-I-01 · Reel «الاسم موجود… والـ VLOOKUP مش لاقياه!» (#N/A from a hidden trailing space → LEN + TRIM)

**Status:** DRAFT until QA approves it and the manager writes "approved" in `approved.txt`.
**Slot:** Wed 16 Dec 2026, 20:30 Cairo · IG `FT-261216-I-01` · FB `FT-261216-F-01` · TikTok `FT-261216-T-01` · YT Shorts `FT-261216-Y-01`
**Series:** «غلطة بتكلّف» #3. **Voice:** ElevenLabs v4 **Abdullah**. **Length:** 55 s; the logo is alone from 51.2 s.

## Voice-over
```
تقرير المرتبات لازم يتسلّم الساعة تلاتة… وفاضل اسم واحد بس.
كتبت VLOOKUP زي كل مرة… والنتيجة؟ إن إيه!
بصّيت في الشيت التاني: الاسم موجود! أحمد علي… مكتوب صح، بنفس الحروف. طب ليه مش لاقيه؟
السر في حاجة مش باينة: مسافة زيادة في آخر الاسم.
أحمد علي… ومعاها مسافة. بالنسبة للإكسل؟ ده اسم تاني خالص.
إزاي تكشفها؟ دالة لِن: الاسم المفروض تمن خانات… تلاقيه تسعة.
والحل؟ دالة تريم: بتشيل المسافات الزيادة من الكلام. نضّف العمود بيها… وجرّب تاني.
خلاص! الاسم ظهر… والتقرير اتسلّم في معاده.
الخلاصة: لو الـ VLOOKUP رجّعت إن إيه والاسم قدامك… شُك في المسافات الأول.
لو عايز تفهم أكتر… تابعنا.
```
«تمن خانات» was spliced in (the first take said «حروف»; «أحمد علي» is 7 letters + 1 space = 8 characters). `source/vo-original.mp3` keeps the first take.

## Facts checked
- An exact-match VLOOKUP (`FALSE`) treats «أحمد علي » (with a trailing space) as a different value, so it returns #N/A.
- `LEN` counts the space: 8 vs 9.
- `TRIM` removes leading and trailing spaces and collapses repeated spaces. It's shown in a helper column, then **Paste Values** back
  over column A, and only then does the same VLOOKUP return 12,500. (A TRIM in another cell doesn't change the source by itself.)
- Names, salaries and the 3:00 deadline are an illustration.

## Captions
**IG / FB:**
```
الاسم موجود… والـ VLOOKUP بترجّع خطأ N/A 😤

السبب غالبًا: مسافة (Space) زيادة في آخر الاسم، مش باينة بالعين.
🔍 اكشفها: ‎=LEN(A2) — لو العدد أكبر من المتوقع، فيه مسافة
🧹 نضّفها: ‎=TRIM(A2) في عمود جنبه، وبعدين Paste Values مكان الأصلي

📌 لو الـ VLOOKUP رجّعت خطأ N/A والاسم قدامك… شُك في المسافات الأول.
احفظ الريل 🔖 وقولنا: حصلت معاك قبل كده؟ 👇

#فهمنا_تك #اكسل #تحليل_البيانات #مصر #Excel #VLOOKUP #DataAnalytics #LearnLive
```
**TikTok:** `الـ VLOOKUP مش لاقية الاسم وهو قدامك؟ 👀 السبب مسافة مش باينة #فهمنا_تك #اكسل #Excel #DataAnalytics #LearnOnTikTok`
**YT Shorts:** title `VLOOKUP بترجّع N/A والاسم موجود؟ السبب مسافة! #Shorts` · description `اكشفها بـ LEN ونضّفها بـ TRIM. #فهمنا_تك #Excel`

## Files
`reel.mp4` · `reel-no-music.mp4` · `cover.png` · `preview-sheet.png` · `source/` (reel.html, vo.mp3 + vo-original.mp3 (git-ignored),
music.mjs: a new 120 BPM E-minor "deadline" pulse that releases into E major at «خلاص!», cues.json)

## QA log
| Round | Verdict | Main fixes |
|---|---|---|
| 1 | Changes needed (3 MUST) | TRIM shown wrongly (now helper column + Paste Values); «حروف» changed to «خانات» (VO splice); «تابعنا» too short |
| 2 | Changes needed (2 MUST) | Names wrapping in the clean-up sheet; hidden-space marker moved to the end of the name; caption, chip and music polish |
| 3 | Video approved; 1 card note | «#N/A» would become a hashtag in captions, so it's written «خطأ N/A» |
