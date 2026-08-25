import { buildEvidenceGraph } from "@/lib/research";

export function EvidenceGraph({ eventId }: { eventId: string }) {
  const graph = buildEvidenceGraph(eventId);
  const event = graph.nodes.find((node) => node.kind === "event")!;
  const sources = graph.nodes.filter((node) => node.kind === "source");
  const models = graph.nodes.filter((node) => node.kind === "model");

  return (
    <div className="graph" aria-label="Evidence graph">
      <div className="graph-column">
        <small>SOURCES</small>
        {sources.map((node) => <span className="graph-node source-node" key={node.id}>{node.label}</span>)}
      </div>
      <div className="graph-link" aria-hidden="true">→</div>
      <div className="graph-column graph-center"><small>EVENT</small><span className="graph-node event-node">{event.label}</span></div>
      <div className="graph-link" aria-hidden="true">→</div>
      <div className="graph-column"><small>MODELS</small>{models.map((node) => <span className="graph-node model-node" key={node.id}>{node.label}</span>)}</div>
    </div>
  );
}
