import shutil
import subprocess
import pytest
from media_qc import audit, inspect_media

@pytest.fixture
def audio(tmp_path):
    p = tmp_path / 'test.wav'
    subprocess.run(['ffmpeg','-v','error','-f','lavfi','-i','sine=frequency=440:duration=0.2',str(p)],check=True)
    return p

def test_valid(audio):
    assert inspect_media(audio)['decode_passed']

def test_duplicate(audio,tmp_path):
    other=tmp_path/'copy.wav'
    shutil.copyfile(audio,other)
    assert audit([audio,other])['byte_identical_groups']==[['test.wav','copy.wav']]

def test_corrupt(tmp_path):
    p=tmp_path/'corrupt.wav';p.write_bytes(b'not audio')
    with pytest.raises(subprocess.CalledProcessError): inspect_media(p)

def test_unsupported(tmp_path):
    p=tmp_path/'x.txt';p.write_text('text')
    with pytest.raises(ValueError): inspect_media(p)
