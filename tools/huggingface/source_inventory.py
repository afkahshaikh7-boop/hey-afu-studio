"""Explicit, on-demand source retrieval; never installs or executes upstream code."""
import argparse
import hashlib
import json
from pathlib import Path
from urllib.request import urlopen

SOURCES = {
    "wan-space": ("spaces/OpenKing/wan2-video-generation", ["README.md", "DEPLOYMENT.md", "app.py", "requirements.txt"]),
}
def main():
    p = argparse.ArgumentParser()
    p.add_argument("--output", required=True)
    p.add_argument("--revision", default="e050b88")
    args = p.parse_args()
    root = Path(args.output)
    root.mkdir(parents=True, exist_ok=True)
    records = []
    for name, (repo, files) in SOURCES.items():
        folder = root / name
        folder.mkdir(exist_ok=True)
        for file in files:
            url = f"https://huggingface.co/{repo}/resolve/{args.revision}/{file}"
            with urlopen(url, timeout=30) as response:
                data = response.read(2_000_001)
            if len(data) > 2_000_000:
                raise ValueError("Source file exceeds limit")
            target = folder / file
            with target.open("xb") as f:
                f.write(data)
            records.append({"url": url, "file": str(target), "bytes": len(data), "sha256": hashlib.sha256(data).hexdigest(), "license_review": "pending", "execution": "disabled"})
    with (root / "manifest.json").open("x") as f:
        json.dump(records, f, indent=2)
if __name__ == "__main__":
    main()
