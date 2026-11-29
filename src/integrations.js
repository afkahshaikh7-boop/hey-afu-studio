import registry from '../config/integrations.json' with { type: 'json' };

const blocked = new Set(['live_trading','paid_requests','autopay','aws','oracle']);

export function integrationPolicy() {
  return { ...registry.policy };
}

export function listIntegrations() {
  return Object.entries(registry.tools).map(([name, tool]) => ({ name, ...tool }));
}

export function selectIntegration(capabilities = []) {
  const requested = new Set(capabilities);
  return listIntegrations().find(tool =>
    tool.capabilities.some(capability => requested.has(capability))
  ) ?? null;
}

export function validateIntegrationRequest(request = {}) {
  if (blocked.has(request.mode)) throw new Error('Blocked by HEY AFU safety policy');
  if (request.liveTrading === true || request.brokerageConnected === true) {
    throw new Error('Live trading and brokerage access are disabled');
  }
  const integration = selectIntegration(request.capabilities ?? []);
  if (!integration) throw new Error('No compatible integration registered');
  if (integration.status !== 'verified') {
    throw new Error(`Integration not verified in current runtime: ${integration.name}`);
  }
  return integration;
}

export function buildSafeJobSpec(request = {}) {
  const integration = validateIntegrationRequest(request);
  return {
    tool: integration.name,
    capabilities: request.capabilities ?? [],
    policy: integrationPolicy(),
    input: request.input ?? {}
  };
}
