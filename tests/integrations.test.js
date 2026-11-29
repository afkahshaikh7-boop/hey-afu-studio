import test from 'node:test';
import assert from 'node:assert/strict';
import { integrationPolicy, listIntegrations, selectIntegration, validateIntegrationRequest, buildSafeJobSpec } from '../src/integrations.js';

test('registry is free-only and blocks unsafe infrastructure', () => {
  const policy = integrationPolicy();
  assert.equal(policy.free_only, true);
  assert.equal(policy.paid_requests, false);
  assert.equal(policy.aws, false);
  assert.equal(policy.oracle, false);
  assert.equal(policy.live_trading, false);
});

test('prioritized creative tools are registered but not falsely verified', () => {
  const names = listIntegrations().map(tool => tool.name);
  for (const expected of ['ffmpeg','manim','remotion','motion-canvas','blender','comfyui']) {
    assert.ok(names.includes(expected));
  }
  assert.equal(selectIntegration(['media.render']).name, 'ffmpeg');
  assert.notEqual(listIntegrations().find(tool => tool.name === 'blender').status, 'verified');
});

test('unverified tools cannot be executed and live trading is blocked', () => {
  assert.throws(() => validateIntegrationRequest({ capabilities: ['media.render'] }), /not verified/);
  assert.throws(() => validateIntegrationRequest({ capabilities: ['research.offline'], liveTrading: true }), /disabled/);
  assert.throws(() => buildSafeJobSpec({ capabilities: ['media.render'] }), /not verified/);
});
