---
name: fahemnatech-social-copy
description: Write FahemnaTech social copy in Egyptian Arabic (captions, hooks, LinkedIn posts, Shorts titles, alt text, hashtags, CTAs, UTM links, post codes) and the content card that holds it. Use when writing or proofreading any caption, hook or post text for Instagram, Facebook, TikTok, YouTube or LinkedIn.
---

# FahemnaTech social copy

Load `fahemnatech-brand` first: it holds the name spelling, the voice and the fact rules.

## Language

- All social copy is **Egyptian Arabic** (مصري), LinkedIn included, in a cleaner register there.
- English only for tool and feature names (Excel, XLOOKUP, Power BI), the slogan, and English hashtags.
- Proofread every line: spelling, «فهمنـا تك» spelled exactly, no broken English-Arabic mixing, numbers readable.
- Write «فهمنا» without a shadda when it is the brand word.

## Hooks (Reels and the first line of every post)

- The hook must land in the first 2 seconds, or before the "…more" cut (~2 lines on Instagram and LinkedIn).
- At most 4–6 words on screen. One idea.
- Patterns that work: name the viewer's pain («زوّدت عمود… والأرقام باظت؟»), a relatable line, a myth to bust, a direct question.
- Avoid overused openers («لسه بتستخدم…؟») unless the visual is very strong.
- Always offer **3 hook options and recommend one**, with a one-line reason, before building.

## Platform formats

| Platform | Code letter | Caption | Hashtags | Link |
|---|---|---|---|---|
| Instagram | I | Hook line, short body with line breaks, a CTA, a comment question | 8–12, mixed Arabic + English | Bio link only |
| Facebook | F | Same as Instagram | Same | Allowed in post |
| TikTok | T | 2–4 short lines | 5–6 | Bio link only |
| YouTube Shorts | Y | Title ≤ 100 chars ending `#Shorts` + 2-line description | 3 | Description |
| LinkedIn | L | Hook question; short paragraphs; ● bullets; CTA + question | 6–8 | **First comment**, not the body |

Brand hashtags to rotate: `#فهمنا_تك #تحليل_البيانات #داتا #اكسل #مصر #DataAnalytics #DataAnalysis #Excel #LearnLive #FahemnaTech`.

## CTA

- One clear CTA per piece: follow, save, comment or share. Ask a question at the end to start comments.
- While the site shows test data: **no site links in captions**. Give the UTM link in the card for later.

## Codes and UTM

- Post code: `FT-<YYMMDD>-<letter>-<NN>`, one per platform (e.g. `FT-261129-I-01`, `FT-261129-T-01`).
- Link: `https://fahemnatech.com/ar?utm_source=<instagram|facebook|tiktok|youtube|linkedin>&utm_medium=social&utm_content=<code>`.
- Posts scheduled from Admin → Social get UTM tags automatically: give the clean link + code.

## Alt text

Plain Egyptian Arabic describing what the image shows, including its main words. One per carousel slide.

## Content card

Every piece gets `card.md` in its folder, using `references/card-template.md`. Copy blocks go in fenced
code blocks so they paste cleanly.

## Claims check (before handing over)

- No price, date, seat count, curriculum detail, instructor detail or testimonial unless it's confirmed (see `fahemnatech-brand`).
- No "job in X months", salaries, "guaranteed", or competitor comparisons.
- Feature facts must be correct (e.g. XLOOKUP needs Excel 2021 or Microsoft 365).
