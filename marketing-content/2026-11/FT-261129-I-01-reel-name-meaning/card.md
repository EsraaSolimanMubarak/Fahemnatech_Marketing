# Reel #1: «جروب الدفعة» (group chat): where our name comes from

| | |
|---|---|
| **Codes** | Instagram `FT-261129-I-01` · Facebook `FT-261129-F-01` · TikTok `FT-261129-T-01` · YouTube `FT-261129-Y-01` |
| **Post** | Sun 29 Nov 2026, 20:30 Cairo, the same video on all 4 platforms |
| **Pillar / goal** | Behind the scenes · brand awareness, follows, tags and comments (our first public Reel) |
| **Build** | Animated in code (HTML → PNG frames → MP4), 1080×1920, 30 fps, **20 s**; synced sound effects; **no music, no voice-over** |
| **Version** | v2, Direction B chosen by the marketing manager (it replaces v1, the "volt dot" concept, which is in git history) |
| **Status** | DRAFT, waiting for approval (`approved.txt` is empty) |

## Files

| File | What |
|---|---|
| `reel.mp4` | **Post this one**: video + quiet sound effects (not in git) |
| `reel-silent.mp4` | The same video with a silent track, as a backup (not in git) |
| `cover.png` | Cover frame 1080×1920; the key content sits inside the 4:5 grid crop |
| `preview-sheet.png` | 8 frames for a quick review |
| `source/reel.html` | Animation source (chat script, timings, Pivot demo) |
| `source/cues.json` | Sound-effect cues (used by `marketing-content/tools/sfx.mjs`) |

Rebuild: see the `fahemnatech-motion` skill (proof → render → encode → `sfx.mjs --cues source/cues.json --gain -6`).

## Hook options

| | First 2 seconds | Note |
|---|---|---|
| **A ★ (built)** | Caption «جروب الدفعة قبل الامتحان 😅» + the newest chat message «حد فاهم الـ Pivot Table؟ 😩» | Everyone recognises the group-chat panic; it reads instantly with the sound off |
| B | «POV: إنت في جروب الدفعة الساعة 2 بليل 😵» over the chat | Strong format but "POV" is overused |
| C | Open straight on the big bubble «طب فهمنا!! 😭» | Punchier, but loses the setup that makes the punchline land |

You chose Direction B and asked me to build, so I used A, my recommendation.

## Scene table

| Time | Visual | On-screen text | Sound effect |
|---|---|---|---|
| 0.0–1.2 | Our own chat UI in brand colours: group «دفعة الداتا 📊». Older messages above; the newest is the question. Hook caption on top | «جروب الدفعة قبل الامتحان 😅» · كريم: «حد فاهم الـ Pivot Table؟ 😩» | message-notification blip at 0.05 s (plays again on every loop) |
| 1.2–2.9 | Typing dots, then replies pop in | مي: «لأ والله 😅» · نور: «ولا أنا 🙃» | pop · pop |
| 2.9–3.9 | Big bubble with a small shake | كريم: **«طب فهمنا!! 😭»** | soft thud |
| 3.9–5.3 | System pill, caption changes | «فهمنـا تك انضم للجروب 👋» · caption «لحد ما حد شرحها صح 👀» | chime |
| 5.3–6.9 | Violet brand bubble with the f● avatar | «بصوا: الـ Pivot Table بتاخد جدول طويل… وتلخّصهولك: كل منتج وإجمالي مبيعاته 👇» | pop |
| 6.9–10.9 | **Pivot demo** in a bubble: 7 rows (شاي/قهوة/عصير) are colour-coded, slide together and merge into 3 rows; the totals count up to 65 / 60 / 30 (in Volt) | «7 صفوف ← 3 صفوف ⚡» | pop · 7 rising ticks · whoosh · 3 ticks · pop |
| 10.9–13.0 | Replies; the last one has a Volt border and a pulse | مي: «اااه! طلعت سهلة 😮» · كريم: **«فهمت. خلاص ✅»** | pop · chime |
| 13.0–13.4 | The phone drops back and blurs out | | whoosh |
| 13.4–19.4 | Brand lockup builds | f● (placeholder logo) · «ومن «طب فهمنا!» جه اسمنا» · **«فهمنـا تك»** · «بنشرحهالك… لحد ما تقول: **فهمت. خلاص.**» · Learn live. Build for real. · «تابعنا… والداتا هتبقى مفهومة» | thud · tick · pop · tick · pop |
| 19.4–20.0 | Cross-fade back to the opening chat (loop) | (hook) | whoosh |

