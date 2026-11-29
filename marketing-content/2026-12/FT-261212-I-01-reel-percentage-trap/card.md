# FT-261212-I-01 · Reel «زادت 50% ونقصت 50%… رجعنا زي ما كنا؟» (percentage trap, a story with a voice-over)

**Status:** DRAFT. The manager writes "approved" in `approved.txt`. Nothing is published or scheduled.
**Slot:** Sat 12 Dec 2026, 20:30 Cairo · Instagram Reel `FT-261212-I-01` · Facebook Reel `FT-261212-F-01` · TikTok `FT-261212-T-01` · YouTube Shorts `FT-261212-Y-01`
**Series:** «غلطة بتكلّف» #2 (after the mean vs median Reel). **Pillar:** Learn live.
**Length:** 63 s, 1080×1920, 30 fps. Voice-over 0.3–58.5 s; the logo shows alone from 58.8 s (no voice).

## Files

| File | What |
|---|---|
| `reel.mp4` | Final: voice + original music (ducked under the voice) + effects, −14 LUFS |
| `reel-no-music.mp4` | Voice + effects, for when the team adds music in the app |
| `cover.png` · `preview-sheet.png` | Cover frame (30.3 s: the three bars, 75k in Volt) and 8 frames from the final video |
| `source/reel.html` | Animation (`render(t)` is a pure function of time; timed to the voice-over word timings) |
| `source/vo.mp3` | Voice-over: ElevenLabs v4, voice **Fatima - Expressive Egyptian**, via Creative Claw (git-ignored) |
| `source/music.mjs`, `source/cues.json` | Original score written from scratch for this Reel (not the score-tip.mjs engine): lo-fi groove at 84 BPM, jazzy 7th/9th chords, half-time swung beat, bell motif, a band stop under «صح؟… لأ!» and bell-chord stings on the story beats. Lighter SFX: soft ticks and boops only (no thuds or whooshes) |

## Voice-over script

```
مديرك داخل مبسوط: المبيعات زادت خمسين في المية الشهر ده!
الشهر اللي بعده، داخل زعلان: نقصت خمسين في المية. وقال: خلاص… كده رجعنا زي ما كنا.
صح؟ لأ! تعالى نحسبها سوا.
أول شهر بعنا بمية ألف. زادت خمسين في المية… بقت مية وخمسين ألف.
وبعدين نقصت خمسين في المية. بس خمسين في المية من إيه؟ من المية وخمسين! يعني قلّينا خمسة وسبعين ألف… وبقينا خمسة وسبعين ألف بس. مش مية!
ليه؟ عشان كل نسبة بتتحسب من رقم مختلف. الزيادة اتحسبت من مية… والنقص اتحسب من مية وخمسين.
وعشان نرجع من خمسة وسبعين لمية تاني؟ محتاجين نزيد حوالي تلاتة وتلاتين في المية، مش خمسة وعشرين.
وفي الإكسل؟ نسبة التغيير: الجديد ناقص القديم… على القديم.
الخلاصة: أي نسبة تسمعها، اسأل الأول: النسبة دي من إيه؟
لو عايز تفهم أكتر… تابعنا.
```

## Timeline (video time)

| Time | Screen |
|---|---|
| 0–12.3 | Hook «زادت 50% ونقصت 50%… رجعنا زي ما كنا؟» (frame 0) · manager card 😄 +50% → 😟 −50% · quote «خلاص… كده رجعنا زي ما كنا» |
| 12.4–15.3 | «صح؟» then the stamp «لأ!» (music drops out) |
| 15.3–32 | «تعالى نحسبها سوا»: month 1 = 100k, +50% → month 2 = 150k, −50% «من إيه؟ من 150!», the 75k cut is hatched on month 2, month 3 = 75k (Volt), dashed line «كنا هنا: 100 ألف» |
| 32–46.3 | «طب ليه؟»: «كل نسبة بتتحسب من أساس (Base) مختلف»; month 1 then month 2 light up as each base is named · «≈ +33%» (Volt), caption «محتاجين 25 ألف من 75 · يعني حوالي 33% · مش 25%» and a struck-out «+25%» |
| 46.4–51.7 | Excel: «نسبة التغيير (% Change) = (الجديد − القديم) ÷ القديم», `=(C2-B2)/B2` typed, result −50% |
| 51.7–56.3 | Rule card «أي نسبة تسمعها… اسأل الأول: النسبة دي من إيه؟» |
| 56.3–58.7 | «لو عايز تفهم أكتر… تابعنا» |
| 58.8–63 | Logo alone (music only) |

