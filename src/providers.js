// No network provider is enabled by default. Server-side adapters only.
export function createOrchestrator(adapters = {}) {
  return async function execute(capability, input, provider) {
    const adapter = Object.hasOwn(adapters,provider) ? adapters[provider] : null;
    if (!adapter || !adapter.capabilities.includes(capability)) throw new Error('Compatible provider not configured');
    if (await adapter.verifyFreeAllowance() !== true) throw new Error('Zero-cost allowance not verified');
    const result = await adapter.run(capability,input);
    if (!await adapter.validate(result)) throw new Error('Output validation failed');
    return result;
  };
}
