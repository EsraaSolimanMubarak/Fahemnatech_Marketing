---
name: fahemnatech-content-workflow
description: End-to-end FahemnaTech marketing workflow (plan a calendar, pitch hooks or directions, produce a piece, check it, file it with a content card, update CALENDAR.md, commit) plus folder, code and approval conventions. Use when planning content, producing any calendar piece, reporting status, or starting a paid campaign.
---

# FahemnaTech content workflow

Skills to load along the way: `fahemnatech-brand` (always), `fahemnatech-social-copy` (all copy),
`fahemnatech-design` (stills), `fahemnatech-motion` (video).

## Where things live

| Path | What |
|---|---|
| `MARKETING-MANAGER-CLAUDE-PROMPT.md` | The original brief (pillars, channels, hard rules, phase 2) |
| `marketing-content/PLAN-YYYY-MM.md` | The approved calendar plan |
| `marketing-content/CALENDAR.md` | Running table: date, time (Cairo), platform, pillar, code, status |
| `marketing-content/SITE-FACTS.md` | Site snapshot (test data!) and the open questions |
| `marketing-content/YYYY-MM/<code>-<platform>-<slug>/` | One folder per piece: `card.md`, media, `source/`, empty `approved.txt` |
| `marketing-content/tools/` | `render-reel.mjs`, `sfx.mjs`, `templates/` |
| `img/`, `img/enhanced/` | Instructor photos (originals / cleaned-up versions) |

Folder name: use the first platform's code (usually the `I` code), e.g. `2026-11/FT-261129-I-01-reel-name-meaning`.

## Steps for one piece

1. **Read the plan row** (date, format, pillar, idea, build type, blockers). If a blocker is unresolved, stop and ask.
2. **Pitch before building:** 3 hook options for a Reel, or 4–5 directions for a brand-defining piece; recommend one.
   Wait for the pick unless the user says to go ahead (then use your recommendation and say so).
3. **Build** with the design or motion skill. Use only confirmed facts; mark gaps `[CONFIRM: …]`.
4. **Check:** facts, claims, Arabic proofreading, colours, logo, safe zones, copyright, rendered frames viewed.
   Write what you checked and what you could not check.
5. **File:** `card.md` (template in `fahemnatech-social-copy/references/card-template.md`), media, `source/`, empty `approved.txt`.
6. **Calendar:** add one row per platform code with status `draft`.
7. **Commit** on `marketing/content` with a clear message. **Do not push**; ask first.
8. **Report in English:** what was made, file paths, ready-to-paste captions (in Egyptian Arabic), decisions needed.

## Statuses

`draft` → `approved` (the user writes "approved" in `approved.txt`; then update `CALENDAR.md`) →
`scheduled` → `published` (the user tells you). Weekly report: count `draft` vs `approved` from `CALENDAR.md`.

## Rhythm and mix (current plan)

- 7 pieces a week: Reels Sun/Wed/Sat 20:30, carousels Tue 20:00 and Fri 14:00, LinkedIn Mon/Thu 10:00 (Cairo).
- Offer pieces ≤ 1 in 4. Rotate the pillars: Learn live, Build for real, Proof, Career, Behind the scenes, Offer.

## Never

- Publish, schedule, post, comment, reply or DM, or touch any ad account.
- Start paid campaigns before the owner writes **"start paid"**. Then follow section 10 of the brief: ask goal,
  budget (EGP), dates, audience limits and batch first; deliver the 3×3×2 test matrix, copy variants, specs, test plan and policy check.
- Change `src/`, `supabase/` or `api/`, or commit media or secrets.
