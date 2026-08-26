# Decision 002: Hypothesis Scoring

## Purpose

The explorer compares historical reconstruction models. It does not prove a single answer.

## Scoring principles

Each hypothesis is evaluated using weighted criteria:

- historical anchors
- weekday consistency
- calendar assumptions
- seasonal compatibility
- source confidence

The output represents model compatibility, not certainty.

## Auditability gate

A numeric compatibility score is shown only when at least half of the configured criterion weight has an explicit, auditable result. Every criterion records the source claim, model output, match/conflict/unknown status, weight, and justification. Unknown criteria have a null value and contribute no positive fit.

Static candidate profiles and hand-authored percentages are prohibited. If age, seasonal, or Hijrah calculations have not been implemented from source-linked inputs, the interface displays **not yet scored** rather than estimating a number.

## بوابة قابلية التدقيق

لا تظهر درجة توافق رقمية إلا إذا كانت نصف أوزان المعايير على الأقل مبنية على نتائج صريحة قابلة للتدقيق. ويسجل كل معيار دعوى المصدر، وناتج النموذج، وحالة التوافق أو التعارض أو الجهل، والوزن، ومبرره. وتبقى قيمة المعيار المجهول فارغة ولا تمنح توافقًا إيجابيًا.

يُمنع استخدام ملفات رقمية ثابتة للمرشحين أو نسب مكتوبة يدويًا. وإذا لم تُنفذ حسابات العمر أو الموسم أو الهجرة من مدخلات مرتبطة بالمصادر، تعرض الواجهة **لم تُحسب بعد** بدل اختلاق رقم.
