export type Confidence = "high" | "medium" | "low";
export type ModelId = "lunar-only" | "nasi-intercalated" | "all";

export interface ResearchSource {
  id: string;
  title: string;
  category: "primary" | "hadith" | "sira" | "chronology" | "modern-study" | "modern-reference";
  note: string;
  url?: string;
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
  { id: "quran-9-36-37", title: "Qur'an 9:36–37", category: "primary", note: "Twelve months, four sacred months, and condemnation of nasīʾ. The verses do not mechanically define the historical procedure." },
  { id: "quran-2-185", title: "Qur'an 2:185", category: "primary", note: "Identifies Ramadan as the month in which the Qur'an was sent down." },
  { id: "quran-5-3", title: "Qur'an 5:3", category: "primary", note: "Linked in the report of ʿUmar to the Day of ʿArafat during the Farewell Pilgrimage." },
  { id: "muslim-monday", title: "Sahih Muslim 1162e — Monday fasting report", category: "hadith", url: "https://sunnah.com/muslim/13/256", note: "Monday is identified as the Prophet's birth weekday and is also linked to revelation; no civil year is supplied." },
  { id: "bukhari-hajj", title: "Sahih al-Bukhari 45 / 7268 — Arafat on Friday", category: "hadith", url: "https://sunnah.com/bukhari/2/38", note: "A strong weekday anchor: ʿUmar identifies the Day of ʿArafat as Friday." },
  { id: "bukhari-tabuk", title: "Sahih al-Bukhari 4418 — Tabuk", category: "hadith", url: "https://sunnah.com/bukhari:4418", note: "Describes severe heat, a long journey, ripe fruit, and attractive shade during the Tabuk expedition." },
  { id: "ibn-hisham", title: "Ibn Hisham, al-Sirah al-Nabawiyyah", category: "sira", note: "Used for early sira chronology, the Year of the Elephant tradition, Hijrah sequence, and campaign reports." },
  { id: "tabari", title: "Al-Tabari, History", category: "chronology", note: "Preserves competing chronological reports; disagreement remains visible rather than being collapsed into one date." },
  { id: "biruni", title: "Al-Biruni, The Chronology of Ancient Nations", category: "chronology", note: "Classical discussion of Arab intercalation, seasonal/trading motives, and the limits of inferring too much from month-name etymologies." },
  { id: "mahmud-falaki", title: "Mahmud Pasha al-Falaki — calendar reconstruction", category: "modern-study", note: "Later literature attributes to his reconstruction Monday 20 April 571 Julian, approximately 9 Rabiʿ I. Original-edition details still require direct bibliographic verification." },
  { id: "hamidullah", title: "Muhammad Hamidullah (1969) — Nasiʾ / Hijrah concordance", category: "modern-study", url: "https://catalogue.bnf.fr/ark:/12148/cb39404929g", note: "Intercalation-based reconstruction proposing, among other dates, 17 June 569 for birth and 18 November 623 for Badr." },
  { id: "akgur", title: "A. Necati Akgür (1993) — Nesî’li Takvimde Hz. Peygamber’in Doğumu ve Hicret Günleri", category: "modern-study", url: "https://osmanlitakvimleri.com/bibliography/", note: "Studies birth and Hijrah chronology under an intercalated calendar and compares alternative reconstructions." },
  { id: "ioh", title: "Hideyuki Ioh (2014), The Calendar in Pre-Islamic Mecca", category: "modern-study", url: "https://doi.org/10.1163/15700585-12341319", note: "Argues for a lunisolar Meccan calendar and proposes specific intercalations in the first Hijri decade." },
  { id: "van-gent", title: "Robert H. van Gent — Arabian Calendar During the Life of Muhammad and Early Islam", category: "modern-reference", url: "https://webspace.science.uu.nl/~gent0113/islam/islam_tabcal_early_islam.htm", note: "Comparative tables illustrating how early-Islamic civil dates change under different calendar assumptions." },
  { id: "zein-elwakil-2021", title: "Ibrahim Zein & Ahmed El-Wakil (2021), On the Origins of the Hijri Calendar", category: "modern-study", url: "https://doi.org/10.3390/rel12010042", note: "Challenges continued first-decade intercalation and develops specific-date verification against weekday/month constraints." },
  { id: "iranica-calendars", title: "Reza Abdollahy — Encyclopaedia Iranica, Calendars ii", category: "modern-reference", url: "https://www.iranicaonline.org/articles/calendars/calendars-ii-in-the-islamic-period/", note: "Discusses lunar/tabular calendars, seasonal meanings of month names, and evidence against intercalation in the Prophet's territory during the first Hijri decade." },
  { id: "conrad-1987", title: "Lawrence I. Conrad (1987), Abraha and Muhammad", category: "modern-study", url: "https://doi.org/10.1017/S0041977X00049016", note: "Critiques the conventional absolute chronology of the later sixth century, especially the Year of the Elephant." },
];

