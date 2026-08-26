import { buildEvidenceGraph } from "@/lib/research";
import { eventArabic, sourceArabic } from "@/lib/translations";

export function EvidenceGraph({ eventId, arabic }: { eventId: string; arabic: boolean }) {
  const graph = buildEvidenceGraph(eventId);
  const event = graph.nodes.find((node) => node.kind === "event")!;
  const sources = graph.nodes.filter((node) => node.kind === "source");
  const models = graph.nodes.filter((node) => node.kind === "model");

  return (
    <div className="graph" aria-label="Evidence graph">
      <div className="graph-column">
        <small>{arabic ? "المصادر" : "SOURCES"}</small>
        {sources.map((node) => <span className="graph-node source-node" key={node.id}>{arabic ? sourceArabic[node.id]?.title : node.label}</span>)}
      </div>
      <div className="graph-link" aria-hidden="true">{arabic ? "←" : "→"}</div>
      <div className="graph-column graph-center"><small>{arabic ? "الحدث" : "EVENT"}</small><span className="graph-node event-node">{arabic ? eventArabic[event.id]?.short : event.label}</span></div>
      <div className="graph-link" aria-hidden="true">{arabic ? "←" : "→"}</div>
      <div className="graph-column"><small>{arabic ? "النماذج" : "MODELS"}</small>{models.map((node) => <span className="graph-node model-node" key={node.id}>{arabic ? (node.id === "lunar-only" ? "قمري صرف" : "فرضية النسيء") : node.label}</span>)}</div>
    </div>
  );
}
