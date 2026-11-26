# Reel #1: What our name means

| | |
|---|---|
| **Codes** | Instagram `FT-261129-I-01` · Facebook `FT-261129-F-01` · TikTok `FT-261129-T-01` · YouTube `FT-261129-Y-01` |
| **Post** | Sun 29 Nov 2026, 20:30 Cairo, the same video on all 4 platforms |
| **Pillar / goal** | Behind the scenes · brand awareness, follows, comments (our first public Reel) |
| **Build** | Animated in code (HTML → PNG frames → MP4), 1080×1920, 30 fps, 18.5 s, no audio track |
| **Hook used** | **B** («قولتها قبل كده؟» + the «طب فهمنا!» bubble), my recommendation, because no hook had been chosen yet |
| **Status** | DRAFT, waiting for approval (`approved.txt` is empty) |

## Files

| File | What |
|---|---|
| `reel.mp4` | The Reel (not in git; it stays in this folder) |
| `cover.png` | Cover frame, 1080×1920; the important part sits inside the 4:5 grid crop |
| `preview-sheet.png` | 8 frames on one sheet, for a quick review |
| `source/reel.html` | Animation source (edit the text here and re-render) |

To re-render: `node marketing-content/tools/render-reel.mjs <source/reel.html> <framesDir> --cover cover.png`, then
`ffmpeg -framerate 30 -i <framesDir>/f%05d.png -c:v libx264 -pix_fmt yuv420p -crf 18 -movflags +faststart reel.mp4`.

## Scene table

| Time | Visual | On-screen text | Voice-over (optional) | Sound |
|---|---|---|---|---|
| 0.0–2.6 | A messy, jittery chart on carbon (#REF!, ???). At 0.3 s a violet chat bubble pops; at 1.35 s the volt dot drops onto it | «قولتها قبل كده؟ 👇» + bubble «طب فهمنا! 😅» | ما تقولش إنك عمرك ما قولتها… | Upbeat beat starts; a "pop" at 0.3 s, a soft "thud" at 1.35 s |
| 2.6–5.4 | The dot jumps onto the chart; the mess turns into 5 clean bars, and the dot sits on the tallest | «الجملة دي… **بقت اسمنا**» | الجملة دي… بقت اسمنا. | A "whoosh" on the jump |
| 5.6–9.4 | Big «فهمنا» with the volt dot as its full stop (on the left, as Arabic reads). The dot pulses on «والنقطة؟» | «يعني: اشرحهالنا…» / «والنقطة؟» / «يعني فهمت. خلاص.» | فهمنا يعني اشرحهالنا… والنقطة؟ يعني فهمت. خلاص. | Beat drop on «خلاص» |
| 9.6–12.9 | Two big lines; the dot becomes the full stop of the second | «اتعلّم لايف» / «وابني حاجات حقيقية.» | اتعلّم لايف… وابني حاجات حقيقية. | |
| 13.1–18.0 | Logo: **f + volt dot**, then the name, slogan and call to action | «فهمنـا تك» · Learn live. Build for real. · «تابعنا… والداتا هتبقى مفهومة» · fahemnatech.com | تابعنا… والداتا هتبقى مفهومة. | |
| 18.0–18.5 | The dot rolls out to the right; the messy chart and hook fade back in | (hook) | | Loop |

**Loop:** the last half-second fades back into the first frame, so the replay is seamless.
**Sound:** pick a light, upbeat track (lo-fi / playful pop, ~100–110 BPM) from the app's own music
library when you post. I didn't add music, to avoid copyright issues. For the voice-over, record
the right-hand column in the app (~16 s); the Reel also works without it.

## Captions (Egyptian Arabic)

### Instagram (`FT-261129-I-01`) and Facebook (`FT-261129-F-01`)

```
«طب فهمنا!» 😅
الجملة دي قولناها كلنا… في محاضرة، في الشغل، أو قدام شيت Excel مش فاهمين منه حاجة.

علشان كده سمّينا نفسنا كده:
فهمنا = اشرحهالنا
والنقطة = فهمت. خلاص.

إحنا فهمنـا تك: بنعلّم الداتا لايف، وبنبني حاجات حقيقية.
تابعنا… والداتا هتبقى مفهومة.

قولّنا في كومنت 👇
إيه أكتر حاجة في الداتا نفسك حد يفهمهالك؟

#فهمنا_تك #تحليل_البيانات #داتا #اكسل #اتعلم_لايف #مصر #DataAnalytics #DataAnalysis #Excel #LearnLive #FahemnaTech
```

### TikTok (`FT-261129-T-01`)

```
«طب فهمنا!» 😅 الجملة دي بقت اسمنا.
فهمنا = اشرحهالنا… والنقطة = فهمت. خلاص.
إيه أكتر حاجة في الداتا نفسك تفهمها؟ قولّنا 👇
#فهمنا_تك #داتا #تحليل_البيانات #اكسل #DataAnalytics #تعلم_على_التيك_توك
```

### YouTube Shorts (`FT-261129-Y-01`)

**Title:**
```
«طب فهمنا!» 😅 يعني إيه اسمنا؟ | فهمنـا تك #Shorts
```
**Description:**
```
فهمنا = اشرحهالنا… والنقطة = فهمت. خلاص.
إحنا فهمنـا تك: بنعلّم الداتا لايف، وبنبني حاجات حقيقية. اشترك علشان الداتا تبقى مفهومة.
#Shorts #تحليل_البيانات #فهمنا_تك
```

**Cover text:** «فهمنا» يعني إيه؟
**Cover alt text:** كلمة «فهمنا» بخط أبيض كبير على خلفية سودا وبنفسجي، وبعدها نقطة لونها أخضر فسفوري، وتحتها اسم فهمنـا تك.

## Call to action and links

- **CTA:** follow + comment. This first Reel has **no link to the site**, because the site still
  shows test data (prices and dates).
- When the site is live, the bio link would be:
  `https://fahemnatech.com/ar?utm_source=instagram&utm_medium=social&utm_content=FT-261129-I-01`
  (for the other platforms, change `utm_source` to `facebook` / `tiktok` / `youtube` and the code to `-F-01` / `-T-01` / `-Y-01`).

## Checks

| Check | Result |
|---|---|
| Facts | No prices, dates, seats, course content or instructor names. The meaning of the name comes from the brand brief |
| Brand name | «فهمنـا تك» with the tatweel on screen and in the captions. Hashtags use #فهمنا_تك, because a tatweel would make it a different hashtag |
| Arabic | Letters connected and right-to-left in every frame I checked; the dot sits on the left of «فهمنا», as a full stop should |
| Colours | Carbon, Violet, Lilac, White; Volt only on dark backgrounds |
| Logo | **Placeholder**: Space Grotesk "f" + round volt dot, with clear space kept. Replace it with the real SVG when it arrives |
| Safe zones | All text sits between y=250 and y≈1400 (limits: 150 top, 1540 bottom) |
| Copyright | Fonts: IBM Plex Sans Arabic and Space Grotesk (SIL Open Font License). Chart drawn by me. No music, no stock images |
| Hook | The first frame already shows the hook text and the messy chart (no blank intro) |
| Not checked | How it looks inside each app's UI (please preview before posting); the voice-over (not recorded) |
