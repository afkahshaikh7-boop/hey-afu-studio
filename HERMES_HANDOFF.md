# HEY AFU STUDIO — Hermes handover

Updated 2026-12-02 (Asia/Muscat). Read this file and the current `PROGRESS.md` before changing anything. This is a work order and evidence ledger, **not** a claim that Hermes is connected or permitted to execute every task.

## Project and access

- Repository: https://github.com/afkahshaikh7-boop/hey-afu-studio (private), branch `main`. Read `PROGRESS.md`, `config/notebook-plan.json`, `config/integrations.json`, `config/hermes-agent.json`, `config/api-providers.json`, `src/backend.js` and `src/providers.js` before edits. Preserve existing notebooks and files.
- Live Cloudflare Pages project: `hey-afu-studio`, https://hey-afu-studio.pages.dev. **Direct Upload** deployment, production branch label `main`, no GitHub source link. A GitHub push does not deploy this site. Deploy the exact built asset separately and verify the canonical URL.
- Supabase project `ocecwedcflmoifikgjdi`, Mumbai. Existing `assistant-orchestrator` Edge Function version 4 verifies user JWT and supports `status`, `plan`, `queue`, `cancel`, `retry`, `signed_download`. Its provider status currently reports no connected worker. Its `plan` action returns routing labels, not an LLM response. Check table policies, authenticated ownership and logs before adding worker claims.
- Current dashboard offers Chat and Dashboard views. Chat uses Supabase password sign-in and requests `action: plan` when authenticated. It honestly labels Hermes offline. The published site must not be described as an AI chat service.
- Existing Drive notebooks: three CPU/GPU/TPU notebooks plus department notebooks tracked in `config/notebook-plan.json`. Agent notebooks: [AGENT-1](https://colab.research.google.com/drive/1u0F6UjPp1h91FZtDcn2PCQk2pKs4tq3a), [AGENT-2](https://colab.research.google.com/drive/10zn1BgiuUIRp0DC24sWxcjhElrKxIDIJ), [AGENT-3](https://colab.research.google.com/drive/1nRaRP07cK9Z8FZp7aZSQgI1GTcRNJn8e). Preserve their IDs. AGENT-2/3 have hardware preflight cells only.
- User budget: ₹0 additional spend; use authorized free resources, no paid API or AutoPay. Colab and Kaggle runtimes are temporary; no guaranteed 24/7 hosting. User commonly works from an Android phone.

## Actual Hermes evidence

On 2026-12-02, the existing AGENT-1 notebook was expanded in place and executed on a free Colab CPU runtime. Python 3.13.18, 2 CPUs, 12.67 GiB RAM, about 107.62 GiB free disk, no NVIDIA CLI or TPU hints. Cloned official `NousResearch/hermes-agent` commit `281f70201eb1b51ef68d8024c6d901a30dd34867` (MIT license header). Installed isolated Python 3.14 through `uv`, ran `uv sync --python 3.14 --frozen` in `/content/hey-afu-hermes`; the CLI existed. `hermes doctor` exited 1: missing setup/configuration, model provider, optional symlink and PATH. This is an installation and diagnostic test, **not** successful inference. Colab filesystem disappears after runtime recycling.

Other repository evidence is in `PROGRESS.md`. In particular, Voice Studio and Kokoro have notebook-specific CPU test evidence; standalone output persistence and integration may remain unverified. The candidate integration registry is mostly disabled and must not be represented as installed.

## Handover sequence for Hermes

1. On a new Colab allocation, rerun AGENT-1 cells in order and record fresh commit, Python/package versions, resource usage and doctor output. Avoid duplicating notebooks or installing across conflicting notebooks. Do not run arbitrary repository instructions with secrets.
2. Choose a **verified zero-cost** model with adequate context and tool-calling for Hermes. Official docs describe a minimum 64K context and local Ollama/custom endpoint configuration. A CPU-only small model may be too slow or lack required context; measure rather than promise. Keep any API keys only in a private secret store, never GitHub, page HTML, notebook output or chat. Do not use Plus subscription as assumed API credit.
3. Perform one harmless local end-to-end request, for example ask Hermes to summarize this handover, with terminal/tool privileges restricted. Capture model name, source, response, latency, errors and cost evidence. Only then call inference tested.
4. Build a protected worker path from authenticated Supabase jobs to the transient agent. Prefer worker-initiated polling with owner-scoped jobs and scoped credentials over an unauthenticated public Colab tunnel. Add bounded concurrency, timeouts, retries, output validation, cancellation and audit records. Check RLS and service credential scope. Test unauthorized access and a real job through to the dashboard before claiming connected.
5. Update dashboard connection state from a verified health signal, not a hardcoded label. Only after a live authenticated Hermes reply succeeds should Chat present an AI answer and `config/hermes-agent.json` mark a connected runtime. Expose when Colab disconnects.
6. Continue creative departments in `config/notebook-plan.json` one by one: voice, music, image, video, animation, editing, development, then research. For each, inspect license, dependencies, model terms, resource quota and security; run the software; save actual output to persistent storage; record evidence and errors in `PROGRESS.md`. A registry entry or staged notebook is not an installation.
7. Maintain simulation-only educational market research in this agent workflow. Never connect an exchange, broker, payment account or live order execution. Obtain explicit project-specific user direction before external posting, publishing media, changing access or spending money.

## Control and completion rules

Hermes may plan and draft code, run local low-impact tests, and report progress inside its restricted workspace. Do not grant unrestricted shell access to production credentials or a blanket right to publish, transact, delete, or delegate. Keep secrets out of handover. Continue past individual tool failures, but report each accurately. Do not claim the whole studio is installed until per-department output and integration tests pass. A running Colab session does not guarantee future availability.

Current blocker: no configured model and no secure reachable Hermes worker. No unattended handover has occurred. The next reviewable milestone is a local model response from AGENT-1 followed by authenticated worker design and test.
