const kinds=new Set(['video','music','animation','image']);
export function normalizeCreativeJob(job){
 if(!job||typeof job!=='object')throw new Error('Invalid job');
 const payload=job.payload??{};
 const kind=job.kind==='assistant_orchestration'?payload.module:job.kind;
 if(!kinds.has(kind))throw new Error('Explicit supported creative module required');
 const instructions=payload.instructions??payload.instruction;
 if(typeof instructions!=='string'||!instructions.trim()||instructions.length>4000)throw new Error('Invalid instructions');
 return {...job,kind,payload:{instructions:instructions.trim()}};
}
