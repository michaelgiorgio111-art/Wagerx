import { NextRequest, NextResponse } from "next/server";
import { fetchCandidates } from "@/lib/provider";
import { evaluateCandidate } from "@/lib/model";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const secret = process.env.CRON_SECRET;
  const supplied = request.headers.get("authorization");

  if (!secret || supplied !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const candidates = await fetchCandidates();
  const evaluated = candidates.map(candidate => evaluateCandidate(candidate));
  const approved = evaluated.filter(
    (result): result is Extract<typeof result, { eligible: true }> => result.eligible
  );

  // TODO: Persist approved picks to Supabase with source timestamps and odds snapshots.
  // TODO: Publish only after persistence and duplicate-event checks succeed.
  // Current provider returns no candidates, so this route cannot publish picks.
  return NextResponse.json({
    status: approved.length ? "candidates_ready_for_persistence" : "no_qualifying_picks",
    received: candidates.length,
    eligible: approved.length,
    rejected: evaluated.length - approved.length,
    message: "No picks are published until a licensed data provider, validated model and persistence are connected."
  });
}
