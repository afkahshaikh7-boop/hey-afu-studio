"""Single-user offline media QC queue. Run one worker at a time; no network or publishing."""
import argparse
import json
import sqlite3
from pathlib import Path
from media_qc import inspect_media


class Queue:
    def __init__(self, db, root):
        self.root = Path(root).resolve(strict=True)
        self.db = sqlite3.connect(db, timeout=10)
        self.db.row_factory = sqlite3.Row
        self.db.execute("CREATE TABLE IF NOT EXISTS jobs (id INTEGER PRIMARY KEY, path TEXT UNIQUE NOT NULL, state TEXT NOT NULL DEFAULT 'queued', attempts INTEGER NOT NULL DEFAULT 0, result TEXT)")
        self.db.commit()

    def path(self, name):
        p = (self.root / name).resolve(strict=True)
        if not p.is_relative_to(self.root) or not p.is_file():
            raise ValueError('Only files within the media root are allowed')
        return p

    def enqueue(self, name):
        p = str(self.path(name).relative_to(self.root))
        with self.db:
            self.db.execute('INSERT OR IGNORE INTO jobs(path) VALUES (?)', (p,))
        return self.db.execute('SELECT id FROM jobs WHERE path=?', (p,)).fetchone()[0]

    def recover(self):
        # Explicit recovery after confirming the previous worker has stopped.
        with self.db:
            self.db.execute("UPDATE jobs SET state=CASE WHEN attempts>=3 THEN 'failed' ELSE 'queued' END WHERE state='running'")

    def run_one(self, check=inspect_media):
        with self.db:
            row = self.db.execute("UPDATE jobs SET state='running', attempts=attempts+1 WHERE id=(SELECT id FROM jobs WHERE state='queued' AND attempts<3 ORDER BY id LIMIT 1) RETURNING *").fetchone()
        if row is None:
            return None
        try:
            result = json.dumps(check(self.path(row['path'])), allow_nan=False)
            state = 'completed'
        except Exception as exc:
            result = json.dumps({'error_type': type(exc).__name__})
            state = 'failed' if row['attempts'] >= 3 else 'queued'
        with self.db:
            self.db.execute('UPDATE jobs SET state=?, result=? WHERE id=?', (state, result, row['id']))
        return {'id': row['id'], 'state': state}

    def status(self):
        return [dict(r) for r in self.db.execute('SELECT * FROM jobs ORDER BY id')]

    def close(self):
        self.db.close()


if __name__ == '__main__':
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--db', required=True)
    p.add_argument('--root', required=True)
    p.add_argument('action', choices=['add','run','status','recover'])
    p.add_argument('files', nargs='*')
    a = p.parse_args()
    q = Queue(a.db, a.root)
    try:
        if a.action == 'add':
            result = [q.enqueue(f) for f in a.files]
        elif a.action == 'run':
            result = q.run_one()
        elif a.action == 'recover':
            q.recover(); result = q.status()
        else:
            result = q.status()
        print(json.dumps(result, indent=2))
    finally:
        q.close()
