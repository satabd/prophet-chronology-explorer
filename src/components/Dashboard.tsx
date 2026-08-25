"use client";

import Link from "next/link";
import { ArrowUpRight, CalendarRange, FlaskConical, Network, Scale, ScrollText } from "lucide-react";
import { useLocale } from "./LocaleProvider";
import { researchData } from "@/lib/research";

export function Dashboard() {
  const { locale } = useLocale(); const ar = locale === "ar";
  const modules = [
    ["/timeline", CalendarRange, "Timeline explorer", "مستكشف الخط الزمني", "Compare event anchors across competing calendar models.", "قارن مراسي الأحداث عبر نماذج التقويم المتنافسة."],
    ["/calendar", FlaskConical, "Calendar laboratory", "مختبر التقويم", "Simulate month drift, ranges, seasons, and assumptions.", "حاكِ انجراف الشهور والنطاقات والفصول والافتراضات."],
    ["/models", Scale, "Hypothesis evaluator", "مقيّم الفرضيات", "Test birth-year candidates against five weighted criteria.", "اختبر سنوات الميلاد وفق خمسة معايير موزونة."],
    ["/evidence", Network, "Evidence library", "مكتبة الأدلة", "Follow every event through its source and model links.", "تتبع كل حدث عبر روابطه بالمصادر والنماذج."],
    ["/sources", ScrollText, "Source catalogue", "فهرس المصادر", "Inspect the provenance and limits of every cited record.", "افحص أصل كل سجل مستشهد به وحدوده."],
  ] as const;
  return <main className="dashboard-page">
    <section className="dashboard-hero"><div className="eyebrow"><FlaskConical size={15}/>{ar ? "منصة بحث زمني" : "CHRONOLOGY RESEARCH PLATFORM"}</div><h1>{ar ? "اختبر الفرضيات، ولا تكتفِ بقراءتها." : "Test the chronology. Trace the reasoning."}</h1><p>{ar ? "منصة إنسانيات رقمية لمقارنة التقاويم والمصادر والفرضيات المتعلقة بالتسلسل النبوي، مع إبقاء عدم اليقين ظاهرًا." : "A digital humanities workspace for comparing calendars, sources, and hypotheses around the Prophetic chronology—with uncertainty kept visible."}</p><Link className="primary-action" href="/timeline">{ar ? "ابدأ الاستكشاف" : "Open the timeline"}<ArrowUpRight size={17}/></Link></section>
    <section className="dashboard-stats"><div><strong>{researchData.events.length}</strong><span>{ar ? "أحداث ومرشحون" : "events & candidates"}</span></div><div><strong>{researchData.sources.length}</strong><span>{ar ? "سجلات مصادر" : "source records"}</span></div><div><strong>{researchData.models.length}</strong><span>{ar ? "نماذج قابلة للمقارنة" : "comparable models"}</span></div><div><strong>5</strong><span>{ar ? "معايير تقييم" : "scoring criteria"}</span></div></section>
    <section className="module-section"><div className="section-heading"><div><span className="section-number">01</span><h2>{ar ? "مساحات البحث" : "Research workspaces"}</h2></div><p>{ar ? "كل مساحة تجيب عن سؤال مختلف" : "Each workspace answers a different question"}</p></div><div className="module-grid">{modules.map(([href,Icon,en,arabic,desc,descAr],index)=><Link href={href} className="module-card" key={href}><span className="module-index">0{index+1}</span><Icon size={24}/><h3>{ar?arabic:en}</h3><p>{ar?descAr:desc}</p><span className="module-link">{ar?"فتح المساحة":"Open workspace"}<ArrowUpRight size={14}/></span></Link>)}</div></section>
    <section className="research-warning"><Scale size={24}/><div><h2>{ar?"مبدأ حاكم":"Governing principle"}</h2><p>{ar?"لا تعرض المنصة نتيجة بوصفها حقيقة نهائية. كل ناتج مرتبط بنموذج وافتراضات ومصادر ونطاق عدم يقين.":"No result is presented as final truth. Every output remains attached to a model, assumptions, sources, and an uncertainty range."}</p></div></section>
  </main>;
}
