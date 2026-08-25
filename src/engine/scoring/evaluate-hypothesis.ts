import { calculateHypothesisScore, type HypothesisCriterion } from "./hypothesis-score";
import type { SimulatorModelId } from "../calendar/simulator";

export interface HypothesisInput {
  birthYear: 569 | 570 | 571;
  modelId: SimulatorModelId;
}

export function evaluateHypothesis(input: HypothesisInput) {
  const profiles: Record<HypothesisInput["birthYear"], number[]> = {
    569: [0.82, 0.76, 0.72, 0.7, 0.48],
    570: [0.74, 0.82, 0.8, 0.77, 0.56],
    571: [0.7, 0.88, 0.84, 0.81, 0.68],
  };
  const values = profiles[input.birthYear];
  if (input.modelId === "nasi-intercalated") {
    values[3] = Math.min(0.9, values[3] + 0.12);
    values[4] = 0.38;
  }
  const names = ["Monday report", "Age chronology", "Hijrah anchor", "Seasonal fit", "Model confidence"];
  const weights = [0.22, 0.24, 0.24, 0.14, 0.16];
  const criteria: HypothesisCriterion[] = names.map((name, index) => ({ name, weight: weights[index], value: values[index] }));
  const score = calculateHypothesisScore(criteria);

  return {
    score,
    criteria,
    verdict: input.modelId === "nasi-intercalated" ? "experimental" as const : score >= 75 ? "compatible" as const : "mixed" as const,
    caveats: input.modelId === "nasi-intercalated"
      ? ["The intercalation mechanism is reconstructed, not directly preserved.", "Civil-day conversion remains a range."]
      : ["Crescent visibility can shift a date by one or two days.", "The Year of the Elephant is not an uncontested civil-year anchor."],
  };
}
