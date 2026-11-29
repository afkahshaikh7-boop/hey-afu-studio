// Browser-safe Supabase module. Only a publishable key may be supplied here.
export function createBackend(client, assistantFunction = 'assistant-orchestrator') {
  async function checked(request) { const { data, error } = await request; if (error) throw new Error(error.message); return data; }
  async function invokeAssistant(body) { const { data, error } = await client.functions.invoke(assistantFunction, { body }); if (error) throw new Error(error.message); return data; }
  return {
    signIn(email, password) { return checked(client.auth.signInWithPassword({ email, password })); },
    signOut() { return checked(client.auth.signOut()); },
    session() { return checked(client.auth.getSession()); },
    projects() { return checked(client.from('studio_projects').select('id,name,category,created_at').order('created_at', { ascending: false })); },
    createProject(name, category) { return checked(client.from('studio_projects').insert({ name, category }).select('id,name,category').single()); },
    jobs() { return checked(client.from('studio_jobs').select('id,project_id,kind,status,attempts,created_at').order('created_at', { ascending: false })); },
    enqueue(project_id, kind, instructions) { if (typeof instructions !== 'string' || !instructions.trim() || instructions.length > 4000) throw new Error('Invalid instructions'); return checked(client.from('studio_jobs').insert({ project_id, kind, payload: { instructions } }).select('id,status').single()); },
    planAssistant(instruction) { return invokeAssistant({ action: 'plan', instruction }); },
    queueAssistant(project_id, instruction, payload = {}) { if (!project_id || typeof instruction !== 'string' || !instruction.trim() || instruction.length > 4000) throw new Error('Invalid assistant request'); return invokeAssistant({ action: 'queue', project_id, instruction, payload }); },
    signedDownload(path) { if (typeof path !== 'string' || !path.trim() || path.includes('..')) throw new Error('Invalid output path'); return invokeAssistant({ action: 'signed_download', path }); },
    cancelJob(job_id) { if (!job_id) throw new Error('job_id required'); return invokeAssistant({ action: 'cancel', job_id }); },
    retryJob(job_id) { if (!job_id) throw new Error('job_id required'); return invokeAssistant({ action: 'retry', job_id }); },
  };
}
