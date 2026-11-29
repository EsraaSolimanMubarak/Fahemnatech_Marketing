# Voice-over scripts for Abdullah (series «غلطة بتكلّف»), drafts for the manager's pick

Voice: ElevenLabs v4 **Abdullah - Professional and Distinctive** (`ocqVw6LVSdCxCra4XhMH`). About 55–60 s each.
Same rules as the earlier Reels: the brand name is never spoken, each script ends with «تابعنا» and then the logo shows silently, and the English term appears on screen next to the Arabic one.

## 1 · «الـ VLOOKUP رجّعت ‎#N/A قدام المدير»

```
تقرير المرتبات لازم يتسلّم الساعة تلاتة… وفاضل اسم واحد بس.
كتبت VLOOKUP زي كل مرة… والنتيجة؟ إن إيه!
بصّيت في الشيت التاني: الاسم موجود! أحمد علي… مكتوب صح، بنفس الحروف. طب ليه مش لاقيه؟
السر في حاجة مش باينة: مسافة زيادة في آخر الاسم.
أحمد علي… ومعاها مسافة. بالنسبة للإكسل؟ ده اسم تاني خالص.
إزاي تكشفها؟ دالة لِن: الاسم المفروض تمن حروف… تلاقيه تسعة.
والحل؟ دالة تريم: بتشيل المسافات الزيادة من الكلام. نضّف العمود بيها… وجرّب تاني.
خلاص! الاسم ظهر… والتقرير اتسلّم في معاده.
الخلاصة: لو الـ VLOOKUP رجّعت إن إيه والاسم قدامك… شُك في المسافات الأول.
لو عايز تفهم أكتر… تابعنا.
```
**On screen:** a 3:00 clock counting down → `=VLOOKUP(...)` → **#N/A** in red → the two names side by side with the hidden space
highlighted (▯) → `=LEN(A2)` → 8 vs 9 → `=TRIM(A2)` → the name appears ✓ → the rule card → «تابعنا» → the logo.
**Facts:** an exact-match VLOOKUP treats "أحمد علي " (with a trailing space) as a different value, so it returns #N/A. LEN counts the
space (8 → 9). TRIM removes leading and trailing spaces and collapses repeated spaces into one. All correct.

## 5 · «الآيس كريم بيبيع تكييفات؟» (Correlation ≠ Causation)

```
مدير المبيعات جاي بفكرة عبقرية: بص على الداتا دي… كل ما مبيعات الآيس كريم بتزيد، مبيعات التكييفات بتزيد معاها!
يبقى نعمل عرض على الآيس كريم… والتكييفات هتتباع لوحدها!
فكرة حلوة؟ للأسف… لأ.
فعلًا الرقمين بيطلعوا وينزلوا مع بعض. ده اسمه ارتباط.
بس مين فيهم السبب في التاني؟ ولا واحد! فيه طرف تالت مستخبي… الحَر.
الصيف ييجي، الحر يزيد… الناس تشتري آيس كريم، وتشتري تكييفات. الاتنين نتيجة لنفس السبب.
وده الفرق بين الارتباط… والسببية.
يعني لو عملت العرض؟ هتبيع آيس كريم أكتر… بس التكييفات مش هتتحرك.
وفي الإكسل؟ دالة كوريل بتقيس الارتباط من سالب واحد لواحد… بس عمرها ما هتقولك مين السبب.
الخلاصة: قبل ما تبني قرار على رقمين ماشيين مع بعض… اسأل: فيه سبب تالت بيحركهم؟
لو عايز تفهم أكتر… تابعنا.
```
**On screen:** two lines rising together (🍦 and ❄️) → the manager's "offer" idea → «لأ» → «ارتباط (Correlation)» → a hidden third
card is revealed: ☀️ «الحَر» with arrows to both → «سببية (Causation)» → the offer: 🍦 up, ❄️ flat → `=CORREL(B2:B13,C2:C13)` = 0.9 →
the rule card → «تابعنا» → the logo.
**Facts:** a confounding variable (heat) drives both series. CORREL returns −1 to 1 and says nothing about cause. The numbers are an
illustration, not real sales data.
