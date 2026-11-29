# Development progress

Updated: 2026-11-29

## Verified project state
- Latest GitHub main commit inspected before this update: 7885d0c010837ccf95195e3febd6a305dd0fd642 ("Add isolated educational market research dashboard").
- The repository has 25 registered candidates (14 creative, 11 educational financial research); all are disabled with review required.
- No local project checkout was present. The private repository could not be cloned in this workspace, so this session's installations were isolated in /tmp and were not added to the studio or worker.
- Runtime: Node.js v24.22.3, npm 11.19.0, Python 3.12.14; 9 virtual CPUs (AMD EPYC 7763); 9.7 GiB RAM total / 7.7 GiB available. No NVIDIA device, nvidia-smi, CUDA toolkit or TPU device was detected.
- Existing system tools: Blender 4.3.2, FFmpeg 7.1.5 and FFprobe 7.1.5.

## Completed and evidenced
- Prior full local verification (temporary fetched copy of main): `node scripts/verify-local.mjs` PASS, 8 tests passed, 0 failed.
- Prior renderer smoke: H.264 MP4, 360x640, 3 seconds, 4,160 bytes. Prior audio smoke: synthetic 440 Hz MP3, 44.1 kHz, 5.041633 seconds, 40,559 bytes. Prior composition smoke: synthetic H.264/AAC MP4, 360x640, 5 seconds, 60,650 bytes. These are synthetic technical fixtures, not AI-generated media.
- Blender 4.3.2 was already present. Actual CPU Workbench render of a test cube passed: PNG, 256x256 RGBA, 50,896 bytes, saved at /tmp/hey-afu-install-tests/blender-cube.png. The first Eevee attempt produced EGL_BAD_MATCH and stalled; it was stopped. GPU/Eevee capability is not verified.
- dotLottie Web 0.83.2 (MIT) installed in an isolated temporary npm project with lifecycle scripts disabled. Node module import exposed DotLottie and DotLottieWorker. npm production dependency audit reported 0 vulnerabilities. Browser animation rendering could not be tested because the Chromium launcher target was missing. It is not enabled or connected to the worker.
- Motion Canvas core and 2d packages 3.17.2 (MIT) installed in an isolated temporary npm project with lifecycle scripts disabled. Direct Node import failed with ERR_UNSUPPORTED_DIR_IMPORT at @motion-canvas/core/lib/meta; packages expect their bundler/runtime. npm production dependency audit reported 0 vulnerabilities across 31 packages; npm warned that mathjax-full@3.2.2 is deprecated. No animation render was verified; not enabled or connected to the worker.
- Manim Community 0.22.1 (MIT) install was attempted in an isolated virtual environment. It failed because this runtime has no binary wheel for manimpango and lacks Cairo/Pango development libraries; package installation/build was not completed. No source build or OS package changes were attempted.
- License-file screen covered all 25 registered projects. Observed creative licenses: Blender GPL, Remotion custom two-tier free-use terms, Motion Canvas MIT, Manim MIT, ManimGX MIT, Huashu Art Motion MIT, Claude Drawing Skill MIT, Bang Motion MIT, Natron GPL-2.0, ComfyUI GPL-3.0, FreeVideo Apache-2.0, AutoClip MIT, dotLottie MIT, Claude Remotion Skill MIT. Observed financial project licenses: TradingAgents Apache-2.0, Trading-R1 Apache-2.0, OpenBB Apache-2.0 (repository moved to openbq-org/OpenBB), tradingagents-report Apache-2.0, allpath MIT, quant-agent MIT, Hummingbot Apache-2.0, Freqtrade GPL-3.0, FinRL MIT, Alpaca agentic MIT, Alpaca MCP server MIT. License files were screened, but this is not a complete legal review or proof of an owner-purchased commercial license. Remotion eligibility remains unresolved; no one has accepted terms.
- Financial repositories remain disabled and were not installed or run. No live trading, exchange connections or transactions occurred.

## Not completed / blockers
- No third-party repository has been fully integrated into the studio worker. There was no local checkout, no deployed worker runtime, and no browser executable for browser-based rendering. No placeholder adapters were added and no registry entry was enabled.
- No GPU/TPU was detected. ComfyUI, FreeVideo, Wan, SDXL, FLUX and large music/video models were not installed or run; this CPU/RAM environment cannot establish accelerator compatibility or generate representative model outputs.
- No dependencies or security review was completed for every project. The license-file pass does not replace reviewing each repository's manifests, transitive packages, code execution behavior, model terms, or hardware needs.
- No authorized Colab, Kaggle, Hugging Face, Google Cloud, Azure, Groq, OpenRouter, Google AI Studio, Vercel or Render session/quota was available here to verify; no free GPU/TPU environment was connected.
- Authentication, cross-user access control, job submission/claiming, private output upload/download and quota monitoring remain unverified end to end.
- Existing production resources and user files were not changed. No paid credits, billing changes, AWS or Oracle Cloud were used.

## Next executable tasks
1. Obtain an authorized local checkout or repository write workflow with access to the private repo, then run the current main verification suite and make source changes there.
2. Use an eligible, authorized free GPU/TPU session only after its runtime and usage rules are confirmed; then test ComfyUI or other model-heavy tools one at a time with actual outputs.
3. For dotLottie and Motion Canvas, run their intended browser/bundler runtime, verify a rendered animation, then only integrate after the worker's output contract is confirmed.
4. Resolve Manim's Cairo/Pango dependency availability in an authorized environment and rerun its install/render test.
5. Complete per-project dependency, security, license, model-term, hardware and free-quota reviews before enabling any of the 25 candidates.
6. Align the Supabase assistant queue, dashboard and worker job payload contracts; add secure worker execution, output validation/persistence and end-to-end access-control tests in a separate preview.
