# Calendar Calculations / توثيق الحسابات التقويمية

This document defines every numerical convention used by **Prophet Chronology Explorer**. Calculations are reproducible and are kept separate from historical claims.

يوثق هذا الملف جميع الثوابت والمعادلات والافتراضات الحسابية في **Prophet Chronology Explorer**. الحساب قابل لإعادة الإنتاج، ويظل منفصلاً عن الادعاء التاريخي.

---

# 1. Fundamental astronomical values / القيم الفلكية الأساسية

We use the following mean values for explanatory and simulation purposes:

نستخدم القيم المتوسطة التالية للشرح والمحاكاة:

```text
Mean synodic month / متوسط الشهر الاقتراني
M = 29.530588853 days

Mean 12-month lunar year / متوسط السنة القمرية ذات 12 شهراً
L = 12 × M
  = 354.367066236 days

Mean tropical solar year / متوسط السنة الشمسية المدارية
S = 365.24219 days

Annual drift / الانزلاق السنوي
D = S − L
  = 10.875123764 days/year
```

Therefore a pure lunar month moves about **10.875 days earlier** in the solar seasonal cycle each year.

لذلك يتحرك الشهر القمري الصرف نحو **10.875 يوم أبكر** في الدورة الموسمية الشمسية كل سنة.

After three years:

بعد ثلاث سنوات:

```text
3D = 32.625371292 days
```

That is slightly more than one mean lunar month.

وهذا يزيد قليلاً على شهر قمري متوسط واحد.

---

# 2. Why seven leap months fit nineteen solar years / لماذا تناسب سبعة أشهر كبيسة دورة 19 سنة

This is a **mathematical observation**, not proof that Mecca historically used this exact phase or cycle.

هذه **ملاحظة رياضية** وليست إثباتاً أن مكة استخدمت تاريخياً الدورة نفسها أو الطور نفسه.

```text
Difference accumulated in 19 years:
19 × D = 206.627351516 days

Equivalent mean lunar months:
206.627351516 / 29.530588853
= 6.99706 months
≈ 7 months
```

So a lunisolar calendar can keep lunar months near the solar seasons by inserting approximately seven leap months in nineteen years.

لذلك يستطيع تقويم قمري شمسي المحافظة على قرب الشهور من المواسم بإضافة نحو سبعة أشهر كبيسة خلال تسع عشرة سنة.

**Important:** knowing that 7/19 works mathematically does **not** tell us:

**مهم:** نجاح 7/19 رياضياً لا يحدد لنا:

- which historical years were leap years / أي السنوات التاريخية كانت كبيسة؛
- where the extra month was inserted / موضع الشهر المضاف؛
- whether the same rule operated throughout Mecca and Medina / هل طُبق النظام نفسه في مكة والمدينة؛
- whether the first ten Hijri years used intercalation / هل استمر الكبس في السنوات العشر الأولى للهجرة.

These are historical questions, not arithmetic ones.

هذه مسائل تاريخية وليست مسائل حسابية.

---

# 3. Pure lunar/tabular Islamic calculation / الحساب الهجري القمري الجدولي

## 3.1 Epoch convention / اصطلاح بداية العصر

The project explicitly distinguishes two common computed epochs:

يميز المشروع صراحة بين نقطتي بداية حسابيتين شائعتين:

### Astronomical tabular epoch / العصر الجدولي الفلكي

```text
1 Muharram 1 AH
= Thursday 15 July 622 Julian
= JDN 1948439
```

### Civil tabular epoch / العصر الجدولي المدني

```text
1 Muharram 1 AH
= Friday 16 July 622 Julian
= astronomical epoch + 1 day
```

Neither epoch should be confused with the **actual Hijrah journey**, which occurred later in the year.

ولا ينبغي الخلط بين هاتين النقطتين الحسابيتين وبين **حدث الهجرة الفعلي** الذي وقع لاحقاً خلال السنة.

---

## 3.2 Islamic date to Julian Day Number / تحويل التاريخ الهجري إلى رقم اليوم اليولياني

For the astronomical tabular model:

في النموذج الجدولي الفلكي:

```text
JDN = day
    + ceil(29.5 × (month − 1))
    + 354 × (year − 1)
    + floor((3 + 11 × year) / 30)
    + epoch
    − 1

where epoch = 1948439
```

