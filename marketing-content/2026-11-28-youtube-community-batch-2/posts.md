# YouTube community posts · batch 2, Modern Standard Arabic (28 Dec 2026 – 21 Jan 2027)

**Status:** DRAFT. Nothing is posted or scheduled. The manager writes "approved" in `approved.txt`.
**Language:** فصحى (Modern Standard Arabic) at the owner's request in this chat (28 Nov). This overrides the brand file's Egyptian-Arabic rule **for this batch only**. Confirm whether it should become the rule for YouTube.
**Look:** the same template as batch 1 (Carbon + violet glow, placeholder `f.` logo, tag chip, slogan footer). 1080×1080.
**Rhythm:** continues batch 1: Mon / Thu / Sat at 18:00 Cairo time.
**Mix (11 posts):** 7 tips · 4 quizzes. No offers.
**Codes:** `FT-<date>-Y-11`.
**Native quizzes:** YouTube quizzes can't carry an image (see batch 1), so posts 2, 4, 7 and 9 go up as **native quizzes without the image**. Their images are for Facebook / Instagram, where people answer in the comments.
An invisible right-to-left mark (U+200F) starts each line that begins with an English word. Keep it when you copy and paste.

| # | Date | Type | Code | Topic |
|---|---|---|---|---|
| 1 | Mon 28 Dec | Tip | FT-261228-Y-11 | Pivot Table in 4 steps |
| 2 | Thu 31 Dec | Quiz | FT-261231-Y-11 | TRIM |
| 3 | Sat 2 Jan | Tip | FT-270102-Y-11 | WHERE vs HAVING |
| 4 | Mon 4 Jan | Quiz | FT-270104-Y-11 | DAX for measures |
| 5 | Thu 7 Jan | Tip | FT-270107-Y-11 | INNER JOIN vs LEFT JOIN |
| 6 | Sat 9 Jan | Tip | FT-270109-Y-11 | 3 Pandas commands |
| 7 | Mon 11 Jan | Quiz | FT-270111-Y-11 | Remove Duplicates |
| 8 | Thu 14 Jan | Tip | FT-270114-Y-11 | Power Query cleaning steps |
| 9 | Sat 16 Jan | Quiz | FT-270116-Y-11 | Chart for change over time |
| 10 | Mon 18 Jan | Tip | FT-270118-Y-11 | XLOOKUP vs VLOOKUP |
| 11 | Thu 21 Jan | Tip | FT-270121-Y-11 | Mean vs median (salaries) |

---

## 1 · Mon 28 Dec · Tip · `FT-261228-Y-11`

*Image:* `post-01.png`

```
📊 تقرير المبيعات الشهري لا يحتاج إلى آلة حاسبة، ولا إلى ساعات من النسخ واللصق.

باستخدام Pivot Table (جدول يلخص البيانات بالسحب والإفلات) في 4 خطوات:
1. حدد خلية في البيانات واضغط Ctrl + T لتحويلها إلى جدول
2. Insert ← PivotTable ← OK
3. اسحب «المنطقة» إلى Rows و«المبيعات» إلى Values
4. للتفصيل الشهري: اسحب «التاريخ» إلى Columns

احفظ المنشور وجرّبه على أول ملف بيانات تعمل عليه 🔖
#Excel #تحليل_البيانات #فهمنا_تك
```

---

## 2 · Thu 31 Dec · Quiz · `FT-261231-Y-11`

*Image:* `post-02.png`

