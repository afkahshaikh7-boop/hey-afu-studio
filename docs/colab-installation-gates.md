# Colab installation and connection gates

Use the existing Drive notebooks in config/notebook-plan.json. Do not duplicate, overwrite, or terminate their sessions without reviewing their saved outputs. Google Colab is the only active execution platform; no paid resources or quota circumvention.

## Stage 1 — installation only

1. Review each candidate in config/colab-install-matrix.json against official upstream release, dependency, model license, Python/CUDA/TPU compatibility, disk and memory limits, and free-runtime eligibility. The assignments are a proposed inventory, not a completed compatibility review.
2. Use the canonical existing notebook. Recheck actual accelerator allocation, not just the selected runtime type. Reuse previous verified pins when compatible; keep conflicting packages isolated. Record skipped packages and reasons. Do not rerun historical tests during this install phase.
3. The install-only evidence script accepts exact PyPI pins from the matrix. Consult the current matrix for exact pins and historical evidence; pins alone do not establish compatibility. Other tools require separately reviewed install recipes; this script does not install Git repos, apt packages, Node packages or model weights. For a reviewed local copy of this private repository in Colab, run:
   ```bash
   python scripts/colab-install-evidence.py HEY-AFU-VOICE-3.ipynb
   python scripts/colab-install-evidence.py HEY-AFU-VOICE-3.ipynb --install --reviewed
   ```
   Use the second command only after verifying the runtime, dependency/licensing review and free resource availability. No credentials in notebook source or logs. The script bootstraps uv 0.9.17 from PyPI into a separate target, creates a fresh isolated venv, installs binary wheels only, and records step logs, JSON version inventory, dependency check, freeze output, elapsed time and exit codes under /content/hey-afu-install-evidence. It does not produce a pip JSON install report or a hash-locked transitive dependency set. Source-only dependencies (including docopt) and alternate CPU/GPU wheel indexes require a separate reviewed recipe. Export reviewed logs to authorized persistent storage before ending the session. Do not infer current execution or account authorization from the script's Colab environment guard; verify the authorized account and actual runtime separately.
4. For all remaining upstream installations record source URL, exact revision, dependency versions, runtime, exit codes, errors, and storage location. Mark unavailable or incompatible tools explicitly rather than silently skipping. A historical ephemeral install is not current runtime readiness.

## Stage 2 — separate execution and outputs

Only after compatible installation batches are completed or explicitly blocked, run smoke tests in the same reviewed environments. Save original output, metadata, checksum, test verdict and persistent file location. Verify outputs by decoding and validating, not merely import success. Keep offline educational data synthetic or local-only. No trading credentials, broker connections or live orders.

## Stage 3 — integration and dashboard

A local output test is not a dashboard integration. Verify authenticated ownership and a scoped worker claim/completion path, heartbeat, cancellation, retries and private output access. Reject unauthorized jobs and cross-owner reads. Require license/security/free-allowance reviews, runtime tests, and an end-to-end authenticated dashboard request before enabling any adapter. Keep disconnected status explicit when a notebook runtime ends. Cloudflare Pages uses direct upload; repository changes alone do not deploy it. No public Colab tunnels, secret exposure, or unconditional production activation.

The existing integration registry and dashboard deployment are deliberately unchanged until these gates pass.
