# Hermes development task

Read `HERMES_HANDOFF.md` and `PROGRESS.md` first. You may edit the Studio repository, install needed development dependencies from official sources, run local commands and tests, and use network access for development. Record actual outputs and errors in `PROGRESS.md`.

Implement `job_contract.py` to validate a creative job payload. Accept only a dictionary with `kind` equal to `voice_preview` or `image_preview`, a nonempty `prompt` of at most 1000 characters, and a UUID string `owner_id`. Reject extra keys, return a normalized copy, and raise `ValueError` for invalid input.

Add meaningful tests covering both allowed kinds, missing and extra keys, invalid UUID, blank prompt and excessive prompt length. Run them and report the command, exit code, output, model and elapsed time. Review and commit the implementation when it passes. Continue with the project integration work in the handover, recording each verified milestone.

Keep production credentials in a secret store; do not copy them to GitHub, notebook output or dashboard code. Enable a dashboard connection only after a real authenticated end-to-end job succeeds. Keep financial research simulation-only, with no exchange or broker account connection or live order execution. External publishing, spending and production access changes remain distinct actions requiring specific authorization.

Completion requires evidence that Hermes read the current handover and progress files, changed code, and passed tests. A response merely claiming completion is insufficient.
