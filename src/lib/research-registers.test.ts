import { describe, expect, it } from "vitest";
import events from "../../data/events.json";
import sources from "../../data/sources.json";

describe("standalone research registers", () => {
  it("resolves every event source ID", () => {
    const sourceIds = new Set(sources.map((source) => source.id));

    for (const event of events) {
      expect(event.sources, event.id).not.toHaveLength(0);
      expect(event.sources.filter((sourceId) => !sourceIds.has(sourceId)), event.id).toEqual([]);
    }
  });

  it("never labels a reconstructed civil date as a direct source fact", () => {
    for (const event of events.filter((item) => item.civil_date !== null)) {
      expect(event.date_status, event.id).not.toBe("source-fact");
      expect(event.date_status, event.id).not.toBe("strong-anchor");
    }
  });
});