The leap-year term distributes 11 extra days across each 30-year arithmetic cycle.

يُوزع حد السنوات الكبيسة أحد عشر يوماً إضافياً على دورة حسابية طولها ثلاثون سنة.

**Scope:** this formula creates a **computed tabular calendar**. It does not reproduce actual historical crescent sightings and does not reconstruct pre-Islamic nasīʾ.

**النطاق:** تنتج هذه المعادلة **تقويماً حسابياً جدولياً**، ولا تعيد رؤية الهلال التاريخية ولا تعيد بناء النسيء الجاهلي.

---

# 4. Julian Day Number to Julian civil date / تحويل JDN إلى التاريخ اليولياني

The implementation uses the integer Julian-calendar conversion:

يستخدم التطبيق خوارزمية التحويل الصحيحة للتقويم اليولياني:

```text
c = JDN + 32082
d = floor((4c + 3) / 1461)
e = c − floor(1461d / 4)
m = floor((5e + 2) / 153)

day   = e − floor((153m + 2) / 5) + 1
month = m + 3 − 12 × floor(m / 10)
year  = d − 4800 + floor(m / 10)
```

Dates before the Gregorian reform are displayed as **Julian** unless explicitly labelled otherwise.

كل تاريخ مدني قبل الإصلاح الغريغوري يُعرض على أنه **يولياني** ما لم يُذكر خلاف ذلك صراحة.

This prevents a common error: silently mixing proleptic Gregorian dates with Julian dates.

وهذا يمنع خطأ شائعاً: خلط التاريخ الغريغوري الاستباقي بالتاريخ اليولياني دون بيان.

---

# 5. Weekday calculation / حساب يوم الأسبوع

For integer JDN values used by the application:

بالنسبة لقيم JDN الصحيحة المستخدمة في التطبيق:

```text
weekdayIndex = JDN mod 7

0 Monday    / الاثنين
1 Tuesday   / الثلاثاء
2 Wednesday / الأربعاء
3 Thursday  / الخميس
4 Friday    / الجمعة
5 Saturday  / السبت
6 Sunday    / الأحد
```

This convention can be regression-tested using known dates.

يمكن التحقق من هذه القاعدة باختبارات تواريخ معروفة.

---

# 6. Worked example A — Farewell Hajj / مثال تطبيقي أ — حجة الوداع

Input:

المدخل:

```text
9 Dhu al-Hijjah 10 AH
9 ذو الحجة 10 هـ
```

Astronomical tabular calculation:

الحساب الجدولي الفلكي:

```text
JDN = 1951961
weekday = Friday
Julian date = 6 March 632
```

Therefore:

إذن:

```text
9 Dhu al-Hijjah 10 AH
→ Friday 6 March 632 Julian
```

This is significant because Sahih al-Bukhari independently transmits **Friday** for the Day of ʿArafat.

وتبرز أهمية النتيجة لأن صحيح البخاري ينقل بصورة مستقلة أن يوم عرفة كان **الجمعة**.

**Status:** strong model fit. The hadith supplies “Friday”; the formula supplies “6 March 632 Julian.”

**الحالة:** توافق قوي للنموذج. الحديث يعطي «الجمعة»، والمعادلة هي التي تعطي «6 مارس 632 يولياني».

---

# 7. Worked example B — Badr conflict / مثال تطبيقي ب — تعارض بدر

Input:

```text
17 Ramadan 2 AH
17 رمضان 2 هـ
```

Astronomical tabular result:

```text
JDN = 1949045
weekday = Monday
Julian date = 12 March 624
```

Civil-tabular epoch (+1 day) gives:

```text
Tuesday 13 March 624 Julian
```

But important early chronology reports associate Badr with **Friday**.

لكن روايات زمنية مبكرة مهمة تربط بدر بـ **يوم الجمعة**.

This mismatch must not be “fixed” by silently changing the historical source or the formula. It is exactly the kind of discrepancy the project is designed to expose.

لا يجوز «حل» هذا التعارض بتغيير الرواية أو المعادلة دون بيان؛ بل هو من صميم المشكلات التي صُمم المشروع لإظهارها.

Hamidullah's intercalation reconstruction instead proposes:

تقترح إعادة بناء حميد الله المكبوسة بدلاً من ذلك:

```text
Friday 18 November 623 Julian
```

