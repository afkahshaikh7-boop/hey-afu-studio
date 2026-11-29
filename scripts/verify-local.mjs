import {spawnSync} from 'node:child_process';
for(const args of [['--test','tests/integrations.test.mjs','tests/render.test.mjs','tests/worker.test.mjs'],['scripts/render-smoke.mjs'],['scripts/audio-smoke.mjs'],['scripts/composition-smoke.mjs']]){
 const result=spawnSync(process.execPath,args,{stdio:'inherit',timeout:120000,env:{...process.env,STUDIO_RENDER_TEST:'1'}});
 if(result.error||result.status!==0)throw new Error('Verification failed: '+args.join(' '));
}
console.log('Local verification completed');
