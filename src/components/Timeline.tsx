import { scaleLinear } from "d3-scale";
import type { ResearchEvent } from "@/lib/research";
import { eventText } from "@/lib/translations";

interface TimelineProps {
  events: ResearchEvent[];
  selectedId: string;
  onSelect: (id: string) => void;
  arabic: boolean;
}

const confidenceClass = { high: "confidence-high", medium: "confidence-medium", low: "confidence-low" };

export function Timeline({ events, selectedId, onSelect, arabic }: TimelineProps) {
  const x = scaleLinear().domain([565, 635]).range([4, 96]);
  const ticks = [570, 580, 590, 600, 610, 620, 630];

  return (
    <div className="timeline-wrap" aria-label="Chronology timeline">
      <div className="timeline-grid" aria-hidden="true">
        {ticks.map((tick) => <span key={tick} style={{ left: `${x(tick)}%` }}><i />{tick}</span>)}
      </div>
      <div className="era-band"><span>{arabic ? "أواخر العصور القديمة" : "Late Antiquity"}</span><span>{arabic ? "مرحلة الرسالة · 610–632م" : "Prophetic mission · 610–632 CE"}</span></div>
      <div className="event-track">
        {events.map((event, index) => {
          const text = eventText(event, arabic);
          return (
          <button
            className={`event-marker ${confidenceClass[event.confidence]} ${selectedId === event.id ? "is-selected" : ""}`}
            key={event.id}
            onClick={() => onSelect(event.id)}
            style={{ left: `${x(event.year)}%`, top: `${22 + (index % 3) * 58}px` }}
            aria-label={`${text.short}, ${text.date}`}
          >
            <span className="marker-dot" />
            <span className="marker-label">{text.short}</span>
            <span className="marker-year">{text.date}</span>
          </button>
        )})}
      </div>
      <div className="timeline-legend"><span><i className="high" />{arabic ? "مرساة قوية" : "Strong anchor"}</span><span><i className="medium" />{arabic ? "متوسط" : "Moderate"}</span><span><i className="low" />{arabic ? "تجريبي" : "Experimental"}</span></div>
    </div>
  );
}
