# Info posts, batch 1 (LinkedIn · Facebook · YouTube), real logo

**Status:** DRAFT. The manager writes "approved" in `approved.txt`. Nothing is published or scheduled.
**Images:** `post-0N-1080x1350.png` for LinkedIn and Facebook (4:5) · `post-0N-1080x1080.png` for YouTube Community (1:1).
**Identity:** the real logo from `img/social` (the violet «f.» icon + the «fahemnatech.» wordmark), Carbon background, violet circles like the cover art,
one Volt highlight per post, IBM Plex Sans Arabic + Space Grotesk.
**Each post pairs with a Reel.** Post it 2–3 days after its Reel, so the same lesson reaches people who saw the Reel and people who didn't.

| # | Topic | Pairs with | Suggested codes (L / F / Y) |
|---|---|---|---|
| 1 | Mean vs median: «المتوسط ممكن يكدب عليك!» | FT-261209 (published) | FT-261211-L-01 · FT-261211-F-01 · FT-261211-Y-21 |
| 2 | Percentage trap: «زادت 50% ونقصت 50%…» | FT-261212 | FT-261214-L-02 · FT-261214-F-01 · FT-261214-Y-21 |
| 3 | VLOOKUP returning N/A from a hidden space | FT-261216 | FT-261218-L-01 · FT-261218-F-01 · FT-261218-Y-21 |
| 4 | Power Query From Folder | FT-261219 | FT-261221-L-01 · FT-261221-F-01 · FT-261221-Y-21 |
| 5 | Power BI automation | FT-261223 | FT-261225-L-01 · FT-261225-F-01 · FT-261225-Y-21 |

Times: LinkedIn 10:00, Facebook 20:00, YouTube 18:00 (Cairo). The dates are suggestions and the manager decides.
Note: «#N/A» is never written in captions (it would become the hashtag #N), so they say «خطأ N/A».

---

## 1 · Mean vs median

**LinkedIn:**
```
المتوسط (Average) ممكن يكدب عليك.

5 أوردرات: 100 · 110 · 120 · 130 · 2000 جنيه
● المتوسط = 492 جنيه
● الوسيط (Median) = 120 جنيه

أوردر واحد كبير شدّ المتوسط لفوق، والرقم اللي طلع مش بيوصف أي عميل فعلًا.
القاعدة: لو في الداتا رقم شاذ (Outlier)، اعرض الـ Median جنب الـ Average.
في Excel: ‎=MEDIAN(A2:A6)

إنت بتعرض أنهي واحد في تقاريرك؟

#تحليل_البيانات #DataAnalytics #Statistics #Excel #فهمنا_تك
```
**Facebook:**
```
المتوسط ممكن يكدب عليك! 😳
5 أوردرات… واحد منهم بـ 2000 جنيه، فالمتوسط طلع 492 مع إن العميل العادي بيدفع 120 بس.
الحل: الوسيط (Median) 👇 ‎=MEDIAN(A2:A6)
احفظ البوست 🔖 وشاركه مع حد بيعمل تقارير.
#فهمنا_تك #تحليل_البيانات #اكسل #DataAnalytics
```
**YouTube (Community, image post):**
```
المتوسط (Average) ممكن يكدب عليك! 📊 لو فيه رقم شاذ، بص على الوسيط (Median).
شوف الشرح كامل في الـ Short 👆
```

## 2 · Percentage trap

**LinkedIn:**
```
زادت 50% ونقصت 50%… رجعنا زي ما كنا؟ لأ.

100 ← ‎+50% ← 150 ← ‎−50% ← 75
الزيادة اتحسبت من 100، والنقص اتحسب من 150. عشان كده كل نسبة ليها أساس (Base) مختلف.
وعشان نرجع لـ 100 من 75، محتاجين زيادة حوالي 33%، مش 25%.

نسبة التغيير (% Change) = (الجديد − القديم) ÷ القديم

قبل ما تعلّق على أي نسبة في اجتماع، اسأل: النسبة دي من إيه؟

#تحليل_البيانات #DataAnalytics #Excel #BusinessAnalysis #فهمنا_تك
```
**Facebook:**
```
زادت 50% ونقصت 50%… رجعنا زي ما كنا؟ 🤔
لأ! بقينا 75 بدل 100. السر في «النسبة من إيه؟» 👇
احفظ البوست 🔖 وقولنا: كنت هتقع فيها؟
#فهمنا_تك #تحليل_البيانات #اكسل #DataAnalytics
```
**YouTube:** `زادت 50% ونقصت 50%… رجعنا زي ما كنا؟ 🤔 الإجابة في الصورة، والشرح كامل في الـ Short 👆`

## 3 · VLOOKUP returning N/A

