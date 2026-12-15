import test from 'node:test';
import assert from 'node:assert/strict';
import { computeNet, boundaryShortfall, goalProgress, summarize } from '../public/js/lib/calc.js';
import { weekRange, monthRange } from '../public/js/lib/date.js';
import { amountError, dateError } from '../public/js/lib/validate.js';

const entries = [
  { type: 'fare', amount: 900 },
  { type: 'expense', category: 'fuel', amount: 250 },
  { type: 'expense', category: 'food', amount: 80 },
];

test('renter take-home subtracts boundary', () => {
  assert.equal(computeNet({ entries, boundary: 200 }), 370);
});
test('owner take-home has no boundary', () => {
  assert.equal(computeNet({ entries }), 570);
});
test('centavos add up exactly', () => {
  const fares = [0.1, 0.2].map((amount) => ({ type: 'fare', amount }));
  assert.equal(computeNet({ entries: fares }), 0.3);
});
test('boundary shortfall and goal progress stay in range', () => {
  assert.equal(boundaryShortfall({ entries: [], boundary: 200 }), 200);
  assert.equal(boundaryShortfall({ entries, boundary: 200 }), 0);
  assert.equal(goalProgress(-50, 500), 0);
  assert.equal(goalProgress(900, 500), 100);
});
test('summary totals and best day', () => {
  const s = summarize([
    { date: '2026-12-01', boundary: 200, entries },
    { date: '2026-12-02', boundary: 0, entries },
  ]);
  assert.equal(s.net, 940);
  assert.equal(s.bestDay.date, '2026-12-02');
  assert.equal(s.fuelShare, 76);
  assert.equal(summarize([]).bestDay, null);
});
test('week starts Monday; month ends on the last day', () => {
  assert.deepEqual(weekRange('2026-12-20'), { from: '2026-12-14', to: '2026-12-20' });
  assert.equal(monthRange('2028-02-10').to, '2028-02-29');
});
test('rejects bad input', () => {
  for (const bad of ['', 'abc', -1, 0, 1.234, 1e9]) assert.ok(amountError(bad), String(bad));
  assert.ok(dateError('2026-02-30', '2026-12-14'));
  assert.ok(dateError('2026-12-15', '2026-12-14'));
});
