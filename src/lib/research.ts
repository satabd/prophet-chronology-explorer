export type Confidence = "high" | "medium" | "low";
export type ModelId = "lunar-only" | "nasi-intercalated" | "all";

export interface ResearchSource {
  id: string;
  title: string;
  category: "primary" | "hadith" | "sira" | "chronology" | "modern-study";
  note: string;
}

export interface ResearchEvent {
  id: string;
  shortName: string;
  name: string;
  nameAr: string;
  year: number;
  dateLabel: string;
  hijriLabel: string;
  confidence: Confidence;
  models: ModelId[];
  sourceIds: string[];
  summary: string;
  summaryAr: string;
  score: number;
}

export interface EvidenceNode {
  id: string;
  label: string;
  kind: "event" | "source" | "model";
}

export interface EvidenceEdge {
  from: string;
  to: string;
  relation: string;
}

const sources: ResearchSource[] = [
  { id: "quran-9-36-37", title: "Qur'an 9:36–37", category: "primary", note: "Twelve months and the prohibition of nasīʾ; interpretations of the mechanism differ." },
  { id: "muslim-monday", title: "Sahih Muslim — Monday fasting report", category: "hadith", note: "Reports Monday as the day of birth and revelation; it does not supply a civil year." },
  { id: "ibn-hisham", title: "Ibn Hisham, al-Sirah al-Nabawiyyah", category: "sira", note: "Preserves early sira chronology, including the Year of the Elephant tradition." },
  { id: "tabari", title: "Al-Tabari, History", category: "chronology", note: "Records competing chronological reports rather than one uncontested date." },
  { id: "bukhari-hajj", title: "Sahih al-Bukhari — Farewell Pilgrimage reports", category: "hadith", note: "Provides weekday and ritual-sequence anchors for 10 AH." },
  { id: "biruni", title: "Al-Biruni, The Chronology of Ancient Nations", category: "chronology", note: "Classical comparative discussion of calendars and intercalation." },
  { id: "hamidullah", title: "Muhammad Hamidullah — calendar reconstruction", category: "modern-study", note: "A modern reconstruction proposal; represented as a hypothesis, not consensus." },
  { id: "ioh", title: "Hideyuki Ioh — pre-Islamic Meccan calendar study", category: "modern-study", note: "Modern analysis of competing readings of the pre-Islamic calendar." },
];

const commonEvents: ResearchEvent[] = [
  { id: "revelation", shortName: "Revelation", name: "First Revelation", nameAr: "بدء الوحي", year: 610, dateLabel: "c. 610 CE", hijriLabel: "Ramadan, before Hijrah", confidence: "medium", models: ["all"], sourceIds: ["ibn-hisham", "muslim-monday"], summary: "The year is inferred from age traditions and later chronology; the exact night and civil date remain model-dependent.", summaryAr: "تُستنتج السنة من روايات العمر والتسلسل اللاحق، بينما يبقى اليوم المدني تابعًا للنموذج.", score: 76 },
  { id: "hijrah", shortName: "Hijrah", name: "Hijrah to Madinah", nameAr: "الهجرة إلى المدينة", year: 622.72, dateLabel: "622 CE", hijriLabel: "Rabiʿ I, 1 AH", confidence: "high", models: ["all"], sourceIds: ["ibn-hisham", "tabari"], summary: "Primary and early historical anchors make the migration the strongest bridge between relative and civil chronology.", summaryAr: "تجعل المراسي المبكرة الهجرة أقوى جسر بين التسلسل النسبي والتاريخ المدني.", score: 92 },
  { id: "badr", shortName: "Badr", name: "Battle of Badr", nameAr: "غزوة بدر", year: 624.2, dateLabel: "624 CE", hijriLabel: "Ramadan, 2 AH", confidence: "high", models: ["all"], sourceIds: ["ibn-hisham", "tabari"], summary: "A major early Islamic chronological anchor linked to Ramadan 2 AH.", summaryAr: "مرساة زمنية رئيسية مرتبطة برمضان سنة 2 هـ.", score: 88 },
  { id: "uhud", shortName: "Uhud", name: "Battle of Uhud", nameAr: "غزوة أُحد", year: 625.23, dateLabel: "625 CE", hijriLabel: "Shawwal, 3 AH", confidence: "high", models: ["all"], sourceIds: ["ibn-hisham", "tabari"], summary: "Positioned from the received Hijri sequence; day-level conversion carries lunar visibility uncertainty.", summaryAr: "موقعها مبني على التسلسل الهجري، مع بقاء عدم يقين رؤية الهلال في التحويل اليومي.", score: 86 },
  { id: "khandaq", shortName: "Trench", name: "Battle of the Trench", nameAr: "غزوة الخندق", year: 627.2, dateLabel: "627 CE", hijriLabel: "Shawwal, 5 AH", confidence: "medium", models: ["all"], sourceIds: ["ibn-hisham", "tabari"], summary: "The sequence is stable while exact civil-date reconstruction varies by calendar assumptions.", summaryAr: "التسلسل مستقر نسبيًا، لكن التاريخ المدني يتغير وفق افتراضات التقويم.", score: 80 },
  { id: "tabuk", shortName: "Tabuk", name: "Expedition of Tabuk", nameAr: "غزوة تبوك", year: 630.75, dateLabel: "630 CE", hijriLabel: "Rajab, 9 AH", confidence: "medium", models: ["all"], sourceIds: ["quran-9-36-37", "ibn-hisham"], summary: "Descriptions of heat and hardship are treated as compatibility evidence, never as a standalone dating proof.", summaryAr: "تُعامل أوصاف الحر والمشقة كقرينة توافق لا كدليل تأريخ مستقل.", score: 73 },
  { id: "farewell-hajj", shortName: "Farewell Hajj", name: "Farewell Pilgrimage", nameAr: "حجة الوداع", year: 632.2, dateLabel: "632 CE", hijriLabel: "Dhu al-Hijjah, 10 AH", confidence: "high", models: ["all"], sourceIds: ["bukhari-hajj", "quran-9-36-37"], summary: "Weekday and ritual reports provide a strong late-life anchor for comparing calendar models.", summaryAr: "توفر روايات اليوم وتسلسل المناسك مرساة قوية لمقارنة النماذج.", score: 94 },
  { id: "death", shortName: "Death", name: "Death in Madinah", nameAr: "الوفاة في المدينة", year: 632.45, dateLabel: "632 CE", hijriLabel: "Rabiʿ I, 11 AH", confidence: "high", models: ["all"], sourceIds: ["ibn-hisham", "tabari"], summary: "The month and year are widely received; reports differ on the exact day.", summaryAr: "الشهر والسنة مشهوران، بينما تختلف الروايات في اليوم المحدد.", score: 89 },
];

