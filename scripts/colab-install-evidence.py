"""Colab install-only runner for explicitly reviewed pinned Python batches."""
import argparse
import datetime as dt
import json
import os
from pathlib import Path
import platform
import re
import subprocess
import sys
import tempfile
import time

PIN = re.compile(r"[A-Za-z0-9][A-Za-z0-9_.-]*==[A-Za-z0-9][A-Za-z0-9_.+!-]*\Z")
ROOT = Path(__file__).resolve().parents[1]

def select_batch(matrix, name):
    rows = [row for row in matrix["notebooks"] if row["name"] == name]
    if len(rows) != 1:
        raise ValueError("Expected exactly one canonical notebook")
    packages = rows[0]["pinnedPythonPackages"]
    if not all(isinstance(p, str) and PIN.fullmatch(p) for p in packages):
        raise ValueError("Only exact package pins are accepted")
    return rows[0], packages

def write_json(path, data):
    temp = path.with_suffix(".tmp")
    temp.write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")
    temp.replace(path)

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("notebook")
    parser.add_argument("--matrix", type=Path, default=ROOT / "config/colab-install-matrix.json")
    parser.add_argument("--install", action="store_true")
    parser.add_argument("--reviewed", action="store_true", help="Confirm package/license/dependency, runtime and free-quota review")
    args = parser.parse_args()
    matrix = json.loads(args.matrix.read_text(encoding="utf-8"))
    row, packages = select_batch(matrix, args.notebook)
    if not args.install:
        print(json.dumps(row, indent=2))
        return 0
    if not args.reviewed or not packages:
        parser.error("Install requires reviewed exact pins and --reviewed")
    if not os.environ.get("COLAB_RELEASE_TAG") or not Path("/content").is_dir():
        parser.error("No Colab runtime detected; refusing installation")
    base = Path("/content/hey-afu-install-evidence")
    base.mkdir(exist_ok=True)
    folder = Path(tempfile.mkdtemp(prefix=Path(row["name"]).stem + "-", dir=base))
    evidence = {"notebook": row["name"], "driveFileId": row["driveFileId"],
        "platform": "Colab", "python": sys.version, "machine": platform.machine(),
        "timestampUTC": dt.datetime.now(dt.timezone.utc).isoformat(),
        "requestedPins": packages, "status": "installation_started",
        "steps": [], "executionTestPassed": False, "workerConnected": False}
    write_json(folder / "evidence.json", evidence)
    # Avoid alternate package indexes and inherited PIP settings.
    env = {k: v for k, v in os.environ.items() if not k.startswith(("PIP_", "UV_"))}
    env["PIP_CONFIG_FILE"] = os.devnull
    env["UV_NO_CONFIG"] = "1"
    evidence["storage"] = "ephemeral"
    evidence["installerPin"] = "uv==0.9.17"
    def step(label, command, timeout=1800):
        started = time.monotonic()
        with (folder / (label + ".log")).open("w", encoding="utf-8") as output:
            try:
                result = subprocess.run(command, stdout=output, stderr=subprocess.STDOUT,
                    env=env, timeout=timeout, check=False)
                code = result.returncode
            except subprocess.TimeoutExpired:
                code = 124
        evidence["steps"].append({"name": label, "exitCode": code,
            "seconds": round(time.monotonic() - started, 2)})
        write_json(folder / "evidence.json", evidence)
        return code == 0
    try:
        bootstrap = folder / "bootstrap"
        if not step("bootstrap-uv", [sys.executable, "-m", "pip", "--isolated",
                "install", "--index-url", "https://pypi.org/simple", "--only-binary=:all:",
                "--target", str(bootstrap), "uv==0.9.17"]):
            raise RuntimeError("uv bootstrap failed")
        env["PYTHONPATH"] = str(bootstrap)
        uv = [sys.executable, "-m", "uv", "--no-config"]
        if not step("create-venv", uv + ["venv", "--python", sys.executable,
                str(folder / "venv")]):
            raise RuntimeError("uv environment creation failed")
        python = str(folder / "venv/bin/python")
        pip = uv + ["pip"]
        installed = step("install", pip + ["install", "--python", python,
            "--index-url", "https://pypi.org/simple", "--only-binary", ":all:", *packages])
        frozen = step("versions", pip + ["list", "--python", python, "--format", "json"], timeout=120)
        consistent = step("dependency-check", pip + ["check", "--python", python], timeout=120)
        step("freeze", pip + ["freeze", "--python", python], timeout=120)
        if frozen:
            versions = json.loads((folder / "versions.log").read_text(encoding="utf-8"))
            evidence["installedVersions"] = versions
            normalize = lambda name: re.sub(r"[-_.]+", "-", name).lower()
            found = {normalize(p["name"]): p["version"] for p in versions}
            exact = all(found.get(normalize(p.split("==")[0])) == p.split("==")[1] for p in packages)
        else:
            exact = False
        evidence["status"] = "installation_passed_execution_pending" if installed and consistent and exact else "installation_failed_or_incomplete"
    except Exception as error:
        evidence["status"] = "installation_failed_or_incomplete"
        evidence["errorType"] = type(error).__name__
    finally:
        write_json(folder / "evidence.json", evidence)
        print("Evidence (temporary runtime):", folder / "evidence.json")
    return 0 if evidence["status"] == "installation_passed_execution_pending" else 1

if __name__ == "__main__":
    raise SystemExit(main())
