# HEY AFU STUDIO — Development Progress

Updated: 2026-11-29 (Asia/Muscat)

## Completed and verified
- Preserved production `main`; all work remains on `dev/master-assistant-20261129`.
- Supabase project `ocecwedcflmoifikgjdi` is ACTIVE_HEALTHY with existing RLS.
- Edge Function `assistant-orchestrator` version 4 is active with JWT verification.
- Verified unauthenticated Edge Function requests return HTTP 401.
- Added natural-language routing, authenticated queue submission, cancellation, bounded retry, private signed downloads and provider-status reporting.
- Added mobile-friendly assistant UI with sign-in, planning, queue, readiness, refresh, cancel and retry controls.
- Added restrictions for paid providers, AWS, Oracle Cloud and live trading.
- Added offline moving-average research simulation with no brokerage/live-order path.
- Added private `studio-outputs` storage with owner-folder policies and signed downloads.
- Added `config/integrations.json`, `src/integrations.js` and integration safety tests.
- Draft pull request: https://github.com/afkahshaikh7-boop/hey-afu-studio/pull/1

## Verified working
- GitHub source control.
- Supabase project/RLS and Edge Function.
- Provider-neutral routing and safe integration registry.
- Cloudflare development deployment `aa4909af`: HTTP 200 and readiness controls verified.
- Earlier local smoke tests: 3/3 passed.

## Current queue
- Job `602664d4-8d52-4fec-9fc6-6985fdf6f3d3` remains queued.
- Request: 60-second Hindi AI video.
- Attempts: 0; estimated cost: INR 0.00.
- No worker is connected to claim it.

## Actual installation status
- The execution environment was tested and returned: `No usable execution environment is available`.
- Therefore FFmpeg, Manim, Remotion, Motion Canvas, Blender and ComfyUI were not installed or tested in this execution.
- `config/integrations.json` now records `blocked_runtime_unavailable` for CPU tools and `blocked_worker_unavailable` for ComfyUI.
- No installation or generated media is claimed.
- No provider key or zero-cost allowance is verified.

## Financial safety
- Financial repositories remain educational/offline/simulation-only.
- Live trading, brokerage credentials and automatic financial transactions remain disabled.

## Next tasks
1. Restore an authorized execution environment or connect an ephemeral eligible GPU session.
2. Re-run repository license/dependency review, install CPU tools and perform real smoke tests.
3. Connect only verified adapters to the assistant.
4. Test a small output, validate it, then process the queued video.
5. Run authenticated mobile tests after secure sign-in.
