// Server-side only. Inject a trusted queue and reviewed local adapters.
export function createWorker(queue, adapters) {
 const allowed=new Set(['video','music','animation','image']);
 return {
 async runOnce(){
 const job=await queue.claim();
 if(!job)return {status:'idle'};
 try{
 if(!allowed.has(job.kind)||!Object.hasOwn(adapters,job.kind))throw new Error('Unsupported job type');
 const adapter=adapters[job.kind];
 if(await adapter.verifyFreeAllowance()!==true)throw new Error('Free execution unavailable');
 const instructions=job.payload?.instructions;
 if(typeof instructions!=='string'||!instructions.trim()||instructions.length>4000)throw new Error('Invalid instructions');
 const output=await adapter.run({instructions,jobId:job.id,projectId:job.project_id});
 if(await adapter.validate(output)!==true)throw new Error('Output validation failed');
 await queue.complete(job.id,output);
 return {status:'completed',id:job.id};
 }catch{
 await queue.fail(job.id,'Execution unavailable or validation failed');
 return {status:'failed',id:job.id};
 }
 }
 };
}
