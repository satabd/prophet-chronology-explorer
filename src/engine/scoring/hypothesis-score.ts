export interface HypothesisCriterion {
  name: string;
  weight: number;
  value: number | null;
  status: "match" | "conflict" | "unknown";
  sourceClaim: string;
  modelOutput: string;
  justification: string;
}

export function calculateHypothesisScore(criteria: HypothesisCriterion[]) {
  const known = criteria.filter((criterion): criterion is HypothesisCriterion & { value: number } => criterion.value !== null);
  const totalWeight = known.reduce((s, c) => s + c.weight, 0);
  const weighted = known.reduce((s, c) => s + c.weight * c.value, 0);

  return totalWeight === 0 ? 0 : Math.round((weighted / totalWeight) * 100);
}
