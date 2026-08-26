# Prophet Chronology Explorer
# مستكشف التسلسل الزمني النبوي

An interactive digital-humanities research platform for testing historical chronology, calendar models, seasonal evidence, and competing reconstructions of events in the life of Prophet Muhammad ﷺ.

منصة بحثية تفاعلية في الإنسانيات الرقمية لاختبار التسلسل التاريخي، ونماذج التقويم، والقرائن الموسمية، وإعادات البناء المختلفة لأحداث سيرة النبي محمد ﷺ.

> **Core rule / القاعدة الأساسية:** evidence, interpretation, calculation, and reconstruction are separate layers. A calculated civil date is never presented as if an early source stated it directly.
>
> **الدليل والتفسير والحساب وإعادة البناء طبقات منفصلة. ولا يُعرض التاريخ المدني المحسوب كما لو أن المصدر المبكر نص عليه مباشرة.**

---

## Research documentation / التوثيق البحثي

### Canonical source & fact register / السجل المعتمد للمصادر والحقائق

**[`docs/research-reference.md`](docs/research-reference.md)**

Contains, in English and Arabic:

يحتوي بالإنجليزية والعربية على:

- Qur'an 9:36–37 — twelve months and nasīʾ / القرآن 9:36–37 — الشهور والنسيء
- Qur'an 2:185 — Ramadan and revelation / القرآن 2:185 — رمضان ونزول القرآن
- Qur'an 5:3 + the Arafat reports / القرآن 5:3 مع روايات عرفة
- Sahih Muslim 1162e — Monday birth/revelation constraint / صحيح مسلم 1162هـ — قيد الاثنين للميلاد والوحي
- Sahih al-Bukhari 45 & 7268 — Arafat was Friday / صحيح البخاري 45 و7268 — عرفة يوم الجمعة
- Sahih al-Bukhari 4418 — Tabuk heat, ripe fruit, shade / صحيح البخاري 4418 — حر تبوك ونضج الثمار والظل
- Ibn Ishaq / Ibn Hisham / ابن إسحاق وابن هشام
- Al-Tabari / الطبري
- Al-Biruni / البيروني
- Mahmud Pasha al-Falaki / محمود باشا الفلكي
- Muhammad Hamidullah / محمد حميد الله
- A. Necati Akgür / أ. نجاتي أكغور
- Hideyuki Ioh / هيديوكي إيوه
- Robert H. van Gent / روبرت فان خنت
- Ibrahim Zein & Ahmed El-Wakil / إبراهيم زين وأحمد الوكيل
- Encyclopaedia Iranica / الموسوعة الإيرانية
- Lawrence I. Conrad / لورنس كونراد

The document records **what each source actually supports**, what is interpretation, and where scholarly opinions conflict.

يسجل الملف **ما الذي يثبته كل مصدر فعلاً**، وما هو تفسير، وأين تختلف آراء الباحثين.

### Fully documented calculations / الحسابات الموثقة بالكامل

**[`docs/calculations.md`](docs/calculations.md)**

Documents, in English and Arabic:

يوثق بالإنجليزية والعربية:

- mean synodic month and lunar year / متوسط الشهر الاقتراني والسنة القمرية؛
- solar/lunar annual drift / الانزلاق السنوي بين الشمس والقمر؛
- why seven leap months fit nineteen years mathematically / لماذا تناسب سبعة أشهر كبيسة 19 سنة رياضياً؛
- astronomical vs civil Islamic tabular epochs / الفرق بين العصر الجدولي الفلكي والمدني؛
- Hijri → JDN formula / معادلة الهجري إلى JDN؛
- JDN → Julian conversion / تحويل JDN إلى التاريخ اليولياني؛
- weekday calculation / حساب يوم الأسبوع؛
- seasonal approximation / التقريب الموسمي؛
- uncertainty categories / أنواع عدم اليقين؛
- compatibility-score rules / قواعد درجة التوافق؛
- worked examples for Farewell Hajj, Badr, Uhud, and the death-date problem / أمثلة تطبيقية لحجة الوداع وبدر وأحد ومشكلة تاريخ الوفاة.

---

## Important audited conclusions / أهم نتائج التدقيق

### Strong textual anchors / مراسٍ نصية قوية

