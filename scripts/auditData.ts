import { readFile } from 'node:fs/promises';
import { rankStocks, shiftMonth } from '../src/Pages/Momentum/rankStocks.ts';
import type { PriceData } from '../src/Pages/Momentum/usePrices.ts';

const data = JSON.parse(await readFile('local-data/prices.json', 'utf8')) as PriceData;
const { ranked, excluded, decisionDate } = rankStocks(data);
const decision = decisionDate.slice(0, 7);

// Second calculation, written separately: last close on or before each month's end
let mismatches = 0;
for (const row of ranked) {
  const closes = data.stocks.find((s) => s.ticker === row.ticker)!.closes;
  const at = (back: number) =>
    closes.filter(([d]) => d.slice(0, 7) <= shiftMonth(decision, -back)).at(-1)![1];
  const score = (at(1) / at(6) - 1 + (at(1) / at(12) - 1)) / 2;
  if (Math.abs(score - row.score) > 1e-9) mismatches++;
}

console.log(`Analysis date: ${decisionDate}`);
console.log(`Ranked ${ranked.length}, score mismatches: ${mismatches}`);
console.log(`Excluded: ${excluded.join(', ') || 'none'}`);
console.log('One-day moves over 40% among the top 25 (check these against news or splits):');
for (const row of ranked.slice(0, 25)) {
  const closes = data.stocks.find((s) => s.ticker === row.ticker)!.closes;
  closes.forEach(([date, price], i) => {
    const change = i ? price / closes[i - 1][1] - 1 : 0;
    if (Math.abs(change) > 0.4) console.log(`  ${row.ticker} ${date} ${(change * 100).toFixed(0)}%`);
  });
}
