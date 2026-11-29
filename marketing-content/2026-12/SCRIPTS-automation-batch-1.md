# Automation series: voice-over scripts (one idea at a time)

Voice: ElevenLabs v4 **Abdullah** (`ocqVw6LVSdCxCra4XhMH`). About 55 s. The brand name is never spoken; the script ends «تابعنا», then the logo shows silently.
English terms appear on screen next to the Arabic. Tool names are spelled the way they sound in the voice-over (باور كويري / جيت داتا / فروم فولدر / ريفريش)
so the TTS says them correctly; on screen they're in English.

## A1 · «ساعتين كل يوم… بقوا ضغطة Refresh» (Power Query → Get Data → From Folder), picked first

Why this one first: it's the most common daily pain, Power Query is in the diploma, and the before/after is easy to see.

```
كل يوم الصبح، كريم بيستلم عشر ملفات إكسل من عشر فروع.
بيفتح كل ملف… كوبي… بيست… في ملف واحد. ساعتين كل يوم! يعني في الشهر… حوالي أربعين ساعة شغل.
لحد ما عرف إن الإكسل فيه أداة اسمها باور كويري.
أول مرة بس: حط الملفات كلها في فولدر واحد. ومن تبويب داتا، اختار جيت داتا… فروم فولدر.
باور كويري بيقرا كل الملفات اللي في الفولدر… ويجمعهم في جدول واحد. وكمان بينضّف: يشيل الصفوف الفاضية، ويظبط التواريخ.
وتاني يوم؟ كريم بيرمي ملفات النهارده في نفس الفولدر… ويدوس ريفريش.
وخلاص! الجدول اتحدّث لوحده… في أقل من دقيقة.
بس خلي بالك: الملفات لازم تكون بنفس الشكل… نفس الأعمدة ونفس الأسماء.
الخلاصة: أي حاجة بتعملها كل يوم بنفس الخطوات… اعملها مرة في باور كويري، وخلّي الريفريش يكمّل.
لو عايز تفهم أكتر… تابعنا.
```

**On screen:**
1. Hook (frame 0): «ساعتين كل يوم… بقوا ضغطة Refresh!» plus a ⏱ 2:00:00 timer.
2. Ten Excel file icons fly in one by one; a copy/paste loop; a counter for hours a day, then «≈ 40 ساعة في الشهر».
3. «Power Query»: the files go into a 📁 folder, then the ribbon path «Data › Get Data › From Folder» lights up step by step.
4. The files are combined into one table; empty rows disappear and dates are fixed (ticks).
5. The next day, new files drop into the folder, then a big **Refresh** button is pressed, and the table updates with a ⏱ «< 1 دقيقة» label.
6. A warning card «نفس الأعمدة ونفس الأسماء ⚠️».
7. The summary card, then «تابعنا», then the logo.

**Facts:**
- Excel → Data → Get Data → From File → From Folder → Combine & Transform is the real menu path.
- Refresh All reloads every file in the folder.
- The files must have the same structure.
- 2 h × ~20 working days ≈ 40 h a month (an illustration; Karim is a made-up example).

## Next in the queue (one at a time, on request)

- A2 · «التقرير بيتبعت لوحده الساعة 9»: Power Automate (`[CONFIRM]` whether it's in the course).
- A3 · «100 ملف في 10 ثواني»: Python pandas.
- A4 · «الداشبورد اللي بتحدّث نفسها»: Power BI scheduled refresh.
- A5 · «سجّل خطواتك مرة»: Record Macro (`[CONFIRM]`).
- A6 · «خلّي الـ AI يكتبلك المعادلة… بس راجعها»: AI/Copilot.

## A3 · «100 ملف Excel… في أقل من دقيقة» (Python pandas), draft for approval

```
آخر الشهر… سارة عندها مية ملف إكسل. واحد لكل فرع.
والمطلوب: ملف واحد فيه كل الفروع، قبل اجتماع بكرة الصبح.
لو هتفتحهم واحد واحد… ده يوم شغل كامل، وأكيد هتغلط في ملف ولا اتنين.
بس سارة كتبت أربع سطور بايثون.
السطر الأول: بتنادي مكتبة باندس… أشهر مكتبة لتحليل البيانات.
التاني: جلوب بتجيب أسماء كل ملفات الإكسل اللي في الفولدر… مية ملف في سطر واحد.
التالت: بتقرا كل ملف، وبتلزقهم تحت بعض بدالة كونكات.
والرابع: بتحفظ النتيجة في ملف إكسل جديد.
ضغطت رن… وفي أقل من دقيقة: مية ملف بقوا ملف واحد.
والشهر الجاي؟ نفس الأربع سطور… من غير ما تغيّر حرف.
الخلاصة: لما الملفات تبقى بالعشرات أو بالمية… سطور بايثون قليلة بتوفّر عليك يوم كامل.
لو عايز تفهم أكتر… تابعنا.
```

**Code on screen (typed line by line, each line lit up as the voice explains it):**
```python
import pandas as pd, glob
files = glob.glob("branches/*.xlsx")
df = pd.concat(pd.read_excel(f) for f in files)
df.to_excel("all_branches.xlsx", index=False)
```
**Facts:** this code runs as written (it needs pandas and openpyxl installed). glob lists the files and concat stacks the
DataFrames. «أقل من دقيقة» is stated conservatively, since speed depends on file size. Sara and the 100 files are an illustration.
**On screen:** 100 file icons (a 10×10 grid) → «⏳ يوم شغل كامل» → the code editor, typed line by line → ▶ Run → the files fly
into one `all_branches.xlsx` → «✓ < 1 دقيقة» → the summary card → «تابعنا» → the logo.
