# HEY AFU STUDIO — Development Progress

Updated: 2026-11-29 (Asia/Muscat)

## Completed and verified
- Inspected private repository `afkahshaikh7-boop/hey-afu-studio` and preserved production `main`.
- Created isolated branch `dev/master-assistant-20261129`; production was not modified.
- Supabase project `ocecwedcflmoifikgjdi` is ACTIVE_HEALTHY; existing five tables retain RLS.
- Edge Function `assistant-orchestrator` version 4 is active with JWT verification.
- Verified unauthenticated Edge Function requests return HTTP 401.
- Added natural-language routing, authenticated queue submission, cancellation, bounded retry, private signed downloads and provider-status reporting.
- Added mobile-friendly assistant UI with sign-in, planning, queue, readiness, refresh, cancel and retry controls.
- Added hard restrictions for paid providers, AWS, Oracle Cloud and live trading.
- Added offline moving-average research simulation with no brokerage/live-order path.
- Added `package.json` and smoke tests; prior local run passed 3/3.
- Created separate Cloudflare Pages development project `hey-afu-studio-dev`; production remains separate.
- Configured private Supabase Storage bucket `studio-outputs` with owner-folder policies and signed downloads.
- Added `config/integrations.json` with free-only policy, prioritized tools, repository inventory and explicit unverified statuses.
- Added `src/integrations.js` with safe integration selection, policy validation and job-spec generation.
- Added `tests/integrations.test.js` covering free-only policy, prioritized tool registration and live-trading/unverified-tool blocking.
- Draft pull request remains open: https://github.com/afkahshaikh7-boop/hey-afu-studio/pull/1

## Working integrations
- GitHub source control: verified.
- Supabase project/RLS: verified.
- Supabase Edge Function v4: active; JWT required.
- Existing job queue schema: available.
- Provider-neutral routing and safe integration registry: committed.
- Cloudflare development deployment `aa4909af`: succeeded; live HTML HTTP 200 and readiness controls verified.

## Current queue
- Existing job `602664d4-8d52-4fec-9fc6-6985fdf6f3d3` is queued.
- Request: 60-second Hindi AI video.
- Attempts: 0; estimated cost: INR 0.00.
- It remains queued because no authorized processing worker is connected.

## Tool and runtime status
- FFmpeg, Manim, Remotion, Motion Canvas, Blender and ComfyUI are registered but remain `runtime_check_pending` or `worker_pending`.
- Purchased licenses do not establish a runtime, GPU worker or API allowance; no installation is claimed without an actual check.
- The selected local execution runtime became unavailable during binary checks.
- No provider key or zero-cost allowance is verified.
- No GPU/CPU processing worker is connected.
- No real video, image, music or voice output has been executed.

## Financial safety
- Financial repositories remain educational/offline/simulation-only.
- Live trading, brokerage credentials and automatic financial transactions are disabled.

## Remaining tasks
1. Restore an authorized execution runtime or connect an ephemeral eligible GPU session.
2. Run version/license/dependency checks and actual tool smoke tests.
3. Test a small output, validate it, then process the queued video.
4. Run authenticated mobile tests after secure sign-in.
5. Review and merge only after development tests pass and deployment changes are authorized.
