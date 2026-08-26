import { calculateHypothesisScore, type HypothesisCriterion } from "./hypothesis-score";
import type { SimulatorModelId } from "../calendar/simulator";

export interface HypothesisInput {
  birthYear: 569 | 570 | 571;
  modelId: SimulatorModelId;
}

export function evaluateHypothesis(input: HypothesisInput) {
  const mondayOutput = input.birthYear === 569
    ? "17 June 569 Julian is Monday in Hamidullah's reconstruction."
    : input.birthYear === 571
      ? "20 April 571 Julian is Monday in the Falaki-style reconstruction."
      : "No source-backed exact civil birth date is registered for the 570 candidate.";
  const mondayKnown = input.birthYear !== 570;
  const unknown = (name: string, weight: number, sourceClaim: string, modelOutput: string, justification: string): HypothesisCriterion => ({
    name, weight, sourceClaim, modelOutput, justification, status: "unknown", value: null,
  });
  const criteria: HypothesisCriterion[] = [
    {
      name: "Monday report",
      weight: 0.22,
      sourceClaim: "Sahih Muslim 1162e identifies Monday as the birth weekday.",
      modelOutput: mondayOutput,
      justification: mondayKnown ? "The named reconstruction supplies a civil date whose weekday can be checked." : "A year alone cannot be tested against a weekday constraint.",
      status: mondayKnown ? "match" : "unknown",
      value: mondayKnown ? 1 : null,
    },
    unknown("Age chronology", 0.24, "Age reports require a sourced claim register.", "No age calculation is implemented for this candidate.", "Missing age evidence must not score positively."),
    unknown("Hijrah anchor", 0.24, "The Hijrah year is secure, but exact journey dates are model-dependent.", "No birth-to-Hijrah calculation trace is implemented.", "A hard-coded profile is not an auditable calculation."),
    unknown("Seasonal fit", 0.14, "Seasonal clues require an event-specific historical source.", "No source-linked birth-season calculation is implemented.", "Month-name semantics alone are insufficient."),
    unknown("Calendar definition", 0.16, "No primary source fixes the complete calendar mechanism for this candidate.", input.modelId === "nasi-intercalated" ? "The generic nasīʾ phase and leap placement are undefined." : "The arithmetic tabular model is defined, but its historical applicability is disputed.", "Computational definition is not evidence of historical truth."),
  ];
  const knownWeight = criteria.reduce((sum, criterion) => sum + (criterion.value === null ? 0 : criterion.weight), 0);
  const totalWeight = criteria.reduce((sum, criterion) => sum + criterion.weight, 0);
  const coverage = totalWeight === 0 ? 0 : knownWeight / totalWeight;
  const score = coverage >= 0.5 ? calculateHypothesisScore(criteria) : null;

  return {
    score,
    coverage,
    criteria,
    verdict: input.modelId === "nasi-intercalated" ? "experimental" as const : score === null ? "insufficient-evidence" as const : score >= 75 ? "compatible" as const : "mixed" as const,
    caveats: input.modelId === "nasi-intercalated"
      ? ["The intercalation mechanism is reconstructed, not directly preserved.", "Civil-day conversion remains a range."]
      : ["Crescent visibility can shift a computed month start by about one day.", "The Year of the Elephant is not an uncontested civil-year anchor."],
  };
}
