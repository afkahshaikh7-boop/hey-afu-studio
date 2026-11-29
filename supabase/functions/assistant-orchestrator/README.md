# assistant-orchestrator

Supabase Edge Function deployed for project `ocecwedcflmoifikgjdi`.

## Contract

- Requires a valid Supabase JWT.
- POST `{ "action": "status" }` reports policy, configured providers, and worker connectivity without exposing secrets.
- POST `{ "action": "plan", "instruction": "..." }`
- POST `{ "action": "queue", "project_id": "...", "instruction": "...", "payload": {} }`
- POST `{ "action": "cancel", "job_id": "..." }`
- POST `{ "action": "retry", "job_id": "..." }`
- POST `{ "action": "signed_download", "path": "USER_UUID/file.mp4" }`

The function enforces owner scope through Supabase Auth/RLS, caps retries at three, generates signed URLs for private `studio-outputs`, and blocks paid providers, AWS, Oracle Cloud and live trading. Provider credentials are not stored in this repository.

The deployed function is version 4, active with JWT verification enabled. The status response currently reports no verified free provider allowance and no authorized ephemeral processing worker; this is an honest readiness state, not a generated-output claim.
