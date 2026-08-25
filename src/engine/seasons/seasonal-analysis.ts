export interface SeasonalEvidence {
  event: string;
  month: string;
  indicators: string[];
  confidence: number;
}

export function evaluateSeasonalFit(evidence: SeasonalEvidence[]) {
  const score = evidence.reduce((sum, item) => sum + item.confidence, 0) / Math.max(evidence.length, 1);

  return {
    score,
    evidenceCount: evidence.length,
  };
}