That result belongs to **Hamidullah's model**, not to the generic lunar formula.

وهذه النتيجة تخص **نموذج حميد الله** ولا تخص الحساب القمري العام.

---

# 8. Worked example C — Uhud and epoch sensitivity / مثال تطبيقي ج — أُحد وحساسية نقطة البداية

Input:

```text
7 Shawwal 3 AH
7 شوال 3 هـ
```

Astronomical tabular epoch:

```text
Friday 22 March 625 Julian
```

Civil tabular epoch (+1 day):

```text
Saturday 23 March 625 Julian
```

A Saturday is widely transmitted for Uhud, so this example demonstrates that a one-day epoch/observational choice matters.

وتشتهر رواية السبت في أُحد، ولذلك يوضح هذا المثال أن فرق يوم واحد في نقطة البداية/الرؤية مؤثر فعلاً.

It does **not** prove that the civil tabular epoch was the actual observed calendar used in Medina.

لكنه لا يثبت أن العصر الجدولي المدني كان هو التقويم الرصدي الفعلي في المدينة.

---

# 9. Worked example D — death-date problem / مثال تطبيقي د — مشكلة تاريخ الوفاة

The strong historical constraints are:

القيود التاريخية الأقوى:

```text
Monday
Rabi I
11 AH
```

The exact numbered day is disputed.

أما رقم اليوم من الشهر فمختلف فيه.

Using the astronomical tabular epoch:

```text
12 Rabi I 11 AH
→ Saturday 6 June 632 Julian
```

Using the civil epoch:

```text
12 Rabi I 11 AH
→ Sunday 7 June 632 Julian
```

Thus **12 Rabi I + Monday** is not reproduced by either standard tabular epoch.

وبذلك فإن الجمع بين **12 ربيع الأول + الاثنين** لا ينتج من أي من العصرين الجدوليين القياسيين.

Monday 8 June 632 Julian corresponds to approximately:

ويقابل الاثنين 8 يونيو 632 يولياني تقريباً:

```text
14 Rabi I 11 AH under the astronomical tabular epoch
13 Rabi I 11 AH under the civil tabular epoch
```

Therefore the application must display the death date as **disputed**, not as an exact 12 Rabi I = 8 June equation.

ولهذا يجب أن يعرض التطبيق تاريخ الوفاة على أنه **موضع خلاف**، لا أن يساوي تلقائياً 12 ربيع الأول بـ8 يونيو.

---

# 10. Birth weekday checks / التحقق من يوم الأسبوع لمرشحي الميلاد

Two important candidates discussed in the project can be checked independently at the weekday level:

يمكن التحقق مستقلاً من يوم الأسبوع لمرشحين مهمين ناقشناهما:

```text
20 April 571 Julian → Monday
17 June 569 Julian  → Monday
```

This means the Monday hadith alone cannot choose between them.

وهذا يعني أن حديث الاثنين وحده لا يستطيع الترجيح بينهما.

The difference lies in the historical/calendar model used to map Rabiʿ I and the Year of the Elephant to an absolute civil year.

والفارق يأتي من النموذج التاريخي/التقويمي المستخدم لربط ربيع الأول وعام الفيل بسنة مدنية مطلقة.

---

# 11. Seasonal calculation / الحساب الموسمي

For visualization, the year is divided approximately by solar day:

لأغراض العرض المرئي تُقسم السنة تقريبياً بحسب رقم اليوم الشمسي:

```text
Winter / الشتاء: day < 80 or day >= 355
Spring / الربيع: 80 <= day < 172
Summer / الصيف: 172 <= day < 266
Autumn / الخريف: 266 <= day < 355
```

This is a visualization approximation, not a local climatological model for Mecca, Medina, or Tabuk.

هذا تقسيم تقريبي للعرض، وليس نموذجاً مناخياً محلياً لمكة أو المدينة أو تبوك.

Future versions should distinguish:

يجب أن تميز الإصدارات اللاحقة بين:

- astronomical season / الفصل الفلكي؛
- local temperature regime / النظام الحراري المحلي؛
- rainfall/agricultural season / موسم المطر والزراعة؛
- fruit harvest periods / أوقات نضج الثمار؛
- source-described conditions / الظروف التي يصفها المصدر.

---

# 12. Month drift simulation / محاكاة انزلاق الشهور

