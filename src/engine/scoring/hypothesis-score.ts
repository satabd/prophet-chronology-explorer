export interface HypothesisCriterion {
  name: string;
  weight: number;
  value: number;
}

export function calculateHypothesisScore(criteria: HypothesisCriterion[]) {
  const totalWeight = criteria.reduce((s, c) => s + c.weight, 0);
  const weighted = criteria.reduce((s, c) => s + c.weight * c.value, 0);

  return totalWeight === 0 ? 0 : Math.round((weighted / totalWeight) * 100);
}
