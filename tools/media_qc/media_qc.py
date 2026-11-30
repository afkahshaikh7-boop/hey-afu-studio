"""Offline media integrity checks. No upload, overwrite, or network access."""
import argparse
import hashlib
import json
from pathlib import Path
import subprocess


def inspect_media(path):
    p = Path(path).resolve(strict=True)
    if not p.is_file() or p.suffix.lower() not in {'.mp4', '.wav', '.mp3', '.flac', '.m4a'}:
        raise ValueError('Expected a supported local media file')
    def run(*args):
        return subprocess.run(args, capture_output=True, check=True, timeout=180).stdout
    info = json.loads(run('ffprobe', '-v', 'error', '-protocol_whitelist', 'file,pipe', '-show_format', '-show_streams', '-of', 'json', str(p)))
    duration = float(info['format']['duration'])
    streams = [{k: s[k] for k in ('codec_type','codec_name','width','height','sample_rate','channels') if k in s} for s in info['streams']]
    if not duration > 0 or not any(s['codec_type'] == 'audio' for s in streams):
        raise ValueError('Missing audio or invalid duration')
    run('ffmpeg', '-v', 'error', '-xerror', '-protocol_whitelist', 'file,pipe', '-i', str(p), '-map', '0:v?', '-map', '0:a', '-f', 'null', '-')
    digest = hashlib.sha256()
    with p.open('rb') as f:
        for chunk in iter(lambda: f.read(1048576), b''):
            digest.update(chunk)
    return {'file': p.name, 'duration_seconds': duration, 'bytes': p.stat().st_size, 'sha256': digest.hexdigest(), 'streams': streams, 'decode_passed': True}


def audit(paths):
    records = [inspect_media(p) for p in paths]
    groups = {}
    for r in records:
        groups.setdefault(r['sha256'], []).append(r['file'])
    return {'records': records, 'byte_identical_groups': [v for v in groups.values() if len(v) > 1]}


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('paths', nargs='+')
    print(json.dumps(audit(parser.parse_args().paths), indent=2))
