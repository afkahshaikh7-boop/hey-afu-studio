// Server-only. Supply a trusted privileged client; never import in browser.
export function createQueue(client){
 async function checked(request){const {data,error}=await request;if(error)throw new Error(error.message);return data;}
 async function finish(id,status){
 const rows=await checked(client.from('studio_jobs').update({status}).eq('id',id).eq('status','running').select('id'));
 if(rows.length!==1)throw new Error('Job state conflict');
 }
 return {
 async claim(){const rows=await checked(client.rpc('studio_claim_job'));return rows[0]??null;},
 async complete(id,output){if(!output||output.persisted!==true)throw new Error('Output must be persisted before completion');await finish(id,'completed');},
 async fail(id){await finish(id,'failed');}
 };
}
