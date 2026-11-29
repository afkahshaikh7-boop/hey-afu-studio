// Educational-only historical simulation. No brokerage, credentials, network calls or live orders.
export function movingAverage(values, window = 5) {
  if (!Array.isArray(values) || window < 1 || values.length < window) return [];
  return values.map((_, i) => i + 1 < window ? null : values.slice(i + 1 - window, i + 1).reduce((a, b) => a + Number(b), 0) / window).filter(v => v !== null);
}

export function simulateMovingAverage(candles, { fast = 5, slow = 20, startingCash = 100000 } = {}) {
  if (!Array.isArray(candles) || candles.length < slow) throw new Error('Insufficient historical candles');
  let cash = Number(startingCash);
  let units = 0;
  const events = [];
  for (let i = slow - 1; i < candles.length; i++) {
    const fastValues = candles.slice(0, i + 1).map(c => Number(c.close));
    const fastMA = fastValues.slice(-fast).reduce((a, b) => a + b, 0) / fast;
    const slowMA = fastValues.slice(-slow).reduce((a, b) => a + b, 0) / slow;
    const price = Number(candles[i].close);
    if (!units && fastMA > slowMA) {
      units = Math.floor(cash / price);
      cash -= units * price;
      events.push({ type: 'hypothetical_buy', index: i, price, units });
    } else if (units && fastMA < slowMA) {
      cash += units * price;
      events.push({ type: 'hypothetical_sell', index: i, price, units });
      units = 0;
    }
  }
  const last = Number(candles[candles.length - 1].close);
  return {
    mode: 'offline_simulation',
    startingCash: Number(startingCash),
    endingValue: cash + units * last,
    returnPercent: ((cash + units * last) / Number(startingCash) - 1) * 100,
    events,
    liveTrading: false,
    brokerageConnected: false,
  };
}
