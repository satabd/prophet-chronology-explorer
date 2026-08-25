"use client";

import * as Tabs from "@radix-ui/react-tabs";
import { BookOpen, CalendarDays, FlaskConical, Languages, Network, Scale } from "lucide-react";
import { useMemo, useState } from "react";
import { EvidenceGraph } from "./EvidenceGraph";
import { Timeline } from "./Timeline";
import { getEventsForModel, researchData, type ModelId } from "@/lib/research";

type Locale = "en" | "ar";

export function Explorer() {
  const [locale, setLocale] = useState<Locale>("en");
  const [model, setModel] = useState<Exclude<ModelId, "all">>("lunar-only");
  const events = useMemo(() => getEventsForModel(model), [model]);
  const [selectedId, setSelectedId] = useState("hijrah");
  const selected = events.find((event) => event.id === selectedId) ?? events[0];
  const sources = researchData.sources.filter((source) => selected.sourceIds.includes(source.id));
  const isAr = locale === "ar";

  function changeModel(value: string) {
    const next = value as Exclude<ModelId, "all">;
    setModel(next);
    setSelectedId(next === "lunar-only" ? "birth-571" : "birth-569");
  }

  return (
    <main className="explorer" data-testid="explorer" dir={isAr ? "rtl" : "ltr"}>
      <header className="topbar">
        <a className="brand" href="#top"><span className="brand-mark"><CalendarDays size={19} /></span><span>Prophet Chronology <b>Explorer</b></span></a>
        <nav aria-label="Main navigation"><a href="#timeline">Timeline</a><a href="#evidence">Evidence</a><a href="#method">Method</a></nav>
        <button className="language" onClick={() => setLocale(isAr ? "en" : "ar")}><Languages size={16} />{isAr ? "English" : "العربية"}</button>
      </header>

      <section className="hero" id="top">
        <div className="eyebrow"><FlaskConical size={15} />{isAr ? "مختبر إنسانيات رقمية" : "DIGITAL HUMANITIES LAB"}</div>
        <h1>{isAr ? "مختبر زمني تفاعلي" : "A chronology you can question."}</h1>
        <p>{isAr ? "قارن نماذج التقويم، تتبّع كل ادعاء إلى مصدره، واستكشف أين ينتهي الدليل وتبدأ الفرضية." : "Compare calendar models, trace every claim to its sources, and see exactly where evidence ends and hypothesis begins."}</p>
        <div className="principle"><Scale size={18} /><span>{isAr ? "النتائج درجات توافق وليست أحكامًا تاريخية قطعية." : "Scores represent model compatibility — never historical certainty."}</span></div>
      </section>

      <section className="workspace" id="timeline">
        <div className="section-heading"><div><span className="section-number">01</span><h2>{isAr ? "مستكشف الخط الزمني" : "Timeline explorer"}</h2></div><p>{isAr ? "550–650م · اختر حدثًا لفحص أدلته" : "550–650 CE · select an event to inspect its evidence"}</p></div>
        <Tabs.Root value={model} onValueChange={changeModel} className="model-tabs">
          <Tabs.List aria-label="Calendar model">
            {researchData.models.map((item) => <Tabs.Trigger key={item.id} value={item.id} onClick={() => changeModel(item.id)}><span>{isAr ? item.labelAr : item.label}</span><small>{item.id === "lunar-only" ? "12 × 29.53 days" : "experimental reconstruction"}</small></Tabs.Trigger>)}
          </Tabs.List>
        </Tabs.Root>
        <Timeline events={events} selectedId={selected.id} onSelect={setSelectedId} />
      </section>

      <section className="analysis-grid" id="evidence">
        <article className="detail-card">
          <div className="card-kicker"><BookOpen size={15} />{isAr ? "الحدث المحدد" : "SELECTED EVENT"}</div>
          <div className="detail-title"><div><h2>{isAr ? selected.nameAr : selected.name}</h2><p>{selected.hijriLabel}</p></div><div className="score"><strong>{selected.score}</strong><span>/100<br />fit</span></div></div>
          <p className="summary">{isAr ? selected.summaryAr : selected.summary}</p>
          <div className="metadata"><span><small>DATE RANGE</small>{selected.dateLabel}</span><span><small>CONFIDENCE</small><b className={`badge ${selected.confidence}`}>{selected.confidence}</b></span><span><small>SOURCES</small>{sources.length} linked records</span></div>
          <div className="source-list">
            {sources.map((source) => <details key={source.id}><summary>{source.title}<span>{source.category}</span></summary><p>{source.note}</p></details>)}
          </div>
        </article>
        <article className="graph-card">
          <div className="card-kicker"><Network size={15} />{isAr ? "مسار الاستدلال" : "EVIDENCE PATH"}</div>
          <h2>{isAr ? "من المصدر إلى النموذج" : "From source to model"}</h2>
          <p>{isAr ? "هذه العلاقات تعرض التأثير، ولا تعني أن المصدر يثبت النتيجة." : "Connections show influence, not that a source proves a conclusion."}</p>
          <EvidenceGraph eventId={selected.id} />
        </article>
      </section>

      <section className="method" id="method">
        <span className="section-number">02</span><h2>{isAr ? "قواعد القراءة" : "How to read this explorer"}</h2>
        <div className="method-grid"><div><b>1</b><h3>Evidence</h3><p>What the transmitted source actually reports.</p></div><div><b>2</b><h3>Interpretation</h3><p>How scholars understand that report.</p></div><div><b>3</b><h3>Calculation</h3><p>What follows under a chosen calendar model.</p></div><div><b>4</b><h3>Result</h3><p>A transparent compatibility score with uncertainty.</p></div></div>
      </section>

      <footer><span>Prophet Chronology Explorer</span><p>Research interface · Data and assumptions remain open to review.</p></footer>
    </main>
  );
}
