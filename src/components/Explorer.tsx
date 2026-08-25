"use client";

import * as Tabs from "@radix-ui/react-tabs";
import { BookOpen, CalendarDays, FlaskConical, Languages, Network, Scale } from "lucide-react";
import { useMemo, useState } from "react";
import { EvidenceGraph } from "./EvidenceGraph";
import { Timeline } from "./Timeline";
import { getEventsForModel, researchData, type ModelId } from "@/lib/research";
import { eventText, sourceText } from "@/lib/translations";

type Locale = "en" | "ar";

export function Explorer() {
  const [locale, setLocale] = useState<Locale>("en");
  const [model, setModel] = useState<Exclude<ModelId, "all">>("lunar-only");
  const events = useMemo(() => getEventsForModel(model), [model]);
  const [selectedId, setSelectedId] = useState("hijrah");
  const selected = events.find((event) => event.id === selectedId) ?? events[0];
  const sources = researchData.sources.filter((source) => selected.sourceIds.includes(source.id));
  const isAr = locale === "ar";
  const selectedText = eventText(selected, isAr);
  const copy = isAr ? {
    nav: ["الخط الزمني", "الأدلة", "المنهج"], lab: "مختبر إنسانيات رقمية",
    title: "مختبر زمني تفاعلي", intro: "قارن نماذج التقويم، وتتبع كل ادعاء إلى مصدره، واعرف أين ينتهي الدليل وتبدأ الفرضية.",
    principle: "النتائج درجات توافق بين النموذج والأدلة، وليست أحكامًا تاريخية قطعية.", timeline: "مستكشف الخط الزمني",
    timelineHint: "550–650م · اختر حدثًا لفحص أدلته", selected: "الحدث المحدد", evidencePath: "مسار الاستدلال",
    graphTitle: "من المصدر إلى النموذج", graphNote: "تعرض الروابط مسار التأثير، ولا تعني أن المصدر يثبت النتيجة وحده.",
    date: "النطاق الزمني", confidence: "درجة الثقة", sources: "المصادر", linked: "مصادر مرتبطة", fit: "توافق",
    method: "كيف تقرأ هذا المستكشف", steps: [["الدليل", "ما الذي ينقله المصدر فعلًا."], ["التفسير", "كيف يفهم الباحثون هذه الرواية."], ["الحساب", "ما الذي ينتج ضمن نموذج تقويمي محدد."], ["النتيجة", "درجة توافق شفافة مع بيان عدم اليقين."]],
    footer: "واجهة بحثية · البيانات والافتراضات مفتوحة للمراجعة.",
  } : {
    nav: ["Timeline", "Evidence", "Method"], lab: "DIGITAL HUMANITIES LAB",
    title: "A chronology you can question.", intro: "Compare calendar models, trace every claim to its sources, and see exactly where evidence ends and hypothesis begins.",
    principle: "Scores represent model compatibility — never historical certainty.", timeline: "Timeline explorer",
    timelineHint: "550–650 CE · select an event to inspect its evidence", selected: "SELECTED EVENT", evidencePath: "EVIDENCE PATH",
    graphTitle: "From source to model", graphNote: "Connections show influence, not that a source proves a conclusion.",
    date: "DATE RANGE", confidence: "CONFIDENCE", sources: "SOURCES", linked: "linked records", fit: "fit",
    method: "How to read this explorer", steps: [["Evidence", "What the transmitted source actually reports."], ["Interpretation", "How scholars understand that report."], ["Calculation", "What follows under a chosen calendar model."], ["Result", "A transparent compatibility score with uncertainty."]],
    footer: "Research interface · Data and assumptions remain open to review.",
  };

  function changeModel(value: string) {
    const next = value as Exclude<ModelId, "all">;
    setModel(next);
    setSelectedId(next === "lunar-only" ? "birth-571" : "birth-569");
  }

  return (
    <main className="explorer" data-testid="explorer" dir={isAr ? "rtl" : "ltr"}>
      <header className="topbar">
        <a className="brand" href="#top"><span className="brand-mark"><CalendarDays size={19} /></span><span>{isAr ? <>مستكشف <b>التسلسل النبوي</b></> : <>Prophet Chronology <b>Explorer</b></>}</span></a>
        <nav aria-label="Main navigation"><a href="#timeline">{copy.nav[0]}</a><a href="#evidence">{copy.nav[1]}</a><a href="#method">{copy.nav[2]}</a></nav>
        <button className="language" onClick={() => setLocale(isAr ? "en" : "ar")}><Languages size={16} />{isAr ? "English" : "العربية"}</button>
      </header>

      <section className="hero" id="top">
        <div className="eyebrow"><FlaskConical size={15} />{copy.lab}</div>
        <h1>{copy.title}</h1>
        <p>{copy.intro}</p>
        <div className="principle"><Scale size={18} /><span>{copy.principle}</span></div>
      </section>

      <section className="workspace" id="timeline">
        <div className="section-heading"><div><span className="section-number">01</span><h2>{copy.timeline}</h2></div><p>{copy.timelineHint}</p></div>
        <Tabs.Root value={model} onValueChange={changeModel} className="model-tabs">
          <Tabs.List aria-label="Calendar model">
            {researchData.models.map((item) => <Tabs.Trigger key={item.id} value={item.id} onClick={() => changeModel(item.id)}><span>{isAr ? item.labelAr : item.label}</span><small>{item.id === "lunar-only" ? (isAr ? "12 شهرًا × 29.53 يومًا" : "12 × 29.53 days") : (isAr ? "إعادة بناء تجريبية" : "experimental reconstruction")}</small></Tabs.Trigger>)}
          </Tabs.List>
        </Tabs.Root>
        <Timeline events={events} selectedId={selected.id} onSelect={setSelectedId} arabic={isAr} />
      </section>

      <section className="analysis-grid" id="evidence">
        <article className="detail-card">
          <div className="card-kicker"><BookOpen size={15} />{copy.selected}</div>
          <div className="detail-title"><div><h2>{isAr ? selected.nameAr : selected.name}</h2><p>{selectedText.hijri}</p></div><div className="score"><strong>{selected.score}</strong><span>/100<br />{copy.fit}</span></div></div>
          <p className="summary">{isAr ? selected.summaryAr : selected.summary}</p>
          <div className="metadata"><span><small>{copy.date}</small>{selectedText.date}</span><span><small>{copy.confidence}</small><b className={`badge ${selected.confidence}`}>{isAr ? ({high:"مرتفعة",medium:"متوسطة",low:"منخفضة"}[selected.confidence]) : selected.confidence}</b></span><span><small>{copy.sources}</small>{sources.length} {copy.linked}</span></div>
          <div className="source-list">
            {sources.map((source) => { const text = sourceText(source, isAr); return <details key={source.id}><summary>{text.title}<span>{text.category}</span></summary><p>{text.note}</p></details> })}
          </div>
        </article>
        <article className="graph-card">
          <div className="card-kicker"><Network size={15} />{copy.evidencePath}</div>
          <h2>{copy.graphTitle}</h2>
          <p>{copy.graphNote}</p>
          <EvidenceGraph eventId={selected.id} arabic={isAr} />
        </article>
      </section>

      <section className="method" id="method">
        <span className="section-number">02</span><h2>{copy.method}</h2>
        <div className="method-grid">{copy.steps.map(([title, description], index) => <div key={title}><b>{index + 1}</b><h3>{title}</h3><p>{description}</p></div>)}</div>
      </section>

      <footer><span>{isAr ? "مستكشف التسلسل النبوي" : "Prophet Chronology Explorer"}</span><p>{copy.footer}</p></footer>
    </main>
  );
}
