# FT-261219-I-01 · Reel «ساعتين كل يوم… بقوا ضغطة Refresh!» (Power Query → Get Data → From Folder)

**Status:** DRAFT until QA approves it and the manager writes "approved" in `approved.txt`.
**Slot:** Sat 19 Dec 2026, 20:30 Cairo · IG `FT-261219-I-01` · FB `FT-261219-F-01` · TikTok `FT-261219-T-01` · YT Shorts `FT-261219-Y-01`
**Series:** Automation (A1). **Voice:** ElevenLabs v4 **Abdullah**. **Length:** 68 s; the logo is alone from 63.6 s.

## Voice-over
```
كل يوم الصبح، كريم بيستلم عشر ملفات إكسل من عشر فروع.
بيفتح كل ملف… كوبي… بيست… في ملف واحد. ساعتين كل يوم! يعني في الشهر… حوالي أربعين ساعة شغل.
لحد ما عرف إن الإكسل فيه أداة اسمها باور كويري.
أول مرة بس: حط الملفات كلها في فولدر واحد. ومن تبويب داتا، اختار جيت داتا… فروم فولدر.
باور كويري بيقرا كل الملفات اللي في الفولدر… ويجمعهم في جدول واحد. وكمان بينضّف: يشيل الصفوف الفاضية، ويظبط التواريخ.
وتاني يوم؟ كريم بيرمي ملفات النهارده في نفس الفولدر… ويدوس ريفريش.
وخلاص! الجدول اتحدّث لوحده… في أقل من دقيقة.
بس خلي بالك: الملفات لازم تكون بنفس الشكل… نفس الأعمدة ونفس الأسماء.
الخلاصة: أي حاجة بتعملها كل يوم بنفس الخطوات… اعملها مرة في باور كويري، وخلّي الريفريش يكمّل.
لو عايز تفهم أكتر… تابعنا.
```
Recorded before the Egyptian-spelling rule («كُل»، «لِوَحدُه»). The manager hasn't flagged this take; re-recording costs about 15 credits if she wants it.

## Facts checked
- The menu path is Excel **Data › Get Data › From File › From Folder** (then Combine & Transform). It's shown in full on screen; the VO shortens it.
- **Refresh All** reloads every file in the folder.
- The files must have the same columns and names (warning card).
- Removing empty rows and standardising mixed date formats are typical Power Query steps.
- 2 h × about 20 working days ≈ 40 h a month is shown as an estimate. Karim, the branches and the numbers are an illustration.

## Captions
**IG / FB:**
```
ساعتين كل يوم كوبي وبيست… بقوا ضغطة Refresh 🔄

عندك ملفات بتيجي كل يوم بنفس الشكل؟
1️⃣ حطها كلها في فولدر واحد
2️⃣ Data › Get Data › From File › From Folder
3️⃣ Power Query بيجمعهم وينضّفهم في جدول واحد
4️⃣ كل يوم: ارمي الملفات الجديدة… ودوس Refresh All

⚠️ الملفات لازم تكون بنفس الأعمدة ونفس الأسماء.
📌 أي حاجة بتعملها كل يوم بنفس الخطوات… اعملها مرة، وخلّي الـ Refresh يكمّل.

احفظ الريل 🔖 وقولنا: كام ساعة بتضيع منك في الكوبي بيست؟ 👇
#فهمنا_تك #أوتوميشن #اكسل #باور_كويري #مصر #Automation #PowerQuery #Excel #DataAnalytics
```
**TikTok:** `ساعتين كوبي بيست كل يوم… بقوا ضغطة Refresh 🤯 #فهمنا_تك #اكسل #PowerQuery #Automation #LearnOnTikTok`
**YT Shorts:** title `ساعتين كل يوم… بقوا ضغطة Refresh! Power Query From Folder #Shorts` · description `اجمع ملفات كتير في جدول واحد بضغطة. #فهمنا_تك #Excel`

## Files
`reel.mp4` · `reel-no-music.mp4` · `cover.png` · `preview-sheet.png` · `source/` (reel.html, vo.mp3 (git-ignored), music.mjs: a new score,
a sluggish 90 BPM loop that "switches on" into a bouncy 120 BPM F-major groove at «Power Query», with a lift at Refresh; cues.json)

## QA log
| Round | Verdict | Main fixes |
|---|---|---|
| 1 | Changes needed (7 MUST) | «تابعنا» hold; empty frames 27–30 s; full menu path; column names = warning card; row/label wraps; Refresh overlap |
| 2 | Changes needed (2 MUST) | «تابعنا» about 1.3 s at full opacity (1.8 s window); the menu-path caption on its own line; caption and row polish |
| 3 | **APPROVED** | 4 optional notes; fixed: the Power Query tile now comes in at 15.1 s (no empty frame), the path caption is 48 px (box clear of the right zone). The VO re-record (Egyptian spelling) is the manager's call |
