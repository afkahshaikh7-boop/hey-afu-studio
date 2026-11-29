# HEY AFU STUDIO — Development Progress

Updated: 2026-11-29 (Asia/Muscat)

## Completed and verified
- Inspected private repository `main` with administrator, push, pull and maintain permissions.
- Recovered and reviewed `docs/architecture.md`, `index.html`, `src/backend.js`, and `src/providers.js`.
- Created isolated branch `dev/master-assistant-20261129`; production `main` was not modified.
- Supabase project `ocecwedcflmoifikgjdi` is active and RLS is enabled on the existing five tables.
- Deployed Supabase Edge Function `assistant-orchestrator` with JWT verification enabled.
- Verified unauthenticated requests are rejected with HTTP 401.
- Function supports safe planning and authenticated queue submission using existing `studio_jobs`.
- Financial requests are routed to offline research only; live trading is blocked.
- Hard policy flags block paid providers, AWS and Oracle Cloud.

## Working integrations
- GitHub source control: verified.
- Supabase authenticated backend: deployed function verified.
- Existing queue schema: available.
- Provider-neutral routing: implemented in Edge Function.

## Not completed
- No AI provider key or zero-cost allowance is verified.
- No GPU/CPU processing worker is connected.
- No real video, image, music or voice generation has been executed.
- No private storage bucket or signed media download has been configured.
- No production deployment change has been made.
- No live brokerage access is configured.

## Tests
- Cloudflare production endpoint: HTTP 200 previously verified.
- Supabase project status: ACTIVE_HEALTHY.
- Edge Function no-auth test: HTTP 401, expected.
- Cross-user authorization: requires authenticated account test.
- Mobile UI test: pending development deployment.

## Required next steps
1. Add the assistant UI and backend call on this branch.
2. Add authenticated integration tests.
3. Connect an eligible, verified free worker.
4. Test a small non-sensitive output, then the queued video.
5. Open a pull request for review; do not merge to `main` automatically.
