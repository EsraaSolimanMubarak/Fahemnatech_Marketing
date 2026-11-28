# YouTube community posts · batch 1 (30 Nov – 26 Dec 2026)

**Status:** DRAFT. Nothing is posted or scheduled. The manager writes "approved" in `approved.txt`.
**Where:** YouTube Studio → Create → **Post** (the channel's "Posts" tab). Poll and quiz are post types there.
If the Posts option is missing, check that the channel has *advanced features* turned on (phone verification) `[CHECK in Studio]`.

**Rhythm:** 3 posts a week, **Mon / Thu / Sat at 18:00 Cairo time**. They don't clash with the Reels/Shorts at 20:30.
**Mix (12 posts):** 4 tips · 3 quizzes · 2 polls · 2 news · 1 offer (≤ 1 in 4).
**Codes:** `FT-<date>-Y-1N`. NN starts at 11 so these don't clash with the Shorts codes (`-Y-01`).
**Images vs native polls/quizzes:** YouTube polls and quizzes can't carry a separate image. So:
- **YouTube:** posts 1 and 10 are **native polls**, and posts 4, 8 and 11 are **native quizzes**, all *without* the image.
  Posts 2, 3, 5, 6, 7, 9 and 12 are image posts (`post-NN.png`). `[CHECK in Studio]`
- **Facebook / Instagram:** every post uses its image (`post-NN.png`). On the poll and quiz images people answer in the comments.
  The quiz explanation goes in a pinned comment the next day.
- An invisible right-to-left mark (U+200F) starts each line that begins with an English word, so YouTube shows it right to left.
  Keep it when you copy and paste.

**Links:** none in the posts. The site is pre-launch. The CTA is a comment, because YouTube has no DMs.

**Engagement rule:** reply to every comment in the first hour. Pin the best answer on the quizzes.

| # | Date | Type | Code | Topic |
|---|---|---|---|---|
| 1 | Mon 30 Nov | Poll | FT-261130-Y-11 | Where are you with data? |
| 2 | Thu 3 Dec | News | FT-261203-Y-11 | Excel, November 2026 update |
| 3 | Sat 5 Dec | Tip | FT-261205-Y-11 | Ctrl + T (Excel Table) |
| 4 | Mon 7 Dec | Quiz | FT-261207-Y-11 | XLOOKUP vs VLOOKUP |
| 5 | Thu 10 Dec | News | FT-261210-Y-11 | Power BI, November 2026 update |
| 6 | Sat 12 Dec | Tip | FT-261212-Y-11 | Mean vs median |
| 7 | Mon 14 Dec | Offer | FT-261214-Y-11 | The diploma (day after the launch Reel) |
| 8 | Thu 17 Dec | Quiz | FT-261217-Y-11 | Which chart? |
| 9 | Sat 19 Dec | Tip | FT-261219-Y-11 | SQL order of execution |
| 10 | Mon 21 Dec | Poll | FT-261221-Y-11 | What's stopping you? |
| 11 | Thu 24 Dec | Quiz | FT-261224-Y-11 | Power Query for monthly reports |
| 12 | Sat 26 Dec | Tip | FT-261226-Y-11 | `df.isna().sum()` in Python |

---

## 1 · Mon 30 Nov · Poll · `FT-261130-Y-11`

```
أهلًا بيكم في قناة فهمنـا تك 👋
هنا هننزل Shorts وفيديوهات وأسئلة عن تحليل البيانات… من الصفر لحد مشاريع حقيقية.

عشان نعرف نعمل محتوى مناسب ليك: إنت فين دلوقتي؟
```
Poll options:
1. لسه مبتدئ خالص
2. بعرف Excel كويس
3. بدأت SQL أو Python
4. شغال في المجال فعلًا

*Image (optional):* a brand card «إنت فين في رحلة الداتا؟».

---

## 2 · Thu 3 Dec · News · `FT-261203-Y-11`

`[VERIFY before posting]`: check each point against Microsoft's post below on the day. Many features roll out in stages.
```
📰 جديد Excel في تحديث نوفمبر 2026:

● رسائل أخطاء المعادلات بقت بتشرح المشكلة بالتفصيل، وبدأت توصل لمستخدمي Excel على Windows.
● دوال جديدة زي IMPORTCSV و IMPORTTEXT بتجيب البيانات من ملف بمعادلة واحدة وتقدر تعملها Refresh. لسه في نسخة الـ Insiders بس.
● ‏Copilot بقى يقدر يجمّع بيانات الـ PivotTable بالتاريخ أو بالفئات. ولسه بيوصل للـ Insiders.

إيه أكتر ميزة هتفرق معاك في الشغل؟ 👇
```
Source: [What's New in Excel (November 2026)](https://techcommunity.microsoft.com/blog/excelblog/whats-new-in-excel-november-2026/4573867)

---

## 3 · Sat 5 Dec · Tip · `FT-261205-Y-11`

```
💡 أسرع حركة هتغيّر شغلك على Excel:

حدّد بياناتك ودوس Ctrl + T ← تتحول لـ Table.

وتكسب كده:
● أي معادلة تكتبها في عمود بتنزل لوحدها لآخر صف
● الفلتر والترتيب جاهزين في العناوين
● أي صفوف جديدة بتدخل في الجدول تلقائي، وكمان في الـ PivotTable لما تعمله Refresh

جرّبها النهارده وقولنا في الكومنتات 👇
```
*Image:* a before/after brand card (plain range → formatted Table), with neutral sample data.

---

## 4 · Mon 7 Dec · Quiz · `FT-261207-Y-11`

```
🧠 سؤال سريع:
عايز تدوّر على كود منتج وترجّع اسمه، بس عمود الاسم جاي **قبل** عمود الكود في الشيت.
أنهي دالة تعملها بسهولة من غير ما تغيّر ترتيب الأعمدة؟
```
Quiz options: VLOOKUP · **XLOOKUP ✅** · SUMIF · COUNTIF
Explanation (the quiz's explanation field):
```
‏XLOOKUP بتاخد عمود البحث وعمود النتيجة كل واحد لوحده، فمش فارق مين قبل مين. VLOOKUP بتدوّر في أول عمود وترجّع من عمود بعده بس. (XLOOKUP موجودة في Excel 2021 و Microsoft 365)
```

---

## 5 · Thu 10 Dec · News · `FT-261210-Y-11`

`[VERIFY before posting]` against Microsoft's page.
```
📰 أهم حاجات في تحديث Power BI لشهر نوفمبر 2026:

● ‏Visual جديد للـ Gantt (Preview) بيعرض المهام ومدتها ونسبة الإنجاز على خط زمني
● الحفظ والفتح والمشاركة من OneDrive و SharePoint جوه Power BI Desktop بقى متاح رسميًا للكل
● ‏Copilot المستقل في Power BI (على الويب و Teams والموبايل) هيتوقف بحلول يناير 2027، لكن Copilot جوه التقارير مكمل

بتستخدم Power BI في شغلك ولا لسه؟ 👇
```
Sources: [Power BI November 2026 Feature Summary](https://community.fabric.microsoft.com/blog/fbc_pbiupdatesblog/power-bi-november-2026-feature-summary/5414287) · [What's new in Power BI](https://learn.microsoft.com/en-us/power-bi/fundamentals/whats-new)

---

## 6 · Sat 12 Dec · Tip · `FT-261212-Y-11`

```
📊 المتوسط ممكن يكدب عليك!

عندك 5 طلبات: 100 · 110 · 120 · 130 · 2000 جنيه
● المتوسط (Average) = 492 جنيه 😳
● الوسيط (Median) = 120 جنيه ✅

طلب واحد كبير قلب المتوسط، والوسيط هو اللي بيوصف الطلب العادي.
القاعدة: لو فيه أرقام شاذة، بص على الـ Median مع الـ Average.

في Excel: ‎=MEDIAN(A2:A6)
```
*Image:* 5 bars, one very tall, with the two values marked.

---

## 7 · Mon 14 Dec · Offer · `FT-261214-Y-11`

Same facts as the approved launch pieces. `[CONFIRM]` items are as listed in `../2026-11-28-diploma-launch/README.md`.
```
🚀 دبلومة تحليل البيانات من فهمنـا تك: الراوند الأول يبدأ 11 يناير

مسار واحد بالترتيب من الصفر:
‏Excel ثم Power Query ثم SQL ثم Python ثم Power BI ثم Storytelling ثم AI

● لايف أونلاين، وبالعربي
● مشاريع على بيانات من مجالات بيزنس حقيقية
● مناسبة لكل المستويات
● مع م. عبد الرحمن عاشور، Head of Data Analytics & BI في YallaCompare

للحجز والاستفسار: اكتب "دبلومة" في كومنت وهنرد عليك 💬
```
*Image:* reuse slide 1 of the approved carousel (`../2026-11-28-diploma-launch/FT-261215-I-01-carousel-diploma-swipe/slide-01.png`).
Also: pin a comment on the launch Short pointing to this post.

---

## 8 · Thu 17 Dec · Quiz · `FT-261217-Y-11`

```
🧠 عايز تقارن مبيعات 5 فروع في شهر واحد. أنسب رسم إيه؟
```
Quiz options: Pie chart · **Bar chart ✅** · Line chart · Scatter plot
Explanation:
```
الـ Bar بيخلّي المقارنة بين فئات منفصلة واضحة، خصوصًا لو رتبتهم من الأكبر للأصغر. الـ Line للتغيّر مع الوقت، والـ Scatter للعلاقة بين رقمين، والـ Pie بيصعب فيه المقارنة لما الأرقام تبقى قريبة.
```

---

## 9 · Sat 19 Dec · Tip · `FT-261219-Y-11`

```
🗄️ ‏SQL مش بتتنفذ بالترتيب اللي بتكتبه!

إنت بتكتب SELECT الأول، بس الترتيب الحقيقي:
1. FROM
2. WHERE
3. GROUP BY
4. HAVING
5. SELECT
6. ORDER BY

وعشان كده في أغلب قواعد البيانات مش هينفع تستخدم اسم مستعار (alias) من الـ SELECT جوه الـ WHERE.

احفظ البوست ده 🔖
```
*Image:* a numbered 1–6 vertical list on a brand card (a numbered list avoids bidi arrow problems).

---

## 10 · Mon 21 Dec · Poll · `FT-261221-Y-11`

```
بصراحة… إيه أكتر حاجة موقفاك إنك تبدأ تتعلم تحليل بيانات؟
```
Poll options:
1. الأدوات كتير ومش عارف أبدأ بإيه
2. بتعلم من حتت كتير ومفيش ترتيب
3. مفيش مشاريع حقيقية أتمرن عليها
4. الوقت
5. حاجة تانية (قول في الكومنت)

The image shows options 1–4. On Facebook and Instagram, «قول في الكومنتات» covers option 5. Use the results as hooks for January's content.

---

## 11 · Thu 24 Dec · Quiz · `FT-261224-Y-11`

```
🧠 كل شهر بتعمل نفس التقرير: تفتح الملف الجديد، تمسح أعمدة، تصلّح التواريخ، تدمج شيتين… ساعتين.
أنهي أداة جوه Excel تخلّي ده يحصل بضغطة Refresh؟
```
Quiz options: Copy & Paste · **Power Query ✅** · Conditional Formatting · Freeze Panes
Explanation:
```
‏Power Query بيسجّل كل خطوة تنضيف بتعملها. الشهر الجاي تحط الملف الجديد في نفس المكان وبنفس الاسم وتدوس Refresh، والخطوات كلها تتعاد لوحدها.
```

---

## 12 · Sat 26 Dec · Tip · `FT-261226-Y-11`

```
🐍 أول سطر تكتبه لما تفتح داتا جديدة في Python:

df.isna().sum()

بيقولك كام قيمة ناقصة في كل عمود، عشان تعرف تنضّف إيه قبل ما تحلّل.
‏(df هنا هو الجدول اللي قريته بـ pandas)

وإنت، إيه أول حاجة بتعملها لما تستلم داتا؟ 👇
```
*Image:* a code card in Consolas (monospace), with a small sample output (three columns and their counts).

---

## Checks

- Facts: tips 3, 4, 6, 8, 9, 11 and 12 are standard tool behaviour. I checked the arithmetic in #6: the sum is 2460 ÷ 5 = 492, and the median is 120.
  The XLOOKUP version note (Excel 2021 / Microsoft 365) is included.
- News (#2, #5): taken from Microsoft's own pages, searched on 28 Nov 2026. Each post is marked `[VERIFY before posting]` because rollouts change.
  I left out any claims I could not trace to a Microsoft source (model names, a "clean data skill").
- Offer (#7): only facts from the approved launch pieces. No price. No job or salary promise. The `[CONFIRM]` items still apply.
- Brand: «فهمنـا تك» is spelled correctly. The copy is Egyptian Arabic. There are no links. The CTA is a comment (YouTube has no DMs).
- Not checked: whether the channel's Posts tab and quiz type are enabled. How the text looks in the YouTube app (RTL with English terms).
  Preview each post on a phone before posting.

## Images

`post-01…12.png` (1080×1080; post 07 reuses the approved carousel slide 1). Source: `source/images.html`
(`render-reel.mjs images.html <tmp> --only 0,…,10 --size 1080x1080`). Overview: `preview-sheet.png`.

## QA log

| Round | Verdict | Main fixes |
|---|---|---|
| 1 | Changes needed (4 MUST) | RLM marks on lines that start with English; native polls/quizzes have no image on YouTube; «بحلول يناير 2027»; softer Excel rollout claims |
| 2 | **APPROVED** (8–9/10) | Left as is: emoji icons, tatweel rendering, spacing on #1 |
