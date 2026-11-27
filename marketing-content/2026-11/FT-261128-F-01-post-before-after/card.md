# Facebook post #0: «من ده… لده.» (first post on the page, before → after)

| | |
|---|---|
| **Code** | Facebook `FT-261128-F-01` |
| **Post** | **Alternative, not scheduled.** On 27 Nov the manager picked `FT-261128-F-02` («اعترف… إنت مين فيهم؟») as the first post. This can run later as a regular post |
| **Pillar / goal** | Behind the scenes (brand intro through a concrete before → after) · page likes and follows, comments |
| **Build** | T: image post, 1080×1350 (4:5) + caption |
| **Direction** | "Before → after", chosen by the marketing manager on 27 Nov from 4 options |
| **Status** | DRAFT, waiting for approval (`approved.txt` is empty) |

## Files

| File | What |
|---|---|
| `post-1080x1350.png` | The image to upload |
| `source/post.html` | Source. Re-render: `node marketing-content/tools/render-reel.mjs <piece>/source/post.html <outDir> --only 0 --size 1080x1350` |
| `source/assets/dashboard-channels.png` | Page 3 (Channel Performance) of `Report Dashboard.pdf`, rendered at 2830×1620 for Reel #1. Content unchanged |

## Image text

| Part | Text |
|---|---|
| Headline | من ده… **لده.** («لده.» in Volt) |
| Top | Chip «قبل 😵» + a messy sheet we drew: `#REF!`, `#N/A`, `#DIV/0!`, «total?», tabs «Final · Final2 · Copy of Final · DON'T TOUCH · +37» |
| Bottom | Chip «بعد ✨» + label «مثال: تقرير Power BI · شركة وهمية» + the real Channel Performance page of the Saffa Home report |
| Footer | f● فهمنـا تك · Learn live. Build for real. |

## Caption (Egyptian Arabic): Facebook (`FT-261128-F-01`)

```
من ده… لده 👇

فوق: شيت كلنا شفناه قبل كده 😅
‏#REF! في كل حتة، وتابات اسمها Final وFinal2 وCopy of Final.

تحت: تقرير واضح، كل رقم فيه بيجاوب على سؤال.

الفرق مش برنامج أغلى…
الفرق إنك تفهم إنت بتعمل إيه.

إحنا فهمنـا تك 👋 أكاديمية لتحليل البيانات في مصر.
بنشرحهالك لايف، وبنطبّق بإيدينا على داتا… لحد ما تقول: فهمت. خلاص.
Learn live. Build for real.

قولّنا في كومنت 👇
إنت لسه عند الشيت اللي فوق… ولا وصلت للي تحت؟ 😄

(التقرير اللي في الصورة مشروع داخلي معمول على داتا شركة وهمية.)

#فهمنا_تك #تحليل_البيانات #داتا #اكسل #مصر #PowerBI #DataAnalytics #DataAnalysis #Excel #Dashboard #LearnLive #FahemnaTech
```

The invisible right-to-left mark (‏) before `#REF!` keeps that line from flipping on Facebook. Leave it in when you paste.

**English (for reference only, not for posting):** "From this… to this. Top: the sheet we've all seen. Bottom: a clear
report where every number answers a question. The difference isn't a pricier tool, it's understanding what you're doing.
We're FahemnaTech, a data analytics academy in Egypt: we explain it live and build with real data until you say: got it.
Are you still at the top sheet, or already at the bottom one?"

**Alt text** (Facebook → Edit → Alternative text):
```
صورة بخلفية سودا وبنفسجي، فوق مكتوب «من ده… لده.». تحت كلمة «قبل»: شيت Excel متلخبط مليان أخطاء زي #REF! و#N/A، وتابات كتير اسمها Final وCopy of Final. وتحت كلمة «بعد»: صفحة من تقرير Power BI مرتب فيه أرقام وجداول ورسوم، ومكتوب جنبه: مثال، شركة وهمية. وتحت خالص لوجو فهمنـا تك وجملة Learn live. Build for real.
```

## CTA and link

- **CTA:** comment (the before/after question) + like the page. **Pin** the post after publishing.
- **No link** in the post: the site still shows test data. When it's live, you can add it at the end:
  `https://fahemnatech.com/ar?utm_source=facebook&utm_medium=social&utm_content=FT-261128-F-01`
  (if scheduled from Admin → Social, use the clean link `https://fahemnatech.com/ar` + the code; tags are added automatically).

## Checks

| Check | Result |
|---|---|
| Facts | No price, date, seats, curriculum detail or instructor name. "Data analytics academy in Egypt", "live" and the slogan come from the brief and the brand. Power BI is confirmed for batch 1 |
| Report | The Saffa Home report is an internal FahemnaTech project (owner, 27 Nov), and the company is fictional: labelled «مثال · شركة وهمية» on the image and in the caption. I used **page 3 (Channel Performance)**, not the Executive Overview, because page 1's first KPI card has the wrong label ("Gross Margin 87.02M"), and Facebook viewers can zoom in. Page 3's labels were checked: Impressions, CTR, CPC, CVR, CPA, Channel Scorecard, Conversion Funnel, Spend vs ROAS, Spend by Campaign Objective |
| Claims | No job, salary or "guaranteed" claims. The sheet doesn't claim to be the same data as the report («من ده… لده», not «نفس الداتا») |
| Arabic | Proofread; «فهمنـا تك» spelled with tatweel, no shadda; hashtag `#فهمنا_تك` without tatweel; RTL order and connected letters checked on the render |
| Colours / logo | Carbon background, violet glow and chip, Lilac secondary text. Volt only on «لده.» and the logo dot, never on white. **Placeholder logo** (Space Grotesk f + Volt dot) until the real SVGs arrive |
| Layout | 1080×1350, nothing cropped; rendered and looked at full size |
| Copyright | The messy sheet is drawn by us; the report is our own; fonts are OFL; emoji are system emoji |
| Not checked | How Facebook crops the preview in the page's timeline on every device (4:5 shows in full in the feed); real logo |
