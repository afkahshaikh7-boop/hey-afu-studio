# Development progress

Updated: 2026-11-29

## Verified project state
- Latest GitHub main commit before this update: 255436011a41dd0d544f3ac3a97ed063ac8d4dad.
- Repository registry has 25 candidates (14 creative, 11 educational financial research); all entries remain disabled and require review.
- No local repository checkout is available. Installations in this session are isolated in /tmp and are not integrated into the studio or worker.
- Runtime: Node.js v24.22.3, npm 11.19.0, Python 3.12.14; 9 virtual CPUs (AMD EPYC 7763); 9.7 GiB RAM total / 7.7 GiB available. No NVIDIA device, nvidia-smi, CUDA toolkit or TPU was detected.
- Existing system tools: Blender 4.3.2, FFmpeg 7.1.5, FFprobe 7.1.5.

## Completed and evidenced
- Prior full local verification on a temporary fetched copy of main: `node scripts/verify-local.mjs` PASS, 8 tests passed, 0 failed.
- Prior render smoke: H.264 MP4, 360x640, 3 sec, 4,160 bytes. Prior audio smoke: synthetic 440 Hz MP3, 44.1 kHz, 5.041633 sec, 40,559 bytes. Prior composition smoke: synthetic H.264/AAC MP4, 360x640, 5 sec, 60,650 bytes. These are synthetic technical fixtures, not AI-generated media.
- Blender 4.3.2 was already present. Actual CPU Workbench test render passed: PNG, 256x256 RGBA, 50,896 bytes, /tmp/hey-afu-install-tests/blender-cube.png. Eevee test emitted EGL_BAD_MATCH and was stopped; GPU render was not verified.
- dotLottie Web 0.83.2 (MIT) isolated npm install and Node import passed; lifecycle scripts were disabled; production dependency audit found 0 vulnerabilities. Browser render was blocked because Chromium launcher target was missing. Not enabled or worker-connected.
- Motion Canvas core and 2d 3.17.2 (MIT) isolated npm install passed; direct Node import failed with ERR_UNSUPPORTED_DIR_IMPORT at @motion-canvas/core/lib/meta. Production dependency audit found 0 vulnerabilities across 31 packages; npm warned mathjax-full@3.2.2 is deprecated. No animation render; not enabled.
- Manim Community 0.22.1 (MIT) isolated install attempt failed: manimpango binary wheel unavailable and Cairo/Pango development libraries missing. No source build or system package changes attempted.
- License file screen covered all 25 candidates. Creative: Blender GPL; Remotion custom two-tier free-use terms; Motion Canvas MIT; Manim MIT; ManimGX MIT; Huashu Art Motion MIT; Claude Drawing Skill MIT; Bang Motion MIT; Natron GPL-2.0; ComfyUI GPL-3.0; FreeVideo Apache-2.0; AutoClip MIT; dotLottie MIT; Claude Remotion Skill MIT. Financial: TradingAgents Apache-2.0; Trading-R1 Apache-2.0; OpenBB Apache-2.0 (now at openbq-org/OpenBB); tradingagents-report Apache-2.0; allpath MIT; quant-agent MIT; Hummingbot Apache-2.0; Freqtrade GPL-3.0; FinRL MIT; Alpaca agentic MIT; Alpaca MCP server MIT. This is a license-file screen only, not a full dependency/security/model-term review or confirmation of a commercial license. Remotion use eligibility remains unresolved.
- **Offline research packages installed in isolated venv:** NumPy 2.3.5, pandas 2.3.3, Matplotlib 3.10.7, SciPy 1.16.3 at /tmp/heyafu-market-research-venv. No external API, exchange, brokerage, or live account connection.
- **Offline research execution test passed:** generated 252 rows of deterministic synthetic prices (seed 42), daily returns, SMA20/SMA50, illustrative maximum drawdown and Sharpe calculation. CSV: /tmp/heyafu-market-research-synthetic.csv (18,023 bytes). Plot: /tmp/heyafu-market-research-synthetic.png. Results are fictional sample data and not real historical performance or trading guidance.
- Attempt to install Stable-Baselines3 2.7.1 was interrupted after its dependency resolution began downloading a large CUDA 13 toolchain for PyTorch despite no GPU here. No RL package install completed; avoid repeating this resolver path.
- Financial research repositories themselves remain disabled and uninstalled; no live trading, exchange connection, orders, or transactions occurred.

## Not completed / blockers
- No third-party repository has been integrated into the studio worker. No local project checkout or deployed worker runtime was available; no placeholder adapters were added and no registry entry enabled.
- No GPU/TPU available. ComfyUI, FreeVideo, Wan, SDXL, FLUX and large music/video models were not installed or run.
- Per-repository dependency and security review remains incomplete. The license-file screen does not replace manifest, transitive dependency, code behavior, model term, hardware, and free-quota checks.
- No authorized Colab, Kaggle, Hugging Face, Google Cloud, Azure, Groq, OpenRouter, Google AI Studio, Vercel or Render session/quota could be verified or connected.
- Authentication, owner isolation, job submission/claiming, private output upload/download, and quota monitoring are not verified end to end.
- Existing production resources and user files were not changed. No paid credits, billing changes, AWS or Oracle Cloud were used.

## Next executable tasks
1. Get an authorized checkout or repository write workflow, then run the current main verification suite and make source changes there.
2. Use eligible authorized free GPU/TPU only after confirming runtime and usage rules; test ComfyUI or a model-heavy tool one at a time with real output.
3. Test dotLottie and Motion Canvas through their intended browser/bundler renderer before considering worker integration.
4. Resolve Cairo/Pango availability for Manim and rerun install/render.
5. Complete project-by-project dependency, security, license, model-term, hardware, and quota reviews before enabling any entry.
6. Align Supabase assistant queue, dashboard and worker payloads; implement secure processing, validation, persistence, and end-to-end access-control tests in preview.
