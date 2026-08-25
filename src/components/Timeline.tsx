import { scaleLinear } from "d3-scale";
import type { ResearchEvent } from "@/lib/research";

interface TimelineProps {
  events: ResearchEvent[];
  selectedId: string;
  onSelect: (id: string) => void;
}

const confidenceClass = { high: "confidence-high", medium: "confidence-medium", low: "confidence-low" };

export function Timeline({ events, selectedId, onSelect }: TimelineProps) {
  const x = scaleLinear().domain([565, 635]).range([4, 96]);
  const ticks = [570, 580, 590, 600, 610, 620, 630];

  return (
    <div className="timeline-wrap" aria-label="Chronology timeline">
      <div className="timeline-grid" aria-hidden="true">
        {ticks.map((tick) => <span key={tick} style={{ left: `${x(tick)}%` }}><i />{tick}</span>)}
      </div>
      <div className="era-band"><span>Late Antiquity</span><span>Prophetic mission · 610–632 CE</span></div>
      <div className="event-track">
        {events.map((event, index) => (
          <button
            className={`event-marker ${confidenceClass[event.confidence]} ${selectedId === event.id ? "is-selected" : ""}`}
            key={event.id}
            onClick={() => onSelect(event.id)}
            style={{ left: `${x(event.year)}%`, top: `${22 + (index % 3) * 58}px` }}
            aria-label={`${event.shortName}, ${event.dateLabel}`}
          >
            <span className="marker-dot" />
            <span className="marker-label">{event.shortName}</span>
            <span className="marker-year">{event.dateLabel}</span>
          </button>
        ))}
      </div>
      <div className="timeline-legend"><span><i className="high" />Strong anchor</span><span><i className="medium" />Moderate</span><span><i className="low" />Experimental</span></div>
    </div>
  );
}
