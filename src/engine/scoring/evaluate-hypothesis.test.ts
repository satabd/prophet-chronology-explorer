import { describe, expect, it } from "vitest";
import { evaluateHypothesis } from "./evaluate-hypothesis";

describe("hypothesis evaluation", () => {
  it("exposes an audit trail for every criterion", () => {
    const result = evaluateHypothesis({ birthYear: 571, modelId: "lunar-only" });

    expect(result.criteria).toHaveLength(5);
    for (const criterion of result.criteria) {
      expect(criterion.status).toMatch(/^(match|conflict|unknown)$/);
      expect(criterion.sourceClaim.length).toBeGreaterThan(0);
      expect(criterion.modelOutput.length).toBeGreaterThan(0);
      expect(criterion.justification.length).toBeGreaterThan(0);
    }
  });

  it("returns no numeric score when most weighted evidence is unknown", () => {
    const result = evaluateHypothesis({ birthYear: 569, modelId: "nasi-intercalated" });

    expect(result.score).toBeNull();
    expect(result.coverage).toBeLessThan(0.5);
    expect(result.verdict).toBe("experimental");
    expect(result.caveats.some((item) => item.includes("intercalation"))).toBe(true);
  });

  it("does not count unknown criteria as positive model fit", () => {
    const result = evaluateHypothesis({ birthYear: 570, modelId: "lunar-only" });
    const unknown = result.criteria.filter((criterion) => criterion.status === "unknown");

    expect(unknown.length).toBeGreaterThan(0);
    expect(unknown.every((criterion) => criterion.value === null)).toBe(true);
  });
});