const birthCandidates: ResearchEvent[] = [
  { id: "birth-571", shortName: "Birth · 571 CE", name: "Birth candidate — 571 CE", nameAr: "مرشح الميلاد — 571م", year: 571.3, dateLabel: "571 CE candidate", hijriLabel: "Rabiʿ I / Year of the Elephant", confidence: "medium", models: ["lunar-only"], sourceIds: ["muslim-monday", "ibn-hisham", "tabari"], summary: "The familiar civil-year candidate. Its fit depends on how the Year of the Elephant, Monday reports, and lunar conversion are combined.", summaryAr: "المرشح المدني الأشهر، ويتوقف توافقه على جمع عام الفيل ورواية الاثنين والتحويل القمري.", score: 68 },
  { id: "birth-569", shortName: "Birth · 569 CE", name: "Birth candidate — 569 CE", nameAr: "مرشح الميلاد — 569م", year: 569.45, dateLabel: "569 CE candidate", hijriLabel: "Rabiʿ I / intercalation hypothesis", confidence: "low", models: ["nasi-intercalated"], sourceIds: ["muslim-monday", "biruni", "hamidullah", "ioh"], summary: "An experimental intercalation-based candidate. It is useful for comparison but carries greater model uncertainty.", summaryAr: "مرشح تجريبي قائم على فرضية الكبس، مفيد للمقارنة لكنه أعلى في عدم اليقين النموذجي.", score: 61 },
];

export const researchData = {
  sources,
  events: [...birthCandidates, ...commonEvents],
  models: [
    { id: "lunar-only" as const, label: "Pure lunar", labelAr: "قمري صرف", premise: "Twelve lunar months without intercalation" },
    { id: "nasi-intercalated" as const, label: "Nasiʾ hypothesis", labelAr: "فرضية النسيء", premise: "Experimental seasonal adjustment before prohibition" },
  ],
};

export function getEventsForModel(modelId: Exclude<ModelId, "all">) {
  return researchData.events
    .filter((event) => event.models.includes("all") || event.models.includes(modelId))
    .sort((a, b) => a.year - b.year);
}

export function buildEvidenceGraph(eventId: string) {
  const event = researchData.events.find((item) => item.id === eventId) ?? researchData.events[0];
  const linkedSources = researchData.sources.filter((source) => event.sourceIds.includes(source.id));
  const linkedModels = researchData.models.filter((model) => event.models.includes("all") || event.models.includes(model.id));

  const nodes: EvidenceNode[] = [
    { id: event.id, label: event.shortName, kind: "event" },
    ...linkedSources.map((source): EvidenceNode => ({ id: source.id, label: source.title, kind: "source" })),
    ...linkedModels.map((model): EvidenceNode => ({ id: model.id, label: model.label, kind: "model" })),
  ];
  const edges: EvidenceEdge[] = [
    ...linkedSources.map((source) => ({ from: source.id, to: event.id, relation: "attests / informs" })),
    ...linkedModels.map((model) => ({ from: event.id, to: model.id, relation: "evaluated under" })),
  ];

  return { nodes, edges };
}
