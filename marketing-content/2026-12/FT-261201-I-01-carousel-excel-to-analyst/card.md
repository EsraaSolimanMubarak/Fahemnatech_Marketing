# Carousel #3: From Excel user to data analyst, what to learn and in what order

| | |
|---|---|
| **Codes** | Instagram `FT-261201-I-01` · Facebook `FT-261201-F-01` |
| **Post** | Tue 1 Dec 2026, 20:00 Cairo · IG feed carousel + FB multi-image post |
| **Pillar / goal** | Career · saves, shares, comments |
| **Build** | S: 8 slides, 1080×1350 (4:5) |
| **Status** | DRAFT, waiting for approval (`approved.txt` is empty) |

## Files

`slide-01.png` … `slide-08.png` (upload in this order) · `preview-sheet.png` · `source/slides.html`
(re-render: `node marketing-content/tools/render-reel.mjs source/slides.html <outDir> --only 0,1,2,3,4,5,6,7 --size 1080x1350`).

## Slide text

| # | Text |
|---|---|
| 1 | بتفتح Excel كل يوم؟ / **من مستخدم Excel… لـ محلل بيانات** / تتعلم إيه؟ وبأنهي ترتيب؟ / [اسحب ←] / تنضيف ● فورمولات ● Pivot ● Dashboard ● Insight ● بورتفوليو |
| 2 | **01 نضّف الداتا**: الداتا عمرها ما بتيجي نضيفة: مسافات زيادة، تواريخ متلخبطة، صفوف متكررة. تحليل على داتا مش نضيفة = نتيجة غلط. [TRIM · Remove Duplicates · Text to Columns · Power Query] |
| 3 | **02 الفورمولات الأساسية**: مش محتاج تحفظ مية فورمولا. شوية بس هتستخدمهم كل يوم تقريبًا: تجمع بشروط، تعد بشروط، وتجيب قيمة من جدول تاني. [IF · SUMIFS · COUNTIFS · XLOOKUP] + note: XLOOKUP is in Excel 2021 / 365; use INDEX/MATCH in older versions |
| 4 | **03 Pivot Tables**: تلخّص آلاف الصفوف في ثواني، وتجاوب على أسئلة زي: أنهي منتج بيبيع أكتر؟ في أنهي شهر؟ في أنهي فرع؟ [PivotTable · PivotChart · Group by Date] |
| 5 | **04 اعمل Dashboard**: أهم الأرقام في صفحة واحدة، واللي بيقراها يفلتر بنفسه. القاعدة: كل Chart بيجاوب على سؤال واحد. [Charts · Slicers · KPIs] |
| 6 | **05 من الأرقام لـ Insight**: مش كفاية تقول «المبيعات نزلت». قول: نزلت قد إيه؟ فين؟ ليه؟ ونعمل إيه بعد كده؟ |
| 7 | **06 ابني بورتفوليو**: اعمل 2–3 مشاريع على داتا مفتوحة، واكتب لكل مشروع: المشكلة ← عملت إيه ← طلعت بإيه. ده اللي بيوري إنك بتعرف تفكر، مش بس تعمل Charts. [Public datasets · Case study] |
| 8 | **الخطوة اللي بعدها…** SQL: علشان تسحب الداتا بنفسك من قواعد البيانات. Power BI: للداشبوردات الأكبر والتقارير اللي بتتحدث لوحدها. خطوة خطوة… مش كله مرة واحدة. / 🔖 احفظ البوست علشان ترجعله / 💬 قولّنا: إنت واقف عند أنهي خطوة؟ |

## Caption: Instagram (`FT-261201-I-01`) and Facebook (`FT-261201-F-01`)

```
نفسك تبقى Data Analyst وإنت أصلًا بتفتح Excel كل يوم؟ 👀
مش محتاج تبدأ من الصفر… محتاج ترتيب.

1️⃣ نضّف الداتا
2️⃣ الفورمولات الأساسية
3️⃣ Pivot Tables
4️⃣ Dashboard
5️⃣ من الأرقام لـ Insight
6️⃣ بورتفوليو

اسحب ← وهتلاقي تفاصيل كل خطوة.
احفظ البوست علشان ترجعله، وابعته لصاحبك اللي عايش على Excel 😄

قولّنا في كومنت 👇 إنت واقف عند أنهي خطوة؟

#فهمنا_تك #تحليل_البيانات #داتا_أناليست #اكسل #مصر #DataAnalyst #DataAnalytics #Excel #PivotTables #CareerTips
```

## Alt text (one per slide, Egyptian Arabic)

1. غلاف: «من مستخدم Excel… لمحلل بيانات. تتعلم إيه؟ وبأنهي ترتيب؟» وتحتها الست خطوات.
2. الخطوة 1: نضّف الداتا، بأدوات TRIM وRemove Duplicates وText to Columns وPower Query.
3. الخطوة 2: الفورمولات الأساسية IF وSUMIFS وCOUNTIFS وXLOOKUP.
4. الخطوة 3: Pivot Tables علشان تلخّص آلاف الصفوف وتجاوب على أسئلة.
5. الخطوة 4: اعمل Dashboard، وكل Chart بيجاوب على سؤال واحد.
6. الخطوة 5: من الأرقام لـ Insight: نزلت قد إيه؟ فين؟ ليه؟ نعمل إيه؟
7. الخطوة 6: ابني بورتفوليو من 2 لـ 3 مشاريع على داتا مفتوحة.
8. الخطوة اللي بعدها: SQL وPower BI، واحفظ البوست وقولّنا إنت فين.

## CTA and link

Save + share + comment. **No link** (the site still shows test data). When it's live:
`https://fahemnatech.com/ar?utm_source=instagram&utm_medium=social&utm_content=FT-261201-I-01`
(Facebook: `utm_source=facebook`, `FT-261201-F-01`).

## Checks

| Check | Result |
|---|---|
| Facts | General career advice only; no course content, prices or dates. Excel features are named correctly, and the XLOOKUP version note is on slide 3 |
| Claims | No job, salary or "guaranteed" language; "خطوة خطوة" sets realistic expectations |
| Arabic | Proofread; right to left with connected letters; arrows point ← (reading direction); English terms isolated so they don't break the Arabic order |
| Design | One template for all slides: step number in Volt, progress track (step 1 on the right), Volt only on dark |
| Render | All 8 slides checked after fixing a font-loading bug that had hidden a line on slide 2 |
| Logo | Placeholder "f + dot" (top corner and end slide) |
