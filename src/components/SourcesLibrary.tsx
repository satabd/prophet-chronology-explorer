"use client";

import { useMemo, useState } from "react";
import { BookMarked, ExternalLink, Search } from "lucide-react";
import { researchData } from "@/lib/research";
import { sourceText } from "@/lib/translations";
import { useLocale } from "./LocaleProvider";

export function SourcesLibrary(){
  const {locale}=useLocale();
  const ar=locale==="ar";
  const [query,setQuery]=useState("");
  const sources=useMemo(()=>researchData.sources.filter(s=>`${s.title} ${sourceText(s,true).title}`.toLowerCase().includes(query.toLowerCase())),[query]);

  return <main className="library-page">
    <header className="page-hero">
      <div className="eyebrow"><BookMarked size={15}/>{ar?"سجل المراجع":"SOURCE CATALOGUE"}</div>
      <h1>{ar?"المصدر وحدوده في مكان واحد":"Sources, provenance, and limits"}</h1>
      <p>{ar?"يعرض هذا الفهرس وظيفة كل مصدر في المشروع وما يمكنه إثباته وما لا يمكنه، مع روابط مباشرة حيثما توفرت.":"This catalogue records how each source is used, what it can and cannot establish, and links directly to the reference where available."}</p>
    </header>
    <div className="library-tools single"><label><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={ar?"ابحث في المصادر…":"Search sources…"}/></label></div>
    <section className="sources-grid">
      {sources.map((source,index)=>{
        const text=sourceText(source,ar);
        const events=researchData.events.filter(e=>e.sourceIds.includes(source.id));
        return <article className="source-card" key={source.id}>
          <div className="source-top"><span>{String(index+1).padStart(2,"0")}</span><b>{text.category}</b></div>
          <h2>{text.title}</h2>
          <p>{text.note}</p>
          {source.url?<a href={source.url} target="_blank" rel="noreferrer" className="source-link"><ExternalLink size={14}/>{ar?"فتح المرجع":"Open reference"}</a>:null}
          <div className="source-usage"><small>{ar?"مرتبط بـ":"LINKED TO"}</small><div>{events.length?events.map(e=><span key={e.id}>{ar?e.nameAr:e.shortName}</span>):<span>{ar?"مرجع منهجي عام":"General methodological reference"}</span>}</div></div>
        </article>
      })}
    </section>
    <section className="source-policy">
      <h2>{ar?"سياسة البيانات":"Data policy"}</h2>
      <p>{ar?"المصدر يصف دليلاً؛ ولا يحدد التفسير تلقائياً. تُحفظ الرواية والتفسير والحساب والنتيجة كطبقات منفصلة، ويجب ربط كل تاريخ دقيق بنموذج تقويمي معلن.":"A source describes evidence; it does not automatically determine interpretation. Report, interpretation, calculation, and result remain separate layers, and every exact date must declare its calendar model."}</p>
    </section>
  </main>
}
