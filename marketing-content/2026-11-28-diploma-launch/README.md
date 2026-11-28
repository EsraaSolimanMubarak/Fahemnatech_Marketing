# Diploma launch campaign · work of 28 Nov 2026

The launch pieces for **دبلومة تحليل البيانات / Data Analytics Diploma** (course `CRS-001`, round 1 starts **Mon 11 Jan 2027**),
in **Arabic and English**, built and QA-reviewed on 28 Nov 2026. Plan: `../CAMPAIGN-CRS-001.md`. Everything is a DRAFT until the
manager approves it (`approved.txt`); nothing is published or scheduled.

## What's here

| Folder | Piece | Arabic | English | Where it goes |
|---|---|---|---|---|
| `FT-261213-I-01-reel-diploma-path/` | Launch Reel, 24 s: «بتتعلم داتا من 10 حتت؟» → one path | `reel.mp4`, `reel-no-music.mp4`, `cover.png`, `preview-sheet.png` | `reel-en.mp4`, `reel-en-no-music.mp4`, `cover-en.png`, `preview-sheet-en.png` | IG + FB + TikTok + YT Shorts, Sun 13 Dec 20:30 |
| `FT-261215-I-01-carousel-diploma-swipe/` | Carousel, 8 slides: «الدبلومة في سوايب واحد» | `slide-01…08.png`, `preview-sheet.png` | `slide-en-01…08.png`, `preview-sheet-en.png` | IG + FB Tue 15 Dec 20:00 (pin); LinkedIn document post Mon 14 Dec 10:00 (as PDF) |

Captions, titles, alt text and the LinkedIn post (both languages) are in each piece's `card.md`. Sources (`source/`) re-render
everything. Videos and audio are git-ignored (too large); the PNGs, sources and cards are in git.

## The message

**«من الصفر لسوق الشغل… في مسار واحد، لايف، على مشاريع حقيقية.»** The path Excel → Power Query → SQL → Python → Power BI →
Storytelling → AI; projects from real business domains; every level; the instructor م. عبد الرحمن عاشور (Head of Data Analytics &
BI, YallaCompare; 6 years; 4 years teaching, 2 at DEPI; 1,000+ trainees). CTA: **«للحجز والاستفسار: ابعتلنا "دبلومة"»** /
**“To book or ask: message us ‘Diploma’”** (the manager rejected «احجز ببلاش» on 28 Nov).

## QA log (QA agent, rounds until APPROVED)

| Piece | Round | Verdict | Main fixes |
|---|---|---|---|
| AR carousel | 1 | Changes needed (5 MUST) | Slide 4/6 contradiction, CTA keyword, caption arrows reversed by bidi, 1 Volt on slide 7, sizes |
| AR carousel | 2 | Changes needed (1 MUST) | LinkedIn 👆→👇; Volt on «لايف»; «من 10 الصبح لحد 1 الضهر»; LinkedIn wording |
| AR + EN carousel | 3 | AR **approved** (9/10 all); EN changes needed (1 MUST) | EN stat-card overflow; EN wording and wraps |
| AR Reel | 1 | Changes needed (4 MUST) | CTA held longer, CTA wording, path lines aligned, card checks |
| AR Reel | 2 | **APPROVED** (8–9/10) | Card timeline + YouTube CTA (docs only) |
| EN carousel + EN Reel | 1 | Carousel **approved**; Reel changes needed (1 MUST) | Reel stats line in the right safe zone; doc fixes |
| EN Reel | 2 | **APPROVED** (8–9/10) | Doc notes only |

## Before publishing (owner to confirm)

- `[CONFIRM]` course-page facts used: **40 live sessions**, **Mon + Fri 10:00–13:00**, recordings + assignments on the portal,
  certificate with a verification code; the 4 project domains (sales/e-commerce, supply chain, marketing, HR).
- The Arabic spelling and title «م. عبد الرحمن عاشور»; that he's OK with the photo.
- Price/deposit: deliberately **not** used anywhere. An optional caption line is in the carousel card.
- Links: none (site pre-launch). UTM pattern ready in the cards.
- The team answers the «دبلومة» DMs and comments by hand.