- **Birth weekday:** Monday, from Sahih Muslim 1162e. / **يوم الميلاد:** الاثنين، من صحيح مسلم 1162هـ.
- **Revelation weekday constraint:** Monday in the same Muslim report. / **قيد يوم الوحي:** الاثنين في الرواية نفسها.
- **Farewell Hajj / Arafat:** Friday, from Sahih al-Bukhari 45/7268. / **حجة الوداع / عرفة:** الجمعة، من صحيح البخاري 45/7268.
- **Tabuk:** severe heat, ripe fruit, and desirable shade are explicit in Bukhari 4418. / **تبوك:** الحر الشديد ونضج الثمار وجاذبية الظل مذكورة صراحة في البخاري 4418.

### Dates that must remain model-dependent / تواريخ يجب أن تبقى مرتبطة بالنموذج

- Birth: 569/570/571 CE alternatives. / الميلاد: بدائل 569/570/571م.
- Exact Hijrah civil date. / التاريخ المدني الدقيق للهجرة.
- Badr civil date. / التاريخ المدني لبدر.
- Khandaq civil date. / التاريخ المدني للخندق.
- Tabuk civil date. / التاريخ المدني لتبوك.
- Exact numbered day of death in Rabiʿ I 11 AH. / رقم يوم الوفاة في ربيع الأول 11هـ.

### Key calculation checks / اختبارات حسابية رئيسية

Under the **astronomical tabular Islamic epoch** (1 Muharram 1 AH = Thursday 15 July 622 Julian):

ضمن **العصر الهجري الجدولي الفلكي** (1 محرم 1هـ = الخميس 15 يوليو 622 يولياني):

```text
9 Dhu al-Hijjah 10 AH → Friday 6 March 632 Julian
17 Ramadan 2 AH      → Monday 12 March 624 Julian
12 Rabi I 11 AH      → Saturday 6 June 632 Julian
```

This is important because it shows both **fits** and **conflicts** with transmitted weekdays. The software must expose those conflicts instead of hiding them.

وهذا مهم لأنه يظهر **التوافقات والتعارضات** مع أيام الأسبوع المنقولة، ويجب على البرنامج إظهارها لا إخفاؤها.

---

## Application / التطبيق

### Stack / التقنيات

- Next.js + TypeScript
- React
- D3/data visualization direction
- Vitest
- Structured research data
- Arabic RTL + English LTR

### Current routes / الصفحات الحالية

- `/` — research dashboard / لوحة البحث
- `/timeline` — interactive chronology / الخط الزمني التفاعلي
- `/calendar` — calendar simulator / محاكي التقويم
- `/models` — hypothesis comparison / مقارنة الفرضيات
- `/evidence` — evidence library / مكتبة الأدلة
- `/sources` — source catalogue / سجل المصادر

---

## Research principles / مبادئ البحث

1. **Do not optimize for a preferred answer.** / **لا نبني النظام للوصول إلى نتيجة مسبقة.**
2. **Keep contradictory sources visible.** / **تبقى المصادر المتعارضة ظاهرة.**
3. **Never equate a compatibility score with historical probability.** / **درجة التوافق ليست احتمالاً لصحة تاريخية.**
4. **Every exact date must declare its calendar model and civil calendar.** / **كل تاريخ دقيق يجب أن يذكر نموذج التقويم ونوع التاريخ المدني.**
5. **Generic nasīʾ simulation must not manufacture an exact CE date without a defined intercalation phase.** / **لا يجوز لنموذج النسيء العام اختلاق تاريخ ميلادي دقيق دون تحديد طور الكبس.**
6. **Seasonal evidence is supporting evidence, not standalone proof.** / **القرائن الموسمية أدلة مساعدة وليست براهين مستقلة.**
7. **Month-name etymology is evidence, not proof of permanent seasonal fixation.** / **دلالة أسماء الشهور قرينة وليست دليلاً على ثباتها الدائم في الفصول.**

---

## Run locally / التشغيل المحلي

```bash
npm install
npm run dev
```

Quality checks / اختبارات الجودة:

```bash
npm test
npm run lint
npm run build
```

---

## Status / الحالة

The project is a **research instrument**, not a declaration of a final birth date. Its purpose is to make every assumption auditable and to show which historical model best fits which set of constraints.

المشروع **أداة بحث** وليس إعلاناً لتاريخ ميلاد نهائي. الغرض منه جعل كل افتراض قابلاً للتدقيق وإظهار أي نموذج تاريخي ينسجم بصورة أفضل مع مجموعة معينة من القيود.