**LinkedIn:**
```
VLOOKUP بترجّع خطأ N/A… والاسم موجود قدامك؟

السبب غالبًا مسافة (Space) زيادة في آخر الاسم، مش باينة بالعين، بس Excel بيعتبره اسم تاني.

● اكشفها: ‎=LEN(A2) بتعدّ الحروف والمسافات (Characters)
● نضّفها: ‎=TRIM(A2) في عمود جنبه
● حط النتيجة مكان الأصلي بـ Paste Values
● جرّب الـ VLOOKUP تاني

نصيحة: نضّف أعمدة الـ Lookup بـ TRIM قبل أي ربط بين شيتين.

#Excel #VLOOKUP #DataCleaning #تحليل_البيانات #فهمنا_تك
```
**Facebook:**
```
الاسم موجود… والـ VLOOKUP مش لاقياه؟ 😤 السبب مسافة مش باينة!
اكشفها بـ LEN ونضّفها بـ TRIM 👇 الخطوات في الصورة.
احفظ البوست 🔖
#فهمنا_تك #اكسل #Excel #تحليل_البيانات
```
**YouTube:** `الـ VLOOKUP مش لاقية الاسم وهو قدامك؟ 👀 4 خطوات تحل المشكلة. الشرح كامل في الـ Short 👆`

## 4 · Power Query From Folder

**LinkedIn:**
```
ساعتين كوبي بيست كل يوم… ممكن يبقوا ضغطة Refresh.

لو بتستلم ملفات بنفس الشكل كل يوم (فروع، أقسام، شهور):
1. حطها في فولدر واحد
2. Data › Get Data › From File › From Folder
3. Combine & Transform Data: الـ Power Query يجمعهم وينضّفهم في جدول واحد
4. كل يوم: حط الملفات الجديدة في نفس الفولدر ودوس Refresh All

شرط مهم: نفس الأعمدة ونفس الأسماء في كل الملفات.
ده أبسط شكل للأوتوميشن (Automation) جوه Excel.

#PowerQuery #Excel #Automation #أوتوميشن #تحليل_البيانات #فهمنا_تك
```
**Facebook:**
```
ساعتين كوبي بيست كل يوم… بقوا ضغطة Refresh 🔄
4 خطوات بـ Power Query في الصورة 👇
احفظ البوست 🔖 وقولنا: كام ساعة بتضيع منك في الكوبي بيست؟
#فهمنا_تك #أوتوميشن #اكسل #PowerQuery
```
**YouTube:** `ساعتين كوبي بيست… بقوا ضغطة Refresh! 🔄 الخطوات في الصورة، والشرح في الـ Short 👆`

## 5 · Power BI automation

**LinkedIn:**
```
التقرير الأسبوعي ممكن يتحدّث ويتبعت لوحده.

في Power BI Service، خطوتين:
1. Scheduled refresh: الداتا تتحدّث تلقائي كل يوم في معاد ثابت
2. Subscribe to report: التقرير يوصل على الإيميل يوميًا أو أسبوعيًا أو شهريًا

لو الداتا على جهازك أو سيرفر داخلي، هتحتاج Gateway.

ده اللي اسمه أوتوميشن (Automation): الشغل اللي بيتكرر بنفس الشكل، خلّيه يشتغل لوحده، وركّز إنت على التحليل.

#PowerBI #Automation #أوتوميشن #DataAnalytics #فهمنا_تك
```
**Facebook:**
```
التقرير بيوصل للمدير لوحده… كل يوم حد الساعة 9 الصبح 📩
خطوتين في Power BI، في الصورة 👇
احفظ البوست 🔖 وقولنا: إيه التقرير اللي نفسك يتبعت لوحده؟
#فهمنا_تك #أوتوميشن #PowerBI #تحليل_البيانات
```
**YouTube:** `التقرير يتحدّث ويتبعت لوحده 📩 أوتوميشن في Power BI بخطوتين. الشرح كامل في الـ Short 👆`

---

**Alt text (all platforms):** each image has a title, the key numbers or steps, and a summary box. Use this pattern:
«بوست تعليمي من فهمنـا تك: [العنوان]. [الخطوات أو الأرقام]. الخلاصة: [الجملة الأخيرة].»

## QA log

| Round | Verdict | Main fixes |
|---|---|---|
| 1 | Changes needed (4 MUST) | Orphan wraps (posts 1 and 2); «خانات» changed to «الحروف والمسافات»; post 5 text too small; NICE: labels, tag, footnote, padding |
| 2 | Images approved; 2 caption MUST | Caption «خانات» fixed; LRM / wording for +50%, −50% and +33% in RTL captions; Facebook «كل يوم حد»; Power Query step wording; tighter 1:1 spacing |

Hashtag `#فهمنا_تك` (no tatweel) is the official brand tag (fahemnatech-brand skill).
| 3 | **APPROVED** | Caption fixes confirmed; 1:1 CTA gap snug but OK |