```
🧠 أي دالة في Excel تحذف المسافات الزائدة من النص؟
```
Quiz options: CLEAN · **TRIM ✅** · LEN · SUBSTITUTE
Explanation (the quiz's explanation field):
```
تحذف TRIM المسافات الزائدة من بداية النص ونهايته، وتُبقي مسافة واحدة بين الكلمات. أما CLEAN فتحذف الرموز غير القابلة للطباعة، لا المسافات.
```

---

## 3 · Sat 2 Jan · Tip · `FT-270102-Y-11`

*Image:* `post-03.png`

```
🗄️ سؤال يتكرر كثيرًا في مقابلات SQL: ما الفرق بين WHERE وHAVING؟

● WHERE تُصفّي الصفوف قبل التجميع
● HAVING تُصفّي النتائج بعد GROUP BY

في المثال: استبعدت WHERE الطلبات خارج عام 2026، وبعد تجميع المبيعات لكل منطقة أبقت HAVING المناطق التي يتجاوز مجموعها 100,000 فقط.

شاركنا في التعليقات: أيهما ستستخدم لاستخراج العملاء الذين أجروا أكثر من 3 طلبات؟ 👇
#SQL #تحليل_البيانات #فهمنا_تك
```

---

## 4 · Mon 4 Jan · Quiz · `FT-270104-Y-11`

*Image:* `post-04.png`

```
🧠 بأي لغة تُكتب الـ Measures في Power BI؟
```
Quiz options: **DAX ✅** · M · VBA · Python
Explanation (the quiz's explanation field):
```
‏DAX هي لغة الحسابات في Power BI، مثل: Total Sales = SUM(Sales[Amount]). أما لغة M فتُستخدم في Power Query لتنظيف البيانات وتجهيزها قبل تحميلها.
```

---

## 5 · Thu 7 Jan · Tip · `FT-270107-Y-11`

*Image:* `post-05.png`

```
🔗 تربط جدول العملاء بجدول الطلبات، فيختفي بعض العملاء من النتيجة؟
السبب غالبًا هو نوع الـ JOIN:

● INNER JOIN يُرجع الصفوف المتطابقة في الجدولين فقط
● LEFT JOIN يُرجع كل صفوف الجدول الأيسر، ويضع NULL عند غياب التطابق

في المثال: يظهر العملاء الذين لم يطلبوا شيئًا، وتكون قيمة order_id لديهم NULL.

أي نوع تستخدمه أكثر؟ 👇
#SQL #تحليل_البيانات #فهمنا_تك
```

---

## 6 · Sat 9 Jan · Tip · `FT-270109-Y-11`

*Image:* `post-06.png`

```
🐍 فتحت ملف بيانات جديدًا في Python ولا تعرف من أين تبدأ؟
هذه 3 أوامر في Pandas تمنحك صورة سريعة عن أي ملف:

● df.head() يعرض أول 5 صفوف
● df.info() يعرض أنواع الأعمدة وعدد القيم غير الفارغة
● df.describe() يعطيك ملخصًا إحصائيًا: المتوسط والانحراف المعياري والقيم الدنيا والعليا

ما الأمر الذي تبدأ به عادةً؟ 👇
#Python #تحليل_البيانات #فهمنا_تك
```

---

## 7 · Mon 11 Jan · Quiz · `FT-270111-Y-11`

*Image:* `post-07.png`

```
🧠 أي أداة في Excel تحذف الصفوف المكررة؟
```
Quiz options: Flash Fill · Freeze Panes · **Remove Duplicates ✅** · Text to Columns
Explanation (the quiz's explanation field):
```
من Data ← Remove Duplicates اختر الأعمدة التي يُحسب التكرار على أساسها، فيحذف Excel الصفوف المكررة. نصيحة: احتفظ بنسخة من الملف أولًا.
```

---

## 8 · Thu 14 Jan · Tip · `FT-270114-Y-11`

*Image:* `post-08.png`

```
🧹 تنظّف ملف البيانات نفسه يدويًا كل شهر؟
في Power BI يمكنك تسجيل خطوات التنظيف مرة واحدة باستخدام Power Query (أداة لتنظيف البيانات وتحويلها قبل تحميلها):

1. من Home اختر Transform data
2. احذف الصفوف الفارغة: Remove Rows ← Remove Blank Rows
3. صحّح نوع كل عمود من Data Type
4. اضغط Close & Apply

عند تحديث البيانات تُطبَّق الخطوات نفسها تلقائيًا.
احفظ المنشور لتعود إليه 🔖
#PowerBI #تحليل_البيانات #فهمنا_تك
```

---

## 9 · Sat 16 Jan · Quiz · `FT-270116-Y-11`

*Image:* `post-09.png`

```
🧠 أي مخطط هو الأنسب لعرض التغير عبر الزمن؟
```
Quiz options: Pie chart · **Line chart ✅** · Scatter plot · Donut chart
Explanation (the quiz's explanation field):
```
صُمّم Line chart لعرض التغير عبر الزمن، إذ تتتبع العين الخط فترى الارتفاع والانخفاض. أما Pie وDonut فيعرضان النسب من الكل في لحظة واحدة، ويعرض Scatter العلاقة بين متغيرين.
```

---

## 10 · Mon 18 Jan · Tip · `FT-270118-Y-11`

*Image:* `post-10.png`

```
💡 هل ما زلت تستخدم VLOOKUP؟ جرّب XLOOKUP:

● تبحث في أي اتجاه، دون اشتراط أن يكون عمود البحث الأول
● تحدد عمود النتيجة مباشرةً، دون عدّ رقم العمود
● تعرض نصًا بديلًا بدلًا من #N/A

‏=XLOOKUP(A2, Codes, Prices, "Not found")

متاحة في Excel 2021 وMicrosoft 365.
هل انتقلت إليها أم ما زلت على VLOOKUP؟ 👇
#Excel #تحليل_البيانات #فهمنا_تك
```

---

## 11 · Thu 21 Jan · Tip · `FT-270121-Y-11`

*Image:* `post-11.png`

```
📊 متوسط الرواتب قد يخدعك!

شركة لديها 5 موظفين، رواتبهم: 8 و9 و10 و11 و62 ألف جنيه (أرقام مثال).
● المتوسط (Average) = 20 ألفًا 😳
● الوسيط (Median) = 10 آلاف ✅

رقم واحد كبير رفع المتوسط، و4 من 5 موظفين يتقاضون أقل من 12 ألفًا.
القاعدة: عند وجود قيم شاذة، اعتمد على الـ Median مع الـ Average.

في Excel: =MEDIAN(A2:A6)
#إحصاء #تحليل_البيانات #فهمنا_تك
```

---

## Checks

- Facts: standard tool behaviour only (TRIM, DAX vs M, Remove Duplicates, chart choice, WHERE/HAVING, JOINs, Pandas, Power Query, XLOOKUP needs Excel 2021 or Microsoft 365). I checked the arithmetic in #11: (8+9+10+11+62) ÷ 5 = 20, and the median is 10. The salaries are labelled as example numbers. No prices, dates, promises or links.
- Brand: «فهمنـا تك» on the images, `#فهمنا_تك` in the captions, placeholder logo (the real SVGs haven't arrived), one Volt element per image.
- Overlap with batch 1 for the owner to decide: #10 XLOOKUP (batch 1 quiz #4), #11 mean vs median (batch 1 tip #6 and Reel FT-261209-I-01), #8 Power Query (batch 1 quiz #11), #9 chart choice (batch 1 quiz #8, different answer). They are scheduled last so they can be swapped.
- **Not rendered with the brand fonts.** The device shell was unavailable (not enough free disk space) and the cloud workspace has no access to Google Fonts. I checked the layout with fallback fonts only. To make the PNGs, run the command at the top of `source/images.html`, or export the artboards from the Claude design canvas, which loads the real fonts.
- Not checked: how the text looks in the YouTube app. Preview on a phone before posting.

## Images

`post-01…11.png` (1080×1080), still to render. Source: `source/images.html`
(`node marketing-content/tools/render-reel.mjs images.html <tmp> --only 0,1,2,3,4,5,6,7,8,9,10 --size 1080x1080`, then copy `check-NN` to `post-NN.png`).
