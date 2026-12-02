# Restricted Hermes development task

Read `HERMES_HANDOFF.md` and `PROGRESS.md` before this task. Work in a disposable directory with no production credentials. No network calls, package installation, deployment, database writes, account changes or shell execution from user text.

Implement a small pure Python module `job_contract.py` that validates a proposed creative job payload. Accept only a dictionary with `kind` equal to `voice_preview` or `image_preview`, `prompt` a nonempty string of at most 1000 characters, and `owner_id` a UUID string. Reject extra keys. Return a normalized copy; raise `ValueError` for invalid input. Do not treat this as an authorization or worker implementation.

Write `test_job_contract.py` using Python's standard `unittest`. Cover both allowed kinds, missing keys, extra keys, invalid UUID, blank prompt and excessive prompt length. Run those tests in the disposable directory and report the actual command, exit code, output, model and end-to-end time. Do not edit the repository or mark Hermes connected. An independent reviewer should inspect the generated files before any integration.

This task is only complete when Hermes visibly reads the canonical handover and progress files, creates code and tests under the restricted workspace, and the tests pass. A model response claiming completion without file and execution evidence is insufficient.
