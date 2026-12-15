export type Sport = "NFL" | "NBA" | "UFC" | "MLB" | "NHL" | "SOCCER" | "NCAAF" | "NCAAB";

export interface Candidate {
  id: string;
  sport: Sport;
  event: string;
  market: string;
  selection: string;
  americanOdds: number;
  modelProbability: number; // Must come from a validated, sport-specific model.
  dataFresh: boolean;
  injuryStatus: "confirmed" | "uncertain" | "not_applicable";
  modelValidated: boolean;
  modelSampleSize: number;
  analysis: {
    summary: string;
    statistics: string[];
    matchup: string[];
    injuries: string[];
    risks: string[];
    reasoning: string;
  };
}

export interface EvaluatedPick extends Candidate {
  decimalOdds: number;
  impliedProbability: number;
  expectedValue: number;
  evaluatedAt: string;
}
