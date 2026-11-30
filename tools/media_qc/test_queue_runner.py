import pytest
from queue_runner import Queue

@pytest.fixture
def setup(tmp_path):
    root = tmp_path / 'media'; root.mkdir()
    (root / 'a.wav').write_bytes(b'fixture')
    q = Queue(tmp_path/'jobs.sqlite', root)
    yield q, root, tmp_path
    q.close()

def test_dedupe_and_completion(setup):
    q, root, _ = setup
    assert q.enqueue('a.wav') == q.enqueue('a.wav')
    assert q.run_one(lambda p: {'ok': True})['state'] == 'completed'
    assert q.run_one() is None
    assert len(q.status()) == 1

def test_retry_limit(setup):
    q, _, _ = setup; q.enqueue('a.wav')
    def fail(p): raise RuntimeError('fixture')
    assert [q.run_one(fail)['state'] for _ in range(3)] == ['queued','queued','failed']
    assert q.run_one() is None

def test_recovery(setup):
    q, root, folder = setup; q.enqueue('a.wav')
    with q.db:
        q.db.execute("UPDATE jobs SET state='running', attempts=1")
    q2 = Queue(folder/'jobs.sqlite', root)
    try:
        q2.recover()
        assert q2.run_one(lambda p: {'ok':True})['state'] == 'completed'
        assert q2.status()[0]['attempts'] == 2
    finally: q2.close()

def test_path_escape(setup):
    q, root, folder = setup
    (folder/'outside.wav').write_bytes(b'fixture')
    with pytest.raises(ValueError): q.enqueue('../outside.wav')
    (root/'link.wav').symlink_to(folder/'outside.wav')
    with pytest.raises(ValueError): q.enqueue('link.wav')
