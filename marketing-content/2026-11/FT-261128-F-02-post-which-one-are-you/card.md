# Facebook post #0: «اعترف… إنت مين فيهم؟» (first post on the page)

| | |
|---|---|
| **Code** | Facebook `FT-261128-F-02` |
| **Post** | Sat 28 Nov 2026, 20:00 Cairo · Facebook Page, then **pin it** (the page's first post, the day before Reel #1) |
| **Pillar / goal** | Behind the scenes (relatable brand intro) · comments, tags, page likes |
| **Build** | T: image post, 1080×1350 (4:5) + caption |
| **Direction** | Idea F1, chosen by the marketing manager on 27 Nov. It replaces `FT-261128-F-01` («من ده… لده.»), which stays on file as an alternative |
| **Status** | DRAFT, waiting for approval (`approved.txt` is empty) |

## Files

| File | What |
|---|---|
| `post-1080x1350.png` | The image to upload |
| `source/post.html` | Source. Re-render: `node marketing-content/tools/render-reel.mjs <piece>/source/post.html <outDir> --only 0 --size 1080x1350` |

## Image text

| Part | Text |
|---|---|
| Title | اعترف… إنت مين فيهم؟ 👀 · كلنا كنا واحد منهم في يوم 😄 |
| 1 | بيلوّن الخلايا بإيده… واحدة واحدة *(a sheet with cells coloured by hand + a brush)* |
| 2 | عنده 40 تاب… كلهم اسمهم Final *(tabs: Final, Final2, Final_v3, FINAL FINAL, Final (1), Copy of Final, Final_new, +33)* |
| 3 | بيجمع بالآلة الحاسبة… وExcel مفتوح قدامه *(a column with 4 numbers and «???», next to a calculator showing their real sum, 7,635)* |
| 4 | بيدوس Ctrl + Z لحد ما يرجع للي كان شغال *(Ctrl + Z keys ×100)* |
| Bottom | قولّنا رقمك في كومنت 👇 · f● فهمنـا تك · Learn live. Build for real. |

## Caption (Egyptian Arabic): Facebook (`FT-261128-F-02`)

```
اعترف… إنت مين فيهم؟ 👀

1️⃣ بيلوّن الخلايا بإيده… واحدة واحدة 🎨
2️⃣ عنده 40 تاب… كلهم اسمهم Final 📂
3️⃣ بيجمع بالآلة الحاسبة… وExcel مفتوح قدامه 🧮
4️⃣ بيدوس Ctrl + Z لحد ما يرجع للي كان شغال 😅

كلنا كنا واحد منهم في يوم (أو الأربعة مع بعض 😂).
والحلو إن كل واحدة فيهم ليها حل صغير… هنشرحهولك هنا خطوة خطوة.

إحنا فهمنـا تك 👋 أكاديمية لتحليل البيانات في مصر.
بنشرحهالك لايف، وبنطبّق بإيدينا على داتا… لحد ما تقول: فهمت. خلاص.
Learn live. Build for real.

قولّنا رقمك في كومنت 👇
ومنشن صاحبك اللي عنده 40 تاب اسمهم Final 😄

#فهمنا_تك #تحليل_البيانات #داتا #اكسل #مصر #Excel #ExcelTips #DataAnalytics #DataAnalysis #LearnLive #FahemnaTech
```

**English (for reference only, not for posting):** "Be honest… which one are you? 1) colours cells by hand, one by
one; 2) has 40 tabs, all called Final; 3) adds up on a calculator with Excel open in front of them; 4) hits Ctrl+Z until
it's back to what worked. We've all been one of them. Each has a small fix, and we'll explain them here step by step.
We're FahemnaTech… Tell us your number in the comments, and tag the friend with 40 'Final' tabs."

**Alt text** (Facebook → Edit → Alternative text):
```
صورة بخلفية سودا وبنفسجي مكتوب فوق: اعترف… إنت مين فيهم؟ وتحتها أربع كروت متمرقمة. 1: شيت متلوّن بإيد وفرشاة، مكتوب بيلوّن الخلايا بإيده واحدة واحدة. 2: تابات كتير اسمها Final وFinal2 وCopy of Final، مكتوب عنده 40 تاب كلهم اسمهم Final. 3: عمود أرقام وجنبه آلة حاسبة، مكتوب بيجمع بالآلة الحاسبة وExcel مفتوح قدامه. 4: زراير Ctrl وZ وجنبهم ×100، مكتوب بيدوس Ctrl + Z لحد ما يرجع للي كان شغال. وتحت: قولّنا رقمك في كومنت، ولوجو فهمنـا تك.
```

## CTA and link

- **CTA:** comment with a number + tag a friend; **pin** the post after publishing.
- **Follow-up content (optional):** each number can become a quick tip later (1 → Conditional Formatting, 2 → one table + PivotTable,
  3 → SUM / the status bar, 4 → saving versions). Tell me if you want these added to the plan.
- **No link** in the post (the site still shows test data). Later: `https://fahemnatech.com/ar?utm_source=facebook&utm_medium=social&utm_content=FT-261128-F-02`

## Checks

| Check | Result |
|---|---|
| Facts | No price, date, seats, curriculum detail or instructor name. "Data analytics academy in Egypt", "live" and the slogan come from the brief and the brand |
| Claims | No job, salary or "guaranteed" claims. "Each has a small fix" is true (Conditional Formatting, tables / PivotTables, SUM / the status bar, saving versions) |
| Tone | The humour is self-included («كلنا كنا واحد منهم»), never at the viewer's expense |
| Numbers | The calculator shows the real sum of the column: 1,250 + 3,400 + 870 + 2,115 = 7,635 |
| Arabic | Proofread; «فهمنـا تك» with tatweel and no shadda; hashtag `#فهمنا_تك`; RTL order and connected letters checked on the render |
| Colours / logo | Carbon, violet glow, Lilac sub-text; Volt only on the 4 card numbers and the logo dot, on dark backgrounds, never on white. The pastel cell colours inside the drawn sheet are part of the joke (hand-coloured cells). **Placeholder logo** |
| Layout | 1080×1350; nothing cropped; rendered and looked at full size |
| Copyright | Everything drawn by us in HTML/CSS; fonts OFL; system emoji |
| Not checked | Real logo; how the emoji look on every phone (they are standard, older emoji) |
