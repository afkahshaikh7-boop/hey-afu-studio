# Hermes, n8n and Supabase connection plan

Updated 2026-12-02 (Asia/Muscat). This is an implementation gate, not a live connection.

## Verified today
- Hermes one-shot on a free temporary T4 returned a correct short reply in 204.4 seconds; no handover file read or tool task yet.
- n8n Community Edition 2.49.9 was installed from npm in an isolated temporary Node 24 workspace and started bound to 127.0.0.1:5678. GET /healthz returned HTTP 200 with {"status":"ok"}. The trial process was stopped. Package install reported peer/deprecation warnings and that npm distribution is deprecated since v3 in favor of the official Docker image. No account, public listener, workflow, credential, webhook or persistent host was created.
- Supabase assistant-orchestrator v4 verifies user JWT, supports status/plan/queue/cancel/retry/signed_download, but has no worker claim/completion actions. public.studio_jobs has owner RLS for SELECT/INSERT/UPDATE, and no separate worker execution result/heartbeat schema. Current status is hardcoded disconnected.

## Required secure implementation
1. Create a worker-specific trust boundary and migration, with narrowly scoped job claim, heartbeat and completion functions. Worker identity must be verifiable server-side; use short-lived or scoped credentials, store secrets only in provider secret stores, rotate/revoke them, never put service-role credentials in Colab notebooks, n8n workflow JSON, GitHub or the Pages client.
2. Make claims atomic and owner-scoped, cap attempts and deadlines, reject duplicate completion, enforce payload size and allowlisted task kind, keep an audit trail, and validate output paths under the owner's private storage prefix. Users must not be able to forge a worker completion through their existing owner UPDATE policy; tighten or separate state transitions before trusting status.
3. Worker initiates outbound HTTPS requests to Supabase; do not expose Colab/Ollama/n8n via a public tunnel. n8n coordinates only allowlisted jobs and calls the protected backend with its own scoped credential. Hermes runs with a limited file/toolset profile and no production secrets. Never pass arbitrary user text as shell commands.
4. Provide a real health heartbeat with expiration. The dashboard shows connected only if the worker responds and an authenticated test job completes. On Colab disconnect, return offline. Keep planner labels distinct from model answers.
5. n8n production needs an eligible persistent host, durable database and credential encryption key, TLS, access control, backup/restore and free quota/terms verification. The localhost trial does not satisfy these. Do not deploy its editor or webhook endpoint publicly without protection. A Direct Upload Cloudflare Pages site cannot run the n8n server.
6. Test authorized owner job, other-owner rejection, unauthenticated request rejection, cancelled job, retry cap, process restart and lost heartbeat. Then verify the canonical Pages chat receives a real reply before enabling integration flags.

## Hermes handover and speed
Run the existing AGENT-1 setup only on a newly allocated eligible free GPU. Restore the current HERMES_HANDOFF.md in a scratch folder without credentials and have Hermes read it with a restricted file-only toolset, then perform a small local code task and verify its output independently. Do not claim that the earlier one-sentence reply read the file. Measure fixed prompt with `hermes prompt-size`; restrict toolsets (for example file for a read-only handover task), lower reasoning effort only where response quality still passes, and avoid cloud fallbacks. The upstream local Ollama guide says the fixed system prompt and tool schemas can dominate prefill time. A smaller prompt can reduce latency, but no improved number has been measured yet.

## Voice Studio gate
The repository records actual Kokoro, Piper, eSpeak NG and selected DSP/VAD tests, with standalone output persistence still incomplete. The requested 26-item remainder is not identified as a canonical list in the inspected project files. Reconcile the exact names before claiming a count. Test each in an isolated notebook with version, model license, hardware, input, output integrity and persistent storage; keep unavailable tools disabled. Dashboard should list verified test evidence separately from live connected job capability.
