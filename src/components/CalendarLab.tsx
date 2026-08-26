"use client";

import { useMemo, useState } from "react";
import { CalendarClock, Info, Waves } from "lucide-react";
import { getMonthDriftSeries, simulateCalendarDate, type SimulatorModelId } from "@/engine/calendar/simulator";
import { useLocale } from "./LocaleProvider";

const monthsEn=["Muharram","Safar","Rabi I","Rabi II","Jumada I","Jumada II","Rajab","Shaʿban","Ramadan","Shawwal","Dhu al-Qiʿdah","Dhu al-Hijjah"];
const monthsAr=["محرم","صفر","ربيع الأول","ربيع الآخر","جمادى الأولى","جمادى الآخرة","رجب","شعبان","رمضان","شوال","ذو القعدة","ذو الحجة"];
const seasons={winter:["Winter","الشتاء"],spring:["Spring","الربيع"],summer:["Summer","الصيف"],autumn:["Autumn","الخريف"],undetermined:["Undetermined","غير محدد"]} as const;

export function CalendarLab(){
  const {locale}=useLocale();
  const ar=locale==="ar";
  const [model,setModel]=useState<SimulatorModelId>("lunar-only");
  const [year,setYear]=useState(10);
  const [month,setMonth]=useState(12);
  const [day,setDay]=useState(9);
  const result=useMemo(()=>simulateCalendarDate({modelId:model,yearAH:year,month,day}),[model,year,month,day]);
  const drift=getMonthDriftSeries(model,month,570,640).filter((_,i)=>i%5===0);

  const assumptionsAr=model==="lunar-only"
    ? [
        "التقويم الهجري الجدولي الفلكي بنقطة بداية 15 يوليو 622 يولياني.",
        "هذا حساب جدولي وليس إعادة لرؤية الهلال الفعلية.",
        year<10?"قبل 10هـ قد يغيّر افتراض النسيء التاريخ المدني شهراً قمرياً أو أكثر.":"قد تغيّر رؤية الهلال النتيجة الجدولية بنحو يوم واحد."
      ]
    : [
        "طور الكبس المكي التاريخي وموضع الشهر المضاف غير محسومين.",
        "دورة 19 سنة المعروضة توضيحية ولا تُستخدم لاختلاق تاريخ مدني دقيق."
      ];

  return <main className="lab-page">
    <header className="page-hero">
      <div className="eyebrow"><CalendarClock size={15}/>{ar?"مختبر حسابي":"CALENDAR LAB"}</div>
      <h1>{ar?"حاكِ التقويم والانتقال الموسمي":"Simulate dates and seasonal drift"}</h1>
      <p>{ar?"غيّر المدخلات وشاهد أثر النموذج فورًا. لا يعرض نموذج النسيء العام تاريخًا مدنيًا دقيقًا ما لم تُحدد قاعدة الكبس التاريخية.":"Change the inputs and see the model respond. The generic Nasiʾ model does not output an exact civil date unless a historical intercalation rule is defined."}</p>
    </header>

    <div className="lab-grid">
      <section className="control-panel">
        <h2>{ar?"مدخلات المحاكاة":"Simulation inputs"}</h2>
        <label>{ar?"نموذج التقويم":"Calendar model"}<select value={model} onChange={e=>setModel(e.target.value as SimulatorModelId)}><option value="lunar-only">{ar?"قمري جدولي صرف":"Pure tabular lunar"}</option><option value="nasi-intercalated">{ar?"فرضية النسيء التجريبية":"Experimental Nasiʾ"}</option></select></label>
        <label>{ar?"السنة الهجرية":"Hijri year"}<input type="range" min="1" max="30" value={year} onChange={e=>setYear(+e.target.value)}/><output>{year} {ar?"هـ":"AH"}</output></label>
        <label>{ar?"الشهر":"Month"}<select value={month} onChange={e=>setMonth(+e.target.value)}>{(ar?monthsAr:monthsEn).map((name,i)=><option value={i+1} key={name}>{i+1}. {name}</option>)}</select></label>
        <label>{ar?"اليوم":"Day"}<input type="number" min="1" max="30" value={day} onChange={e=>setDay(+e.target.value)}/></label>
      </section>

      <section className="result-panel">
        <div className="card-kicker"><Waves size={15}/>{ar?"نتيجة النموذج":"MODEL OUTPUT"}</div>
        <div className="result-number"><strong>{result.yearCE??"—"}</strong><span>{ar?"السنة المدنية المحسوبة":"computed civil year"}</span></div>
        {result.julianDate?<p><b>{ar?"التاريخ اليولياني":"Julian date"}:</b> {result.julianDate}</p>:null}
        {result.weekday?<p><b>{ar?"يوم الأسبوع":"Weekday"}:</b> {result.weekday}</p>:null}
        {result.warning?<div className="assumption-box"><Info size={17}/><p>{ar?(result.warning.includes("Invalid")?"التاريخ الهجري المدخل غير صالح في التقويم الجدولي المحدد.":"لا يمكن إعطاء تاريخ مدني دقيق من نموذج النسيء العام قبل تحديد طور الكبس وموضع الشهر المضاف."):result.warning}</p></div>:null}
        <div className="result-metrics">
          <div><small>{ar?"اليوم الشمسي":"SOLAR DAY"}</small><b>{result.solarDay??"—"}</b></div>
          <div><small>{ar?"الفصل":"SEASON"}</small><b>{seasons[result.season][ar?1:0]}</b></div>
          <div><small>{ar?"النطاق":"RANGE"}</small><b>{result.rangeDays===null?"—":`±${result.rangeDays} ${ar?"يوم":"days"}`}</b></div>
          <div><small>{ar?"نوع الناتج":"OUTPUT TYPE"}</small><b>{result.julianDate?(ar?"حساب جدولي":"Tabular calculation"):(ar?"غير محدد":"Undefined")}</b></div>
        </div>
        <div className="assumption-box"><Info size={17}/><div><b>{ar?"الافتراضات الفعالة":"Active assumptions"}</b>{result.assumptions.map((item,i)=><p key={`${item}-${i}`}>{ar?(assumptionsAr[i]??item):item}</p>)}</div></div>
      </section>
    </div>

    <section className="drift-card">
      <div><h2>{ar?`موضع ${monthsAr[month-1]} عبر السنين`:`${monthsEn[month-1]} across solar years`}</h2><p>{ar?"محاكاة توضيحية للموضع داخل السنة الشمسية؛ لا تثبت طور النسيء التاريخي.":"Illustrative position inside the solar year; it does not establish the historical phase of nasīʾ."}</p></div>
      <div className="season-rail"><span>{ar?"شتاء":"Winter"}</span><span>{ar?"ربيع":"Spring"}</span><span>{ar?"صيف":"Summer"}</span><span>{ar?"خريف":"Autumn"}</span>{drift.map(point=><i key={point.yearCE} style={{left:`${(point.solarDay/365)*100}%`}} title={`${point.yearCE}: ${Math.round(point.solarDay)}`}><em>{point.yearCE}</em></i>)}</div>
    </section>
  </main>
}