const commonEvents: ResearchEvent[] = [
  { id: "revelation", shortName: "Revelation", name: "First Revelation", nameAr: "بدء الوحي", year: 610, dateLabel: "c. 609–610 CE · exact civil date disputed", hijriLabel: "Ramadan before Hijrah · Monday transmitted", confidence: "medium", models: ["all"], sourceIds: ["quran-2-185", "muslim-monday", "ibn-hisham", "hamidullah"], summary: "Ramadan and Monday are meaningful source constraints; an exact Julian date appears only after a reconstruction is chosen.", summaryAr: "رمضان والاثنين قيدان مهمان من المصادر، أما التاريخ اليولياني الدقيق فلا يظهر إلا بعد اختيار إعادة بناء معينة.", score: 72 },
  { id: "hijrah", shortName: "Hijrah", name: "Hijrah to Madinah", nameAr: "الهجرة إلى المدينة", year: 622.55, dateLabel: "622 CE · exact civil date model-dependent", hijriLabel: "Rabiʿ I · departure/Quba/Medina points must be distinguished", confidence: "high", models: ["all"], sourceIds: ["ibn-hisham", "tabari", "ioh", "van-gent", "zein-elwakil-2021"], summary: "The year 622 CE is secure. Exact dates vary by intercalation assumptions and by which point of the journey is being dated.", summaryAr: "سنة 622م ثابتة بدرجة عالية، بينما يتغير التاريخ الدقيق بحسب فرضية الكبس وبحسب نقطة الرحلة المقصودة.", score: 92 },
  { id: "badr", shortName: "Badr", name: "Battle of Badr", nameAr: "غزوة بدر", year: 624.0, dateLabel: "17 Ramadan 2 AH · civil date model-dependent", hijriLabel: "17 Ramadan 2 AH · Friday is an important reported constraint", confidence: "medium", models: ["all"], sourceIds: ["ibn-hisham", "tabari", "hamidullah", "ioh", "zein-elwakil-2021"], summary: "The standard astronomical tabular conversion yields Monday 12 March 624 Julian, while intercalation reconstructions can yield a Friday. The conflict is research data, not an error to hide.", summaryAr: "التحويل الجدولي الفلكي القياسي يعطي الاثنين 12 مارس 624 يولياني، بينما قد تعطي نماذج الكبس يوم الجمعة. هذا التعارض جزء من البحث لا خطأ يجب إخفاؤه.", score: 84 },
  { id: "uhud", shortName: "Uhud", name: "Battle of Uhud", nameAr: "غزوة أُحد", year: 625.23, dateLabel: "Shawwal 3 AH · civil conversion model-dependent", hijriLabel: "7 Shawwal 3 AH · Saturday widely reported", confidence: "medium", models: ["all"], sourceIds: ["ibn-hisham", "tabari", "zein-elwakil-2021"], summary: "A one-day epoch/observation choice changes the tabular weekday, demonstrating why exact pre-10-AH dates require explicit conventions.", summaryAr: "قد يغير فرق يوم واحد في نقطة البداية أو الرؤية يوم الأسبوع الحسابي، ولذلك تحتاج التواريخ الدقيقة قبل 10هـ إلى إعلان الاصطلاح المستخدم.", score: 82 },
  { id: "khandaq", shortName: "Trench", name: "Battle of the Trench", nameAr: "غزوة الخندق", year: 627.1, dateLabel: "Shawwal 5 AH · exact CE date model-dependent", hijriLabel: "Shawwal 5 AH · start/end day disputed", confidence: "medium", models: ["all"], sourceIds: ["ibn-hisham", "tabari", "hamidullah"], summary: "The event sequence is stable, but a single civil date must not be presented as calendar-neutral.", summaryAr: "تسلسل الحدث مستقر نسبياً، لكن لا يصح عرض تاريخ مدني واحد بوصفه محايداً تقويمياً.", score: 78 },
  { id: "tabuk", shortName: "Tabuk", name: "Expedition of Tabuk", nameAr: "غزوة تبوك", year: 630.75, dateLabel: "Rajab 9 AH · conventional CE correspondence is model-dependent", hijriLabel: "Rajab 9 AH", confidence: "medium", models: ["all"], sourceIds: ["bukhari-tabuk", "ibn-hisham", "van-gent", "iranica-calendars"], summary: "Bukhari gives strong seasonal evidence—heat, ripe fruit, attractive shade—but not an exact civil date. Calendar-season tension must remain visible.", summaryAr: "يعطي البخاري قرائن موسمية قوية: الحر ونضج الثمار وجاذبية الظل، لكنه لا يعطي تاريخاً مدنياً دقيقاً. ويجب إبقاء التوتر بين التقويم والموسم ظاهراً.", score: 78 },
  { id: "farewell-hajj", shortName: "Farewell Hajj", name: "Farewell Pilgrimage — Day of Arafat", nameAr: "حجة الوداع — يوم عرفة", year: 632.18, dateLabel: "Friday 6 Mar 632 Julian · astronomical-tabular result", hijriLabel: "9 Dhu al-Hijjah 10 AH · Friday", confidence: "high", models: ["all"], sourceIds: ["quran-5-3", "quran-9-36-37", "bukhari-hajj", "zein-elwakil-2021"], summary: "Friday is a strong hadith anchor. The date 6 March 632 Julian is produced by the astronomical tabular epoch and must be labelled as a calculation.", summaryAr: "الجمعة مرساة حديثية قوية، أما 6 مارس 632 يولياني فهو ناتج العصر الجدولي الفلكي ويجب عرضه بصفته حساباً.", score: 95 },
  { id: "death", shortName: "Death", name: "Death in Madinah", nameAr: "الوفاة في المدينة", year: 632.44, dateLabel: "632 CE · exact numbered day disputed", hijriLabel: "Monday in Rabiʿ I, 11 AH; numbered day disputed", confidence: "high", models: ["all"], sourceIds: ["ibn-hisham", "tabari", "zein-elwakil-2021"], summary: "Monday, Rabiʿ I and 11 AH are much firmer than the numbered day. Standard tabular epochs do not make 12 Rabiʿ I fall on Monday, so the UI must not equate them automatically.", summaryAr: "الاثنين وربيع الأول وسنة 11هـ أثبت من رقم اليوم. ولا تجعل العصور الجدولية القياسية 12 ربيع الأول يوم اثنين، لذلك لا يجوز مساواتهما تلقائياً في الواجهة.", score: 91 },
];

