"""Read-only resource report. Never downloads, starts services, or reads secrets."""
import importlib.metadata as metadata
import json
import shutil
import subprocess
import sys
from pathlib import Path

PACKAGES = ('torch', 'pytest', 'fastapi', 'opencv-python', 'numpy', 'librosa',
            'langgraph', 'smolagents', 'litellm', 'dspy', 'prefect', 'transformers')
TOOLS = ('hermes', 'ollama', 'ffmpeg', 'ffprobe', 'uv', 'blender')


def package_version(name):
    try:
        return metadata.version(name)
    except metadata.PackageNotFoundError:
        return None


def memory_mib():
    try:
        for line in Path('/proc/meminfo').read_text().splitlines():
            if line.startswith('MemTotal:'):
                return int(line.split()[1]) // 1024
    except (OSError, ValueError, IndexError):
        pass
    return None


def gpu_info():
    if not shutil.which('nvidia-smi'):
        return {'status': 'not_detected', 'devices': []}
    try:
        result = subprocess.run(['nvidia-smi', '--query-gpu=name,memory.total',
                                 '--format=csv,noheader,nounits'], capture_output=True,
                                text=True, timeout=10, check=True)
        devices = []
        for line in result.stdout.splitlines():
            name, mib = line.rsplit(',', 1)
            devices.append({'name': name.strip(), 'vram_mib': int(mib.strip())})
        return {'status': 'detected' if devices else 'not_detected', 'devices': devices}
    except (OSError, subprocess.SubprocessError, ValueError):
        return {'status': 'probe_failed', 'devices': []}


def report():
    return {'schema_version': 1, 'python': sys.version.split()[0],
            'ram_mib': memory_mib(), 'gpu': gpu_info(), 'tpu': 'not_tested',
            'packages': {name: package_version(name) for name in PACKAGES},
            'commands_present': {name: shutil.which(name) is not None for name in TOOLS},
            'runtime_tests': 'not_performed_by_probe',
            'free_quota': 'not_verified'}


if __name__ == '__main__':
    print(json.dumps(report(), indent=2, sort_keys=True))