For a pure lunar model, the approximate solar position of the same lunar month in successive solar years is:

في النموذج القمري الصرف يكون الموضع الشمسي التقريبي للشهر نفسه في السنوات المتتالية:

```text
position(n) = normalize(anchor − n × 10.875123764)
```

For an illustrative 19-year lunisolar model, a 29.530588853-day leap month is added in seven cycle years.

وفي نموذج قمري شمسي توضيحي من 19 سنة، يضاف شهر بطول 29.530588853 يوماً في سبع سنوات من الدورة.

**Critical rule:** the generic “nasīʾ model” must **not** output an exact historical CE date unless a named reconstruction defines:

**قاعدة حاسمة:** يجب ألا ينتج «نموذج النسيء العام» تاريخاً ميلادياً دقيقاً ما لم تحدد إعادة بناء مسماة:

1. the cycle phase / طور الدورة؛
2. leap years / سنوات الكبس؛
3. leap-month placement / موضع الشهر الكبيس؛
4. epoch / نقطة البداية؛
5. whether observation changes month start / أثر الرؤية على بداية الشهر.

This rule prevents false precision.

هذه القاعدة تمنع الدقة الزائفة.

---

# 13. Uncertainty model / نموذج عدم اليقين

The application must keep separate uncertainty categories:

يجب أن يفصل التطبيق بين أنواع عدم اليقين التالية:

### Observation uncertainty / عدم يقين الرؤية
Usually around ±1 day for a computed lunar month start; local weather and visibility can matter.

عادةً نحو ±1 يوم بالنسبة لبداية شهر محسوبة، مع تأثير الطقس وإمكان الرؤية.

### Transmission uncertainty / عدم يقين الرواية
Different early reports may give different numbered days, years, or event boundaries.

قد تعطي الروايات المبكرة أرقام أيام أو سنوات أو حدود أحداث مختلفة.

### Model uncertainty / عدم يقين النموذج
Intercalation can move an event by a whole lunar month or more relative to a pure-lunar correspondence.

قد ينقل افتراض الكبس الحدث شهراً قمرياً كاملاً أو أكثر مقارنة بالمطابقة القمرية الصرفة.

### Calendar-style uncertainty / عدم يقين نوع التاريخ المدني
Julian and proleptic Gregorian labels must not be mixed.

يجب عدم خلط التسمية اليوليانية بالغريغورية الاستباقية.

---

# 14. Compatibility scoring / حساب درجة التوافق

A score is **not probability of historical truth**.

الدرجة **ليست احتمالاً رياضياً لصحة الحدث تاريخياً**.

Recommended scoring structure:

البنية المقترحة للتقييم:

```text
criterionScore = evidenceFit × sourceWeight × modelSpecificity

weightedTotal = Σ(criterionScore × criterionWeight) / Σ(criterionWeight)
```

Where each criterion must expose:

ويجب أن يعرض كل معيار:

- source claim / دعوى المصدر؛
- expected constraint / القيد المتوقع؛
- model output / ناتج النموذج؛
- match, conflict, or unknown / توافق أو تعارض أو مجهول؛
- weight justification / مبرر الوزن.

An unknown must never be silently scored as a match.

ولا يجوز احتساب المجهول كتوافق ضمني.

---

# 15. Reproducibility checklist / قائمة إعادة الإنتاج

Before accepting any exact date into the UI, record:

قبل اعتماد أي تاريخ دقيق في الواجهة يجب تسجيل:

```text
Historical source / المصدر التاريخي
Hijri date as transmitted / التاريخ الهجري المنقول
Weekday as transmitted / يوم الأسبوع المنقول
Calendar model / نموذج التقويم
Epoch / نقطة البداية
Intercalation rule / قاعدة الكبس
Crescent rule / قاعدة الهلال
Civil calendar (Julian/Gregorian) / نوع التاريخ المدني
Formula version / إصدار المعادلة
Computed JDN / رقم JDN المحسوب
Computed weekday / يوم الأسبوع المحسوب
Computed civil date / التاريخ المدني المحسوب
Conflict notes / ملاحظات التعارض
```

This is the minimum audit trail for a research-grade chronology tool.

وهذا هو الحد الأدنى لمسار التدقيق المطلوب لأداة كرونولوجيا بحثية.