const birthCandidates: ResearchEvent[] = [
  { id: "birth-571", shortName: "Birth · 571 CE", name: "Birth candidate — 571 CE", nameAr: "مرشح الميلاد — 571م", year: 571.30, dateLabel: "Monday 20 Apr 571 Julian · reconstruction", hijriLabel: "≈ 9 Rabiʿ I / Year of the Elephant · model-dependent", confidence: "medium", models: ["lunar-only"], sourceIds: ["muslim-monday", "ibn-hisham", "mahmud-falaki", "akgur", "conrad-1987"], summary: "The weekday is independently correct: 20 April 571 Julian is Monday. Its association with Rabiʿ I and the Year of the Elephant depends on the non-intercalated chronology.", summaryAr: "يوم الأسبوع صحيح مستقلاً: 20 أبريل 571 يولياني يوم اثنين. أما ربطه بربيع الأول وعام الفيل فيعتمد على إعادة البناء غير المكبوسة.", score: 68 },
  { id: "birth-569", shortName: "Birth · 569 CE", name: "Birth candidate — 569 CE", nameAr: "مرشح الميلاد — 569م", year: 569.46, dateLabel: "Monday 17 Jun 569 Julian · Hamidullah reconstruction", hijriLabel: "12 Rabiʿ I, 53 BH in Hamidullah's model", confidence: "low", models: ["nasi-intercalated"], sourceIds: ["muslim-monday", "biruni", "hamidullah", "akgur", "ioh"], summary: "17 June 569 Julian is also Monday. The decisive uncertainty is not the weekday but the historical intercalation model used to map Rabiʿ I to the civil year.", summaryAr: "17 يونيو 569 يولياني هو أيضاً يوم اثنين. عدم اليقين الحاسم ليس يوم الأسبوع بل نموذج الكبس التاريخي الذي يربط ربيع الأول بالسنة المدنية.", score: 61 },
];

export const researchData = {
  sources,
  events: [...birthCandidates, ...commonEvents],
  models: [
    { id: "lunar-only" as const, label: "Pure lunar", labelAr: "قمري صرف", premise: "Twelve lunar months without intercalation" },
    { id: "nasi-intercalated" as const, label: "Nasiʾ hypothesis", labelAr: "فرضية النسيء", premise: "Named historical reconstruction required before assigning exact civil dates" },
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