**Music:** not included. Add a light, upbeat, friendly track from each app's library and keep the original
sound at ~30–50% so the effects stay audible. **No voice-over** (as requested).

## Captions (Egyptian Arabic)

### Instagram (`FT-261129-I-01`) and Facebook (`FT-261129-F-01`)

```
«طب فهمنا!!» 😭
مين فينا مقالهاش في جروب الدفعة قبل الامتحان؟

الجملة دي بالظبط هي اسمنا 😄
فهمنا = اشرحهالنا… والنقطة = فهمت. خلاص.

وده اللي بنعمله في فهمنـا تك:
بنشرحلك الداتا لايف، خطوة خطوة، لحد ما تقول «فهمت. خلاص.» ✅

تابعنا… والداتا هتبقى مفهومة.
ومنشن صاحبك اللي دايمًا بيقول «طب فهمنا!» في الجروب 👇

#فهمنا_تك #تحليل_البيانات #داتا #اكسل #PivotTable #مصر #DataAnalytics #DataAnalysis #Excel #LearnLive #FahemnaTech
```

### TikTok (`FT-261129-T-01`)

```
«طب فهمنا!!» 😭 الجملة اللي في كل جروب دفعة… بقت اسمنا.
فهمنا = اشرحهالنا… والنقطة = فهمت. خلاص ✅
منشن صاحبك بتاع «طب فهمنا!» 👇
#فهمنا_تك #داتا #تحليل_البيانات #اكسل #PivotTable #تعلم_على_التيك_توك
```

### YouTube Shorts (`FT-261129-Y-01`)

**Title:**
```
«طب فهمنا!!» 😭 الجملة اللي بقت اسمنا | فهمنـا تك #Shorts
```
**Description:**
```
Pivot Table في ثواني… واسمنا جه من جروب الدفعة 😄
فهمنا = اشرحهالنا… والنقطة = فهمت. خلاص. اشترك علشان الداتا تبقى مفهومة.
#Shorts #تحليل_البيانات #فهمنا_تك
```

**Cover text:** «طب فهمنا!!» / اسمنا جه من هنا 👀 / f● فهمنـا تك
**Cover alt text:**
```
شاشة جروب شات اسمه دفعة الداتا، ومكتوب عليها كبير «طب فهمنا!!» وتحتها «اسمنا جه من هنا»، وتحت خالص لوجو فهمنـا تك.
```

## CTA and link

- **CTA:** tag a friend + follow.
- **No site link** (the site still shows test data). When it's live, the bio link is:
  `https://fahemnatech.com/ar?utm_source=instagram&utm_medium=social&utm_content=FT-261129-I-01`
  (other platforms: `utm_source=facebook|tiktok|youtube` with codes `-F-01` / `-T-01` / `-Y-01`).

## Checks

| Check | Result |
|---|---|
| Concept | Clear with the sound off: a relatable chat → the phrase «طب فهمنا!» → the brand. The dot is only in the logo |
| Facts | No prices, dates, seats, curriculum or instructor names. The only teaching claim is accurate: a Pivot Table summarises a long table by category |
| Sample data | Invented (شاي 20+15+30 = 65, قهوة 35+25 = 60, عصير 10+20 = 30), checked |
| People | كريم، مي، نور are **fictional** characters in a skit, not students or testimonials. No faces |
| Chat UI | Our own design in brand colours; it doesn't copy WhatsApp or any app's branding |
| Arabic | Proofread; right to left with connected letters in every proof frame; English terms isolated; «فهمنـا تك» spelled exactly |
| Colours | Carbon, Violet, Lilac, White; Volt only on dark or violet (totals, border, logo dot, key phrase) |
| Logo | **Placeholder** "f + dot"; replace it with the real SVG |
| Safe zones | Captions start at y=172 (> 150); the phone ends at 1500 and the end scene at ~1360 (< 1540); nothing important at the lower right |
| Sound | Synthesised effects only (no samples, no music, no voice); timing and levels measured, see below |
| Copyright | Fonts under OFL; emoji drawn by the system emoji font (shown, not redistributed); everything else drawn in code |
| Not checked | How it looks and sounds inside each app (please preview before posting). I can't listen to audio, so I checked it by measurement |
