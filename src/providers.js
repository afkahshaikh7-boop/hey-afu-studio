// Provider registry. Keep provider credentials server-side in Supabase Edge Functions.
// No provider is enabled until its zero-cost allowance and eligibility are verified.
const SAFE_POLICY = Object.freeze({ paid: false, aws: false, oracle: false, liveTrading: false });

export function classifyInstruction(instruction = '') {
  const text = instruction.toLowerCase();
  const capabilities = [];
  if (/video|animation|motion|remotion|blender|comfy|manim/.test(text)) capabilities.push('media.queue');
  if (/image|thumbnail|poster|sdxl|stable diffusion/.test(text)) capabilities.push('image.queue');
  if (/music|audio|ace[- ]step|whisper|subtitle|voice/.test(text)) capabilities.push('audio.queue');
  if (/research|historical|simulation|market|finance|trading/.test(text)) capabilities.push('research.offline');
  return capabilities.length ? capabilities : ['assistant.explain'];
}

export function createOrchestrator(adapters = {}, policy = SAFE_POLICY) {
  return async function execute(instruction, input = {}) {
    const capabilities = classifyInstruction(instruction);
    const providers = Object.entries(adapters).filter(([, adapter]) =>
      capabilities.every((capability) => adapter.capabilities.includes(capability))
    );
    const adapter = providers[0]?.[1] ?? null;
    if (!adapter) throw new Error('Compatible provider not configured');
    if (policy.paid || policy.aws || policy.oracle || policy.liveTrading) throw new Error('Safety policy rejected request');
    if (await adapter.verifyFreeAllowance() !== true) throw new Error('Zero-cost allowance not verified');
    const result = await adapter.run({ instruction, input, capabilities });
    if (!await adapter.validate(result)) throw new Error('Output validation failed');
    return result;
  };
}
