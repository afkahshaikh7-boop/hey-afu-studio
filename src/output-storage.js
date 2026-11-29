// Requires a private studio-outputs bucket and owner-scoped storage policies.
export function createOutputStorage(client) {
 return {
 async downloadLink(projectId,filename){
 const {data,error}=await client.auth.getUser();
 if(error||!data?.user)throw new Error('Authentication required');
 if(!/^[0-9a-f-]{36}$/i.test(projectId)||!/^[a-zA-Z0-9_-]+\.(mp4|webm|mp3|wav|flac|png|jpg|jpeg|webp)$/i.test(filename))throw new Error('Invalid output path');
 const path=[data.user.id,projectId,filename].join('/');
 const result=await client.storage.from('studio-outputs').createSignedUrl(path,60);
 if(result.error)throw new Error(result.error.message);
 return result.data.signedUrl;
 }
 };
}
