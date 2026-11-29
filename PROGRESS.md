# Development progress

Updated: 2026-11-29

## Verified project state
- Latest GitHub main commit inspected: 284eff6f1bd47c97f94f2c4b44b7d196158d7140 ("Document runtime prerequisites and production gates").
- Repository contains 23 tracked source, test, script, configuration, and documentation files; 25 integration candidates are registered and all remain disabled.
- The selected workspace had no checkout. Direct clone of the private repository failed because Git credentials are unavailable. Tracked files were fetched through the authorized GitHub connection and tested from a temporary local copy.
- Node.js v24.22.3, FFmpeg, and FFprobe are available in the local execution environment.

## Completed and evidenced
- Executed `node scripts/verify-local.mjs` against the current main files: PASS, 8 tests passed, 0 failed.
- Render smoke: PASS; H.264 MP4, 360x640, 3 seconds, 4,160 bytes.
- Audio smoke: PASS; generated synthetic 440 Hz tone MP3, 44.1 kHz, 5.041633 seconds, 40,559 bytes. This is a technical tone test, not original AI music.
- Composition smoke: PASS; H.264/AAC MP4, 360x640, 5 seconds, 60,650 bytes. This is synthetic color and tone test media.
- Local preview script: PASS; 360x640 H.264 MP4, 5 seconds. Temporary file path: /tmp/studio-preview-qLfCee/preview.mp4; not persisted to private storage.
- Supabase project ocecwedcflmoifikgjdi is ACTIVE_HEALTHY in ap-south-1.
- Supabase has five observed public tables: studio_projects, studio_jobs, studio_assets, studio_expenses, studio_logs. RLS is enabled on each. Read-only queue summary found one queued row whose kind is free text; no job was claimed or changed.
- Storage bucket `studio-outputs` exists and is private (50 MiB/object); allowed MIME types include MP4/WebM, MPEG/WAV, PNG/JPEG, JSON and plain text. Owner-scoped SELECT/INSERT/UPDATE/DELETE policies are present. Bucket currently has zero objects. No real upload, signed URL or quota-monitoring workflow was exercised.
- `studio_claim_job()` uses an atomic UPDATE over a `FOR UPDATE SKIP LOCKED` candidate, increments attempts and limits claims to attempts below 3. It is SECURITY INVOKER with EXECUTE granted to `service_role` only. No production claim was made; recovery for stale running jobs and worker timeout/resource handling are not verified.
- Active Supabase Edge Function `assistant-orchestrator` v4 requires JWT and provides status/plan/queue/cancel/retry/signed-download actions. It states providers and worker are unconfigured; its CORS allowlist names only the production Pages origin, signed URLs expire after 600 seconds, and its queue action writes kind `assistant_orchestration` with `instruction` in the payload. The checked-in worker accepts only video/music/animation/image and expects `payload.instructions`; those contracts do not match. The function is not wired into the preview dashboard, and no live function action was invoked.
- Supabase health advisor: no findings. Security advisor: warning that leaked-password protection is disabled. No auth setting changed. Performance advisor: four unused indexes (informational).

## Not completed / blockers
- No third-party creative repository or AI model has been installed, executed, or enabled. Initial GitHub repository metadata review: of the 14 creative candidates, 12 report SPDX licenses (MIT, Apache-2.0 or GPL-2.0/GPL-3.0); Blender and Remotion report NOASSERTION. All listed repos report active, but this was not a dependency/security review. No candidate is approved for installation; license texts, dependencies, supply-chain risk, model terms, hardware, free allowance and runtime remain to be verified.
- No AI-generated image, model-generated music, narration, subtitled video, or actual AI video was produced. Smoke media uses FFmpeg synthetic sources only.
- No production queue job was run. Worker requires trusted server-only credentials, secure job-claim RPC, reviewed adapters, private storage upload and validation, recovery/timeouts, and confirmed free compute; these are not configured/verified in the current runtime.
- Authentication, cross-user access control, signed download URLs, storage quota, and job submission are not end-to-end tested. Schema inspection alone is not proof of policy behavior. A static contract mismatch exists: the Edge Function queues kind `assistant_orchestration` and `payload.instruction`, while `src/worker.js` only accepts video/music/animation/image and reads `payload.instructions`; worker cannot process that Edge Function job shape as written.
- No authorized Colab, Kaggle, Hugging Face, Google Cloud, Azure, Groq, OpenRouter, Google AI Studio, Vercel, or Render session/quota was available to verify here. Cloudflare has one connected standard account and two Pages projects (production `hey-afu-studio`, separate `hey-afu-studio-dev`); the account has zero standalone Worker scripts. Provider quotas and billing entitlements were not verified.
- Separate Cloudflare Pages preview project `hey-afu-studio-dev` verified: deployment 13b6111e succeeded for commit b2140f20a591dd6dc70f93f5d16121fe4b311db8 and included 23 files. Preview URL: https://13b6111e.hey-afu-studio-dev.pages.dev. Browser check confirmed the planner page renders and labels providers/backend/worker as not connected. This verifies publication and page load only; application-level authentication, database, storage, worker and download behavior remain untested. Mobile layout was not verified at a narrow viewport. Existing production site was not changed.
- GitHub commit status check for b2140f2 returned no status checks; associated GitHub Actions workflow runs returned none.
- Private repository contents could not be cloned locally, so no git commit was created during this turn.

## Next executable tasks
1. Obtain an authorized local checkout or repository write workflow that supports full test execution and safe commits.
2. Align Edge Function, dashboard and worker job-kind/payload contracts, plus preview CORS configuration; verify in a local/test environment before any production function replacement.
3. Add a trusted, free-only worker runtime with timeouts, resource limits, stale-job recovery, output validation and private persistence before completion.
4. End-to-end test authentication and owner-only database/storage access using dedicated test accounts; test file limits, 600-second signed downloads and quota monitoring without touching existing user data.
5. Complete license-text, dependency, security, hardware and quota reviews for creative candidates; install only selected tools after review and run actual adapter tests.
6. Review the 11 financial repositories in detail while keeping them isolated for offline educational simulation only.
7. Produce AI model outputs and website/game prototypes, then validate them and test a separate preview deployment end-to-end before considering production changes.

## Cost and safety
- Additional budget remains ₹0. No paid plans, credits, billing changes, live trading, or production deployments were performed.
- AWS and Oracle Cloud were not used.
- Existing production resources and files were not deleted or changed.
