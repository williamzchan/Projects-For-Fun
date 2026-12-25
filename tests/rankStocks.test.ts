import { test } from 'node:test';
import assert from 'node:assert/strict';
import { rankStocks, shiftMonth } from '../src/Pages/Momentum/rankStocks.ts';

// 12-month start, 6-month start, end of both, analysis date
const DAYS = ['2025-11-28', '2026-05-29', '2026-10-30', '2026-11-30'];

const stock = (ticker: string, prices: number[], days = DAYS) => ({
  ticker,
  company: ticker,
  closes: days.map((d, i): [string, number] => [d, prices[i]]),
});
const run = (...stocks: ReturnType<typeof stock>[]) =>
  rankStocks({ fetchedAt: '2026-12-23T12:00:00Z', stocks, missing: [] });
const near = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-9, `${a} != ${b}`);

test('matches a hand calculation', () => {
  const [a] = run(stock('A', [100, 120, 150, 180])).ranked;
  near(a.momentum6m, 0.25); // 150 / 120 - 1
  near(a.momentum12m, 0.5); // 150 / 100 - 1
  near(a.score, 0.375);
  assert.equal(a.price, 180);
});

test('the skipped month and later prices do not change the score', () => {
  const later = [...DAYS, '2026-12-22'];
  const [a] = run(stock('A', [100, 120, 150, 1]) ).ranked;
  const [b] = run(stock('A', [100, 120, 150, 999, 5000], later)).ranked;
  near(a.score, b.score);
});

test('excludes short history, a missing month-end and bad prices', () => {
  const result = run(
    stock('OK', [1, 1, 1, 1]),
    stock('NEW', [1, 1, 1], DAYS.slice(1)),
    stock('GAP', [1, 1, 1], [DAYS[0], DAYS[2], DAYS[3]]),
    stock('ZERO', [0, 1, 1, 1]),
    stock('NAN', [1, Number.NaN, 1, 1]),
    stock('STALE', [1, 1, 1], DAYS.slice(0, 3)),
    stock('EARLY', [1, 1, 1, 1], ['2025-11-27', ...DAYS.slice(1)]),
  );
  assert.deepEqual(result.ranked.map((s) => s.ticker), ['OK']);
  assert.equal(result.excluded.length, 6);
});

test('ranking does not depend on input order, and ties sort by ticker', () => {
  const [a, b, c] = [stock('A', [1, 1, 1, 1]), stock('B', [1, 1, 1, 1]), stock('C', [1, 1, 2, 2])];
  for (const input of [[a, b, c], [c, b, a]]) {
    assert.deepEqual(run(...input).ranked.map((s) => s.ticker), ['C', 'A', 'B']);
  }
});

test('month arithmetic crosses years', () => {
  assert.equal(shiftMonth('2026-01', -1), '2025-12');
  assert.equal(shiftMonth('2026-11', -12), '2025-11');
});
