import test from 'node:test';
import assert from 'node:assert/strict';
import {renderPreview} from '../src/local-render.js';
import {rm} from 'node:fs/promises';
import {dirname} from 'node:path';
test('reject invalid render durations',async()=>{for(const seconds of [0,16,1.5,NaN,'5'])await assert.rejects(renderPreview({seconds}),/Invalid duration/)});
test('render and validate local preview',{skip:process.env.STUDIO_RENDER_TEST!=='1'},async()=>{const result=await renderPreview({seconds:2});try{assert.equal(result.persisted,false);assert.equal(Number(result.info.format.duration),2)}finally{await rm(dirname(result.output),{recursive:true,force:true})}});
