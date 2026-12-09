# Maru AI Operations installation evidence

This record covers all 45 resource cards in the [Maru directory](https://maruaioperations.com/links): 69 GitHub link occurrences, 64 distinct linked repositories, all 27 requested names, and 37 additional projects. Courses, PDF guides, prompts, held account-based sites, and services without an installable codebase were excluded from package counts. Homepage/sponsor pages did not add installable repositories. A license label describes upstream license evidence where available, not legal clearance to redistribute a model, extension, or dependency.

## Boundaries and mapping

- Existing cloud notebook: **HEY-AFU-AGENT-2.ipynb**. Install cells were appended in place, not a copied/new notebook. It reached the CPU backend: Linux x86_64, Python 3.13.18, 2 logical CPUs, 12.67 GB reported RAM, 115,552,153,600 bytes initially free. The system Node is 22.23.5/npm 11.21.3. The isolated retry uses official Node 24.16.0 (linux-x64 archive SHA-256 `d804845d34eddc21dc1092b519d643ef40b1f58ec5dec5c22b1f4bd8fabde6c9`), without replacing system Node. No accelerator requested or billing action taken.
- The notebook source and visible installation outputs were saved to Drive. App binaries, venvs, npm lockfiles, wheel reports and install logs under `/content/hey-afu-maru-batch-*` are **temporary**, not a permanent installation or scheduled worker. The GitHub [one-package installer](../scripts/colab-maru-install-only.py) is a reproducible reference, not executed on GitHub. Top-level packages are pinned; npm transitive resolutions and pip wheel reports are generated per run, not guaranteed to be identical across future clean runs. No CLI launches, app imports, inference, rendering, functional tests, or dashboard or Hermes connection occurred.
- Current [Hugging Face Spaces documentation](https://huggingface.co/docs/hub/en/spaces-overview) says CPU Basic has no hourly hardware charge, but new Gradio/Docker compute Spaces require a paid plan; Static Spaces are free and do not provide server compute. Sign-in succeeded after the owner reset the password. The signed-in create form confirmed private Static enabled and Docker/Gradio disabled as paid. No Space was created, rebuilt, deployed, or made public. No account changes or charges. Static candidates are Sculta WASM and a reviewed OpenPencil browser build, not server deployments. Preserve any existing Spaces; confirm their actual compute entitlement after secure sign-in and never upgrade without new authorization.
- Service alternatives: use Colab only for eligible interactive install work, not always-on hosting (see [Colab limits](https://research.google.com/colaboratory/faq.html)). Postiz, Firecrawl server, Twenty, Penpot and similar stacks need dedicated persistent compute/databases; defer if no already-entitled private host. Desktop or physical hardware tools are not replaced by a demo. Clients, skills, and CLIs are not reported as deployed services.
- No model checkpoint was installed in this pass. The selected package installs did not require weights; workflow-specific model licenses, storage and CPU/GPU limits must be reviewed separately. No private notebook URLs, credentials, tokens, provider data, or model files are in this public report.
- Future Hermes integration: pin each adapter/transport, require per-tool permissions, isolate providers and secrets, use zero-cost approved credentials only, preserve private stores, and obtain separate authorization before functional tests or exposure to the dashboard.

## Initial verified checkpoint

- **64 projects**, **13 new Colab package installs**, **3 historical installs** not repeated (n8n, Ollama, Kokoro), **10 incompatible with both targets**, **1 failed** (Paperclip), **37 pending, staged for review, or source-only**. Paperclip first returned `EBADENGINE` on Node 22; its isolated Node 24.16.0 retry timed out after 160 seconds. OpenClaw’s npm package installed with lifecycle scripts disabled, not a gateway deployment. **0 Hugging Face deployments**, ₹0 additional spending.
- Measured package files for the completed installs: **3,241,681,652 bytes**; excludes pip/npm caches, temporary archives, and separate Node 24. No functional testing or model inference was performed.
- [Full per-project CSV](maru-install-inventory.csv).

| Package | Version | Installed bytes | Scope |
|---|---:|---:|---|
| [sculta-3d](https://github.com/wrong-nebula/sculta) | 0.4.6 | 1586416 | WASM/CLI/MCP package only; no executable launched |
| [graphifyy](https://github.com/Graphify-Labs/graphify) | 0.9.129 | 190443297 | 31 distributions; no graph operation |
| [skillspector](https://github.com/NVIDIA/SkillSpector) | 2.13.8 | 272607826 | 76 distributions; no scan |
| [firecrawl-py](https://github.com/firecrawl/firecrawl) | 4.60.0 | 32217440 | 26 distributions; client SDK only, not Firecrawl self-host |
| [browser-use](https://github.com/browser-use/browser-use) | 1.0.12 | 159897670 | 60 distributions; no browser binary provisioning, browser sessions or LLM |
| [cli-anything-hub](https://github.com/HKUDS/CLI-Anything) | 0.4.1 | 4795161 | Hub manager only; no individual harnesses or target desktop applications |
| [@open-pencil/cli](https://github.com/open-pencil/open-pencil) | 0.18.0 | 188445356 | CLI package and dependencies only, not desktop editor |
| [hyperframes](https://github.com/heygen-com/hyperframes) | 0.10.29 | 104242487 | CLI package and dependencies only; no browser setup or rendering |
| [opencode-linux-x64](https://github.com/anomalyco/opencode) | 1.19.6 | 215845040 | Native CLI binary; registry SHA-512 verified; no provider sign-in |
| [@alibaba-group/open-code-review](https://github.com/alibaba/open-code-review) | 1.14.10 | 65451894 | CLI package incl. npm-resolved dependencies; no code scans or provider calls |
| [agent-browser](https://github.com/vercel-labs/agent-browser) | 0.45.0 | 23531764 | CLI package incl. npm-resolved dependencies; chromium/browser workflows not launched |
| [mpt](https://github.com/harry0703/MoneyPrinterTurbo) | 1.3.12 | 1375725700 | wheel package and dependencies; no models downloaded, keys configured, or videos generated |
| [openclaw](https://github.com/openclaw/openclaw) | 2026.12.6 | 606891601 | Package and dependency tree only; isolated Node 24.16.0; no gateway, agents, credentials, or plugin activation |

## Follow-up: 2026-12-09 UTC

- **14 confirmed temporary Colab package installs** (3,253,258,367 package bytes), **3 historical**, **10 incompatible with both targets**, **1 partially installed/unconfirmed** (Paperclip), and **36 pending, staged, or source-only**. The 64-project total is unchanged.
- Chrome DevTools MCP 1.15.0 installed in AGENT-2: 11,576,715 bytes, Apache-2.0, Node 22.23.5, npm lifecycle scripts disabled, npm metadata check passed, lockfile SHA-512 integrity matched the registry. No browser or MCP server was launched.
- Paperclip 2026.1207.0 package files were found after the timeout. Existing files were not reinstalled. Manifest version matched and filtered npm metadata returned exit 0; no lockfile is present, so full installation is not confirmed. Its 2,870,746,356 bytes are **not** included in the confirmed package total.
- **0 new Hugging Face deployments**. The signed-in free account's new-space form still disables Gradio and Docker. No eligible existing private CPU Space was identified; no existing Space was modified. Static is not a substitute for backend compute. ₹0 additional spending. No functional tests, inference or dashboard changes.
