import type { Candidate, EvaluatedPick } from "./types";

export interface GateConfig {
  minExpectedValue: number;
  minSampleSize: number;
  maxProbability: number;
}

export const DEFAULT_GATES: GateConfig = {
  minExpectedValue: 0.03,
  minSampleSize: 200,
  maxProbability: 0.90
};

export function americanToDecimal(odds: number): number {
  if (!Number.isFinite(odds) || odds === 0) throw new Error("Invalid American odds");
  return odds > 0 ? 1 + odds / 100 : 1 + 100 / Math.abs(odds);
}

export function americanImpliedProbability(odds: number): number {
  if (!Number.isFinite(odds) || odds === 0) throw new Error("Invalid American odds");
  return odds > 0 ? 100 / (odds + 100) : Math.abs(odds) / (Math.abs(odds) + 100);
}

// EV per $1 stake, before any taxes/fees. Probability must be model-produced,
// calibrated and validated; this function does not predict outcomes.
export function expectedValuePerDollar(probability: number, decimalOdds: number): number {
  if (probability <= 0 || probability >= 1) throw new Error("Probability must be between 0 and 1");
  if (decimalOdds <= 1) throw new Error("Decimal odds must exceed 1");
  return probability * decimalOdds - 1;
}

export function evaluateCandidate(
  candidate: Candidate,
  gates: GateConfig = DEFAULT_GATES
): { eligible: true; pick: EvaluatedPick } | { eligible: false; reasons: string[] } {
  const reasons: string[] = [];
  if (!candidate.dataFresh) reasons.push("Odds or supporting data are stale.");
  if (!candidate.modelValidated) reasons.push("Model has not passed out-of-sample validation.");
  if (candidate.modelSampleSize < gates.minSampleSize) reasons.push("Insufficient historical validation sample.");
  if (candidate.injuryStatus === "uncertain") reasons.push("Material injury or availability uncertainty remains.");
  if (!Number.isFinite(candidate.modelProbability) ||
      candidate.modelProbability <= 0 || candidate.modelProbability > gates.maxProbability) {
    reasons.push("Model probability is outside the configured safety range.");
  }

  let decimalOdds = 0;
  let impliedProbability = 0;
  let expectedValue = -1;
  try {
    decimalOdds = americanToDecimal(candidate.americanOdds);
    impliedProbability = americanImpliedProbability(candidate.americanOdds);
    expectedValue = expectedValuePerDollar(candidate.modelProbability, decimalOdds);
  } catch {
    reasons.push("Odds or probability inputs are invalid.");
  }

  if (expectedValue < gates.minExpectedValue) {
    reasons.push("Expected value does not meet the configured publication threshold.");
  }

  if (reasons.length) return { eligible: false, reasons };

  return {
    eligible: true,
    pick: {
      ...candidate,
      decimalOdds,
      impliedProbability,
      expectedValue,
      evaluatedAt: new Date().toISOString()
    }
  };
}
