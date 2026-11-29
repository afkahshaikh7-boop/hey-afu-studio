import test from 'node:test';
import assert from 'node:assert/strict';
import {createWorker} from '../src/worker.js';
const job={id:'test',project_id:'project',kind:'video',payload:{instructions:'Preview'}};
test('idle queue',async()=>assert.deepEqual(await createWorker({claim:async()=>null},{}).runOnce(),{status:'idle'}));
test('validated output completes job',async()=>{let completed=false;const queue={claim:async()=>job,complete:async()=>{completed=true},fail:async()=>assert.fail('unexpected failure')};const worker=createWorker(queue,{video:{verifyFreeAllowance:async()=>true,run:async()=>({persisted:true}),validate:async()=>true}});assert.equal((await worker.runOnce()).status,'completed');assert.equal(completed,true)});
test('unavailable free allowance blocks execution',async()=>{let failed=false;const worker=createWorker({claim:async()=>job,fail:async()=>{failed=true}},{video:{verifyFreeAllowance:async()=>false,run:async()=>assert.fail('must not execute')}});assert.equal((await worker.runOnce()).status,'failed');assert.equal(failed,true)});
