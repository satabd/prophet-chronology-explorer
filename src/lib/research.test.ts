import { describe, expect, it } from "vitest";
import { buildEvidenceGraph, getEventsForModel, researchData } from "./research";

describe("research data", () => {
  it("keeps every event linked to at least one known source", () => {
    const sourceIds = new Set(researchData.sources.map((source) => source.id));

    expect(researchData.events.length).toBeGreaterThanOrEqual(9);
    for (const event of researchData.events) {
      expect(event.sourceIds.length).toBeGreaterThan(0);
      expect(event.sourceIds.every((id) => sourceIds.has(id))).toBe(true);
    }
  });

  it("filters timeline events by compatible calendar model", () => {
    const lunarEvents = getEventsForModel("lunar-only");
    const nasiEvents = getEventsForModel("nasi-intercalated");

    expect(lunarEvents.some((event) => event.id === "birth-571")).toBe(true);
    expect(lunarEvents.some((event) => event.id === "birth-569")).toBe(false);
    expect(nasiEvents.some((event) => event.id === "birth-569")).toBe(true);
  });

  it("builds an evidence graph without dangling edges", () => {
    const graph = buildEvidenceGraph("birth-569");
    const nodeIds = new Set(graph.nodes.map((node) => node.id));

    expect(graph.nodes.some((node) => node.kind === "event")).toBe(true);
    expect(graph.nodes.some((node) => node.kind === "source")).toBe(true);
    expect(graph.edges.every((edge) => nodeIds.has(edge.from) && nodeIds.has(edge.to))).toBe(true);
  });
});
