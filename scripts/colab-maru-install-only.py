"""Install one reviewed Maru package in the authorized Colab CPU notebook.
No application execution. Review credentials/quotas out of band. Files under
/content are ephemeral. This runner never edits notebooks or deploys anything.
"""
import argparse
import base64
import hashlib
import importlib.metadata
import json
import os
import platform
import shutil
import subprocess
import sys
import tarfile
import urllib.request
import venv
from pathlib import Path

PY = {"graphifyy":"0.9.129", "skillspector":"2.13.8", "firecrawl-py":"4.60.0",
      "browser-use":"1.0.12", "cli-anything-hub":"0.4.1", "mpt":"1.3.12"}
NODE = {"@open-pencil/cli":"0.18.0", "hyperframes":"0.10.29", "paperclipai":"2026.1207.0",
        "@alibaba-group/open-code-review":"1.14.10", "agent-browser":"0.45.0"}
OTHER = {"sculta-3d":"0.4.6", "opencode-linux-x64":"1.19.6"}
SCULTA_SHA256 = "b9b839d7802572881ad0e5f0371e60c4f2e6b358c25f07c55e58190100a53420"
OPENCODE_SHA512 = "SUQS023u46+2+wMUej1Cm8VSFpHUd2c6cO4m2r7suRaCgrdIjR1iXr7ebl31xb/gHzaYS65xnj1fxRqHpzhU1A=="

def run(args, root):
    with (root / "install.log").open("w") as log:
        subprocess.run(args, cwd=root, stdout=log, stderr=subprocess.STDOUT,
                       check=True, timeout=240)

def local_archive(root, name, version):
    fname = f"{name}-{version}.tgz"
    path = root / fname
    with urllib.request.urlopen(f"https://registry.npmjs.org/{name}/-/{fname}", timeout=30) as resp:
        data = resp.read(120_000_001 if name == "opencode-linux-x64" else 634948)
    if name == "sculta-3d":
        if len(data) != 634947 or hashlib.sha256(data).hexdigest() != SCULTA_SHA256:
            raise ValueError("Sculta artifact checksum mismatch")
    elif len(data) > 120_000_000 or base64.b64encode(hashlib.sha512(data).digest()).decode() != OPENCODE_SHA512:
        raise ValueError("OpenCode artifact checksum mismatch")
    path.write_bytes(data)
    return path

def install(name):
    versions = PY | NODE | OTHER
    if not os.getenv("COLAB_RELEASE_TAG") or not Path("/content").is_dir():
        raise SystemExit("Use the approved Google Colab notebook, not this computer")
    if Path("/dev/nvidia0").exists() or os.getenv("COLAB_TPU_ADDR") or os.getenv("TPU_NAME"):
        raise SystemExit("CPU runtime required")
    version = versions[name]
    base = Path("/content/hey-afu-maru-manual")
    root = base / (name.replace("/", "-") + "-" + version)
    # Existing directories are never overwritten, including failed partial installs.
    root.mkdir(parents=True, exist_ok=False)
    if name in PY:
        env = root / "env"
        venv.EnvBuilder(with_pip=False).create(env)
        run([sys.executable, "-m", "pip", "--isolated", "--python", str(env),
             "install", "--index-url", "https://pypi.org/simple", "--only-binary=:all:",
             "--disable-pip-version-check", "--no-cache-dir", "--report",
             str(root/"wheel-report.json"), name + "==" + version], root)
        site = next(env.glob("lib/python*/site-packages"))
        observed = {d.metadata["Name"].lower().replace("_", "-"):d.version
                    for d in importlib.metadata.distributions(path=[str(site)])}
        if observed.get(name) != version:
            raise RuntimeError("Version not found in wheel metadata")
        artifact = site
    elif name == "opencode-linux-x64":
        if platform.machine() != "x86_64":
            raise SystemExit("Linux x86_64 binary only")
        path = local_archive(root, name, version)
        artifact = root / "opencode"
        with tarfile.open(path, "r:gz") as archive:
            meta = json.load(archive.extractfile("package/package.json"))
            candidates = [m for m in archive if m.isfile() and m.name in
                          ("package/bin/opencode", "package/bin/opencode.exe")]
            if meta["name"] != name or meta["version"] != version or len(candidates) != 1:
                raise ValueError("Unexpected archive")
            if candidates[0].size > 230_000_000:
                raise ValueError("Unexpected binary size")
            with artifact.open("xb") as dst:
                shutil.copyfileobj(archive.extractfile(candidates[0]), dst)
        artifact.chmod(0o755)
    else:
        args = ["npm", "install", "--ignore-scripts", "--engine-strict",
                "--no-audit", "--no-fund", "--registry=https://registry.npmjs.org"]
        if name == "sculta-3d":
            path = local_archive(root, name, version)
            with tarfile.open(path, "r:gz") as archive:
                if not all(m.isfile() and m.name.startswith("package/") and
                           ".." not in m.name.split("/") for m in archive):
                    raise ValueError("Unexpected archive member")
                meta = json.load(archive.extractfile("package/package.json"))
                if set(meta.get("scripts", {})) & {"preinstall","install","postinstall","prepare"} or any(
                    meta.get(k) for k in ("dependencies","peerDependencies","optionalDependencies")):
                    raise ValueError("Unexpected Sculta lifecycle or dependencies")
            args += ["--offline", str(path)]
        else:
            args += [name + "@" + version]
        run(args, root)
        artifact = root / "node_modules"
        meta = json.loads((artifact/name/"package.json").read_text())
        if meta["name"] != name or meta["version"] != version:
            raise RuntimeError("Expected npm package metadata not found")
    size = artifact.stat().st_size if artifact.is_file() else sum(
        p.stat().st_size for p in artifact.rglob("*") if p.is_file() and not p.is_symlink())
    result = {"package":name, "version":version, "status":"installed_ephemeral", "bytes":size}
    (root/"install-status.json").write_text(json.dumps(result, indent=2))
    print(json.dumps(result))

if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("package", choices=sorted((PY | NODE | OTHER)))
    p.add_argument("--reviewed", action="store_true", help="Use only after reviewing provenance, logs and free CPU availability.")
    a = p.parse_args()
    if not a.reviewed:
        p.error("--reviewed is required; no packages changed")
    install(a.package)
