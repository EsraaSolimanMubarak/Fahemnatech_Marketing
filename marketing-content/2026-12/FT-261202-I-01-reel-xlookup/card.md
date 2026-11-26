# Reel #4: Still using VLOOKUP? XLOOKUP in 15 seconds

- **Codes:** FT-261202-I-01 · FT-261202-F-01 · FT-261202-T-01 · FT-261202-Y-01
- **Post:** Wed 2 Dec 2026, 20:30 Cairo · IG Reels, FB Reels, TikTok, YT Shorts
- **Pillar:** Learn live · **Goal:** reach + saves · **Build:** animated (A)
- **Length:** ~20 s
- **Status:** HOOK OPTIONS, waiting for a choice

## Hook options (first 2 seconds)

| | On-screen text | Voice-over (Egyptian Arabic) | Visual |
|---|---|---|---|
| **A** | «لسه بتستخدم VLOOKUP؟» | لسه بتستخدم VLOOKUP؟ | `=VLOOKUP(...)` typed in a formula bar; a volt ✕ slams over it. |
| **B ★** | «زوّدت عمود… والأرقام باظت؟» | زوّدت عمود واحد… والأرقام كلها اتغيرت؟ | A small table with a VLOOKUP result. A new column slides in, and the result cells flip to the wrong values, flashing red. |
| **C** | «فورمولا واحدة بدل 3» | فورمولا واحدة بتعمل شغل تلاتة. | VLOOKUP, HLOOKUP and INDEX/MATCH drop in as three cards, then merge into one XLOOKUP card. |

**Recommendation: B.** It shows a real bug people have hit (VLOOKUP's fixed column number
breaks when you insert a column) instead of just telling them to switch. A is the most
overused hook in Excel content, and C makes a claim that needs explaining.

**Flow with B:** the broken result → "المشكلة إن VLOOKUP بيعد الأعمدة برقم ثابت" → the same lookup
with `=XLOOKUP(lookup, lookup_array, return_array)`, then a column is inserted and nothing breaks
✓ → bonus in one line: it can search left too, and has an "if not found" value → CTA «احفظ الريل
ده» → loop to the table.

**Fact to show on screen:** XLOOKUP needs **Excel 2021 or Microsoft 365**. It is not in Excel 2016/2019.
I'll put a small note on screen so it isn't misleading. All data in the table is invented
sample data (product names and prices), drawn by me.
