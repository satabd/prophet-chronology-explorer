import type { ResearchEvent } from "@/lib/research";
import { eventText } from "@/lib/translations";

interface TimelineProps {
  events: ResearchEvent[];
  selectedId: string;
  onSelect: (id: string) => void;
  arabic: boolean;
}

const confidenceClass = { high: "confidence-high", medium: "confidence-medium", low: "confidence-low" };
const confidenceText = {
  en: { high: "High confidence", medium: "Medium confidence", low: "Experimental" },
  ar: { high: "ثقة مرتفعة", medium: "ثقة متوسطة", low: "تجريبي" },
};

export function Timeline({ events, selectedId, onSelect, arabic }: TimelineProps) {
  const language = arabic ? "ar" : "en";
  return (
    <div className="timeline-wrap timeline-vertical" aria-label="Chronology timeline" data-layout="vertical">
      <div className="vertical-timeline-head">
        <div><b>{arabic ? "550–650م" : "550–650 CE"}</b><span>{arabic ? "اسحب إلى الأسفل لعرض جميع الأحداث" : "Scroll to inspect every event"}</span></div>
        <div className="timeline-legend"><span><i className="high" />{arabic ? "مرساة قوية" : "Strong anchor"}</span><span><i className="medium" />{arabic ? "متوسط" : "Moderate"}</span><span><i className="low" />{arabic ? "تجريبي" : "Experimental"}</span></div>
      </div>
      <div className="vertical-event-list">
        {events.map((event) => {
          const text = eventText(event, arabic);
          const selected = selectedId === event.id;
          return <button
            key={event.id}
            className={`vertical-event ${confidenceClass[event.confidence]} ${selected ? "is-selected" : ""}`}
            onClick={() => onSelect(event.id)}
            aria-label={`${text.short}, ${text.date}`}
          >
            <span className="vertical-year"><strong>{Math.floor(event.year)}</strong><small>{arabic ? "م" : "CE"}</small></span>
            <span className="vertical-node" aria-hidden="true"><i /></span>
            <span className="vertical-event-body">
              <span className="vertical-event-title"><b>{text.short}</b><em className={`badge ${event.confidence}`}>{confidenceText[language][event.confidence]}</em></span>
              <span className="date-details"><span><small>{arabic ? "التاريخ الميلادي" : "CIVIL DATE"}</small>{text.date}</span><span><small>{arabic ? "التاريخ الهجري" : "HIJRI REFERENCE"}</small>{text.hijri}</span></span>
              <span className="event-summary">{arabic ? event.summaryAr : event.summary}</span>
            </span>
            <span className="select-indicator">{selected ? (arabic ? "محدد" : "Selected") : (arabic ? "عرض الأدلة" : "View evidence")}</span>
          </button>;
        })}
      </div>
    </div>
  );
}
