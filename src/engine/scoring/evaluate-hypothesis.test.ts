import { describe, expect, it } from "vitest";
import { evaluateHypothesis } from "./evaluate-hypothesis";

describe("hypothesis evaluation", () => {
  it("returns weighted criteria that reconcile to the total score", () => {
    const result = evaluateHypothesis({ birthYear: 571, modelId: "lunar-only" });
    const weighted = result.criteria.reduce((sum, item) => sum + item.value * item.weight, 0);
    const weights = result.criteria.reduce((sum, item) => sum + item.weight, 0);

    expect(result.score).toBe(Math.round((weighted / weights) * 100));
    expect(result.criteria).toHaveLength(5);
  });

  it("labels experimental assumptions instead of presenting certainty", () => {
    const result = evaluateHypothesis({ birthYear: 569, modelId: "nasi-intercalated" });
    expect(result.verdict).toBe("experimental");
    expect(result.caveats.some((item) => item.includes("intercalation"))).toBe(true);
  });
});
