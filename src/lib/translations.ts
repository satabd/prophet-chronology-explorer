import type { ResearchEvent, ResearchSource } from "./research";

export const eventArabic: Record<string, { short: string; date: string; hijri: string }> = {
  "birth-569": { short: "الميلاد · 569م", date: "مرشح 569م", hijri: "ربيع الأول / فرضية الكبس" },
  "birth-571": { short: "الميلاد · 571م", date: "مرشح 571م", hijri: "ربيع الأول / عام الفيل" },
  revelation: { short: "بدء الوحي", date: "نحو 610م", hijri: "رمضان، قبل الهجرة" },
  hijrah: { short: "الهجرة", date: "622م", hijri: "ربيع الأول، 1هـ" },
  badr: { short: "بدر", date: "624م", hijri: "رمضان، 2هـ" },
  uhud: { short: "أُحد", date: "625م", hijri: "شوال، 3هـ" },
  khandaq: { short: "الخندق", date: "627م", hijri: "شوال، 5هـ" },
  tabuk: { short: "تبوك", date: "630م", hijri: "رجب، 9هـ" },
  "farewell-hajj": { short: "حجة الوداع", date: "632م", hijri: "ذو الحجة، 10هـ" },
  death: { short: "الوفاة", date: "632م", hijri: "ربيع الأول، 11هـ" },
};

export const sourceArabic: Record<string, { title: string; category: string; note: string }> = {
  "quran-9-36-37": { title: "القرآن الكريم 9: 36–37", category: "نص أولي", note: "إثبات عدد الشهور وتحريم النسيء، مع اختلاف تفسير آليته." },
  "muslim-monday": { title: "صحيح مسلم — رواية صيام الاثنين", category: "حديث", note: "تذكر الاثنين يومًا للميلاد والوحي، ولا تحدد سنة مدنية." },
  "ibn-hisham": { title: "ابن هشام — السيرة النبوية", category: "سيرة", note: "يحفظ التسلسل المبكر ورواية عام الفيل." },
  tabari: { title: "الطبري — التاريخ", category: "تاريخ", note: "ينقل روايات زمنية متنافسة بدل تاريخ واحد غير مختلف فيه." },
  "bukhari-hajj": { title: "صحيح البخاري — روايات حجة الوداع", category: "حديث", note: "توفر مراسي لأيام الأسبوع وتسلسل المناسك في سنة 10هـ." },
  biruni: { title: "البيروني — الآثار الباقية", category: "تقويم", note: "دراسة مقارنة كلاسيكية للتقاويم والكبس." },
  hamidullah: { title: "محمد حميد الله — إعادة بناء التقويم", category: "دراسة حديثة", note: "اقتراح إعادة بناء حديث يُعرض كفرضية لا كإجماع." },
  ioh: { title: "هيديوكي إيوه — التقويم المكي قبل الإسلام", category: "دراسة حديثة", note: "تحليل حديث للقراءات المتنافسة للتقويم المكي." },
};

export function eventText(event: ResearchEvent, arabic: boolean) {
  return arabic ? eventArabic[event.id] : { short: event.shortName, date: event.dateLabel, hijri: event.hijriLabel };
}

export function sourceText(source: ResearchSource, arabic: boolean) {
  return arabic ? sourceArabic[source.id] : { title: source.title, category: source.category, note: source.note };
}