## Captions

**Instagram / Facebook (AR):**
```
زادت 50% ونقصت 50%… رجعنا زي ما كنا؟ 🤔

لأ! بعنا بـ 100 ألف، زادت 50% بقت 150 ألف…
نقصت 50% من الـ 150، بقينا 75 ألف بس.

السر: كل نسبة بتتحسب من رقم مختلف.
وعشان نرجع لـ 100 من 75: محتاجين 25 ألف من 75، يعني حوالي 33%، مش 25%.

في Excel: نسبة التغيير = (الجديد − القديم) ÷ القديم
📌 أي نسبة تسمعها، اسأل: النسبة دي من إيه؟

احفظ الريل 🔖 وقولنا: كنت هتقول رجعنا زي ما كنا؟ 👇

#فهمنا_تك #تحليل_البيانات #داتا #اكسل #نسبة_مئوية #مصر #DataAnalytics #Excel #Percentages #LearnLive
```

**TikTok (AR):**
```
زادت 50% ونقصت 50%… رجعنا زي ما كنا؟ لأ 😳
#فهمنا_تك #تحليل_البيانات #اكسل #DataAnalytics #LearnOnTikTok
```

**YouTube Shorts (AR):**
- Title: `زادت 50% ونقصت 50%… رجعنا زي ما كنا؟ #Shorts`
- Description:
```
فخ النسبة المئوية اللي بيقع فيه ناس كتير، واحسب نسبة التغيير صح في Excel.
#فهمنا_تك #DataAnalytics #Excel
```

**Accessibility description:** a manager is happy (+50%) then sad (−50%) and says "we're back where we were". A stamp says "No!".
Three bars: month 1 = 100k, month 2 = 150k (+50%), month 3 = 75k (−50% of 150). A dashed line marks 100k, and a lime "+33%" shows what
it takes to get back (not +25%). Excel shows =(C2-B2)/B2 = −50%, a summary card «اسأل: النسبة دي من إيه؟», "follow us" and the logo.

## Checks

- Maths: 100 × 1.5 = 150 ✓; 150 × 0.5 = 75 ✓; (100 − 75) ÷ 75 = 33.3% ✓; (75 − 150) ÷ 150 = −50% ✓. The bars are to scale (3.2 px per thousand).
- The numbers are an illustration. No real company or result is claimed.
- The brand name is not spoken. The logo is placeholder art.
- Safe zones are respected (top 150, bottom 380, right 120 px of the lower half). One Volt highlight per frame.
- Music is original and composed in code, in a different style from the mean vs median Reel. The sound effects are synthesised.
- AI voice: an ElevenLabs stock voice used through the user's Creative Claw account.

## QA log

| Round | Verdict | Main fixes |
|---|---|---|
| 1 | Changes needed (2 MUST) | Show where 33% comes from («25 ألف من 75»); music too similar to FT-261209, so a new score was written from scratch (lo-fi 84 BPM) with a lighter SFX palette; bars synced to captions; Base term; Excel grid width |
| 2 | Changes needed (1 MUST) | Two-line «كل نسبة بتتحسب / من أساس (Base) مختلف» (box width); month-1 label fade |
| 3 | **APPROVED**, no comments | Note: the manager should check the new music by ear |

Manager fix (29 Nov): «نقصنا» was mispronounced, so the line was re-recorded as «يعني قلّينا خمسة وسبعين ألف» and spliced into the voice-over at 26.3–28.7 s (`source/vo-original.mp3` keeps the first take).
