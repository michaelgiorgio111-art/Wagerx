import type { Candidate } from "./types";

/**
 * Intentionally empty adapter. Connect a data vendor only after confirming
 * commercial display rights, sport/market coverage, historical data and cost.
 * Never replace this with fabricated odds or generated events.
 */
export async function fetchCandidates(): Promise<Candidate[]> {
  return [];
}
