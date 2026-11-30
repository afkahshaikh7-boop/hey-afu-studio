from unittest.mock import patch
import subprocess
import resource_probe as probe


def test_missing_gpu():
    with patch.object(probe.shutil, 'which', return_value=None):
        assert probe.gpu_info() == {'status': 'not_detected', 'devices': []}


def test_gpu_parsing():
    with patch.object(probe.shutil, 'which', return_value='/usr/bin/nvidia-smi'), patch.object(probe.subprocess, 'run', return_value=subprocess.CompletedProcess([], 0, 'Tesla T4, 15360\n', '')):
        assert probe.gpu_info() == {'status': 'detected', 'devices': [{'name': 'Tesla T4', 'vram_mib': 15360}]}


def test_gpu_failure():
    with patch.object(probe.shutil, 'which', return_value='/usr/bin/nvidia-smi'), patch.object(probe.subprocess, 'run', side_effect=subprocess.TimeoutExpired('nvidia-smi', 10)):
        assert probe.gpu_info()['status'] == 'probe_failed'


def test_report_does_not_claim_execution():
    report = probe.report()
    assert report['runtime_tests'] == 'not_performed_by_probe'
    assert report['free_quota'] == 'not_verified'
    assert report['tpu'] == 'not_tested'
