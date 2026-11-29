# HEY AFU STUDIO — Development Progress

Updated: 2026-11-29 (Asia/Muscat)

## Completed and verified
- Inspected private repository `main` with administrator, push, pull and maintain permissions.
- Created isolated branch `dev/master-assistant-20261129`; production `main` was not modified.
- Reviewed existing architecture and source files.
- Supabase project `ocecwedcflmoifikgjdi` is active; existing five tables retain RLS.
- Deployed Supabase Edge Function `assistant-orchestrator` with JWT verification enabled.
- Verified unauthenticated Edge Function requests return HTTP 401.
- Added safe natural-language capability routing and authenticated queue submission.
- Added mobile-friendly assistant UI with sign-in, planning, queue submission and job refresh.
- Added hard policy restrictions for paid providers, AWS, Oracle Cloud and live trading.
- Draft pull request: https://github.com/afkahshaikh7-boop/hey-afu-studio/pull/1

- Added `src/research.js` for offline moving-average paper simulation; verified it contains no brokerage or live-order path.
- Added `package.json` and `tests/smoke.test.js`; local Node test run passed 3/3.
- Created separate Cloudflare Pages development project `hey-afu-studio-dev` (free standard configuration) without changing production.\n\n## Working integrations
- GitHub source control: verified.
- Supabase authenticated backend and Edge Function: verified.
- Existing job queue schema: available.
- Development UI contains assistant calls to the Edge Function.
- Provider-neutral routing: implemented.

## Tests
- Cloudflare production endpoint: HTTP 200 previously verified.
- Supabase project: ACTIVE_HEALTHY.
- Edge Function without auth: HTTP 401, expected.
- Development branch source inspection: assistant panel, sign-in call and Edge Function invocation all present.
- Authenticated browser and mobile deployment tests: pending.

## Development deployment status

- Development Pages project exists at `hey-afu-studio-dev.pages.dev` but has no deployment yet.
- Git-connected project creation was blocked by Cloudflare's internal Git installation error; direct-upload deployment remains pending.

## Not completed
- No AI provider key or zero-cost allowance is verified.
- No GPU/CPU processing worker is connected.
- No real video, image, music or voice generation has been executed.
- Private Supabase Storage bucket `studio-outputs` is configured with a 50 MB limit, allowlisted media/document MIME types, and owner-folder RLS policies. Signed media download is not yet wired.
- Production deployment remains unchanged.
- No live brokerage access is configured.

## Next tasks
1. Create a separate Cloudflare development deployment from this branch.
2. Run authenticated mobile smoke tests.
3. Add private storage and signed-download adapter.
4. Connect and verify an eligible free processing worker.
5. Test a small output, then process the queued 60-second video.
6. Review and merge only after development tests pass.
