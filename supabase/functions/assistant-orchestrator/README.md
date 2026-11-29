# assistant-orchestrator

Supabase Edge Function deployed for project `ocecwedcflmoifikgjdi`.

## Contract

- Requires a valid Supabase JWT.
- POST `{ "action": "plan", "instruction": "..." }`
- POST `{ "action": "queue", "project_id": "...", "instruction": "...", "payload": {} }`
- POST `{ "action": "cancel", "job_id": "..." }`
- POST `{ "action": "retry", "job_id": "..." }`
- POST `{ "action": "signed_download", "path": "USER_UUID/file.mp4" }`

The function enforces owner scope through Supabase Auth/RLS, caps retries at three, generates signed URLs for private `studio-outputs`, and blocks paid providers, AWS, Oracle Cloud and live trading. Provider credentials are not stored in this repository.

The deployed function is currently version 3. Update the deployed source and this contract together.
