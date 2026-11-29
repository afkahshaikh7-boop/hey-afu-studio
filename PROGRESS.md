# HEY AFU STUDIO — Development Progress

Updated: 2026-11-29 (Asia/Muscat)

## Completed and verified
- Inspected private repository `afkahshaikh7-boop/hey-afu-studio` and preserved production `main`.
- Created isolated branch `dev/master-assistant-20261129`; production was not modified.
- Reviewed existing architecture and source files.
- Supabase project `ocecwedcflmoifikgjdi` is ACTIVE_HEALTHY; existing five tables retain RLS.
- Deployed Edge Function `assistant-orchestrator` with JWT verification enabled; current active version is 4.
- Verified unauthenticated Edge Function requests return HTTP 401.
- Added safe natural-language routing, authenticated queue submission, cancellation, bounded retry, private signed downloads, and provider-status reporting.
- Added mobile-friendly assistant UI with sign-in, planning, queue submission, provider readiness, job refresh, cancel and retry controls.
- Added hard policy restrictions for paid providers, AWS, Oracle Cloud and live trading.
- Added `src/research.js` for offline moving-average paper simulation; no brokerage or live-order path.
- Added `package.json` and `tests/smoke.test.js`; local Node test run passed 3/3.
- Created separate Cloudflare Pages development project `hey-afu-studio-dev`; production project remains separate.
- Configured private Supabase Storage bucket `studio-outputs` with 50 MB limit, media/document MIME allowlist, owner-folder policies and signed-download support.
- Draft pull request remains open: https://github.com/afkahshaikh7-boop/hey-afu-studio/pull/1

## Working integrations
- GitHub source control: verified.
- Supabase project and RLS: verified.
- Supabase Edge Function v4: active; JWT required.
- Existing job queue schema: available.
- Development UI calls the Edge Function.
- Provider-neutral routing: implemented.
- Cloudflare development deployment `aa4909af` succeeded and live HTML was verified HTTP 200 with provider readiness controls.

## Current queue
- One existing job is confirmed queued: `602664d4-8d52-4fec-9fc6-6985fdf6f3d3`.
- Job request: 60-second Hindi AI video.
- Attempts: 0; estimated cost: INR 0.00.
- It remains queued because no authorized processing worker is connected.

## Latest provider readiness
- Policy status: free-only, no paid requests, no AutoPay, no AWS, no Oracle Cloud, no live trading.
- Gemini, Groq, Qwen, OpenRouter, GPT API and Hugging Face: not marked configured because no verified free allowance/authorized worker is present.
- Processing worker: not connected. Colab/Kaggle notebooks are not used as unauthorized permanent servers.

## Tests and verification
- Production website endpoint previously returned HTTP 200.
- Supabase project status: ACTIVE_HEALTHY.
- Edge Function unauthenticated request: HTTP 401, expected.
- Local smoke tests: 3/3 passed.
- Development deployment: HTTP 200; new provider readiness controls present.
- Authenticated browser/mobile tests: pending because no secure authenticated session was provided.
- Real media generation: not completed; no compatible authorized worker/provider is connected.

## Not completed
- No AI provider key or zero-cost allowance is verified.
- No GPU/CPU processing worker is connected.
- No real video, image, music or voice generation has been executed.
- No production deployment change or PR merge.
- No live brokerage access is configured or allowed.

## Next tasks
1. Run authenticated mobile smoke tests after secure sign-in.
2. Connect an eligible ephemeral free worker only through an authorized notebook/session.
3. Test a small output, validate it, then process the queued 60-second video.
4. Review and merge only after development tests pass and deployment changes are authorized.
