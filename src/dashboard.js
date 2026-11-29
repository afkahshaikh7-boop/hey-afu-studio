import {createBackend} from './backend.js';
export function mountDashboard(client, root) {
 const api=createBackend(client);
 const get=id=>root.querySelector('#'+id);
 const status=message=>{get('status').textContent=message};
 async function refresh(){
 const session=await api.session();
 get('workspace').hidden=!session.session;
 if(!session.session)return;
 const projects=await api.projects();
 get('projects').replaceChildren(...projects.map(p=>new Option(p.name,p.id)));
 const jobs=await api.jobs();
 get('jobs').textContent=jobs.map(j=>j.kind+' — '+j.status).join('\n');
 }
 function bind(id,fn){get(id).addEventListener('click',async()=>{try{await fn();await refresh();status('Request completed');}catch(e){status(e.message)}})}
 bind('login',async()=>{try{await api.signIn(get('email').value,get('password').value)}finally{get('password').value=''}});
 bind('logout',()=>api.signOut());
 bind('create',()=>api.createProject(get('name').value,'video'));
 bind('submit',()=>api.enqueue(get('projects').value,'video',get('instructions').value));
 bind('refresh',async()=>{});
 refresh().catch(e=>status(e.message));
}
