import {test} from 'node:test';
import assert from 'node:assert/strict';
import {normalizeCreativeJob} from '../src/job-contract.js';
test('normalizes explicit creative assistant job',()=>assert.deepEqual(normalizeCreativeJob({kind:'assistant_orchestration',payload:{module:'video',instruction:' test '}}),{kind:'video',payload:{instructions:'test'}}));
test('rejects missing module',()=>assert.throws(()=>normalizeCreativeJob({kind:'assistant_orchestration',payload:{instruction:'test'}})));
test('rejects research job',()=>assert.throws(()=>normalizeCreativeJob({kind:'research',payload:{instructions:'test'}})));
test('rejects blank instruction',()=>assert.throws(()=>normalizeCreativeJob({kind:'video',payload:{instructions:' '}})));
