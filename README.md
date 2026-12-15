# WAGERX MVP starter

Mobile-first Next.js prototype and prediction-engine foundation.

## What's included
- Responsive WAGERX dashboard; explicitly shows that live feeds are not connected.
- Sport and pick data types for eight sports.
- Odds conversion, implied probability and expected-value calculations.
- Publication gates for stale data, unvalidated models, small samples and uncertain injuries.
- Protected cron endpoint scaffold.
- Supabase SQL schema for picks and results.

## Important: not production-ready
This project does **not** contain live sports feeds, trained models, automated result grading, subscriptions, or a deployed app. The provider adapter deliberately returns no candidates. Do not enter fabricated odds or probabilities and do not advertise picks from this scaffold.

The model utility evaluates a probability supplied by a model; it does not generate a prediction. Before publishing:
1. Obtain a data contract that permits commercial use and public display.
2. Build a separate model for each sport and market.
3. Backtest chronologically and validate out-of-sample; prevent data leakage.
4. Calibrate probabilities and set publication thresholds from evidence.
5. Add reliable event/result feeds, immutable odds snapshots and grading.
6. Add authentication, payment entitlements, monitoring and security review.
7. Obtain legal review for paid picks and affiliate activity in Pennsylvania.

## Run locally
Requires Node.js 20+.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Cron endpoint
Set `CRON_SECRET` in the server environment. Invoke:

```bash
curl -H "Authorization: Bearer YOUR_SECRET" http://localhost:3000/api/cron
```

The current provider returns an empty list, so the expected result is `no_qualifying_picks`.

## Budget approach
Use free tiers for development only, monitor usage and pause services you don't need. Free-tier terms may prohibit commercial use. Keep total paid services below $100/month and do not subscribe to premium feeds until their coverage and commercial rights have been confirmed.
