import test from 'node:test';
import assert from 'node:assert/strict';
import { classifyInstruction } from '../src/providers.js';
import { simulateMovingAverage } from '../src/research.js';

test('routes media instructions without enabling paid or live actions', () => {
  const result = classifyInstruction('Create an anime video with subtitles');
  assert.deepEqual(result, ['media.queue', 'audio.queue']);
});

test('routes financial instructions to offline research', () => {
  const result = classifyInstruction('Backtest historical finance data');
  assert.deepEqual(result, ['research.offline']);
});

test('simulates historical candles without brokerage access', () => {
  const candles = Array.from({ length: 25 }, (_, i) => ({ close: 100 + i }));
  const result = simulateMovingAverage(candles, { fast: 3, slow: 5, startingCash: 1000 });
  assert.equal(result.mode, 'offline_simulation');
  assert.equal(result.liveTrading, false);
  assert.equal(result.brokerageConnected, false);
  assert.ok(Number.isFinite(result.endingValue));
});
