/*
 * Method (monthly, decided at the last completed month-end M):
 *   6-month  = close(M-1) / close(M-6)  - 1
 *   12-month = close(M-1) / close(M-12) - 1
 *   score    = average of the two
 * The month between M-1 and M is skipped to reduce short-term reversal.
 * Nothing dated after M-1 affects a score.
 */
import type { PriceData } from './usePrices';
import type { RankedStock } from './types';

/** "2026-11" shifted by n months */
export function shiftMonth(month: string, n: number): string {
  const [y, m] = month.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1 + n, 1)).toISOString().slice(0, 7);
}

export function rankStocks(data: PriceData) {
  const decision = shiftMonth(data.fetchedAt.slice(0, 7), -1);

  // Last trading day of each month, taken across all stocks
  const monthEnd = new Map<string, string>();
  for (const s of data.stocks) {
    for (const [date] of s.closes) {
      const month = date.slice(0, 7);
      if (date > (monthEnd.get(month) ?? '')) monthEnd.set(month, date);
    }
  }

  const scored: Omit<RankedStock, 'rank'>[] = [];
  const excluded: string[] = [];

  for (const s of data.stocks) {
    const byDate = new Map(s.closes);
    const closeAt = (back: number) => {
      const price = byDate.get(monthEnd.get(shiftMonth(decision, -back)) ?? '');
      return price !== undefined && Number.isFinite(price) && price > 0 ? price : undefined;
    };
    const [now, end, six, twelve] = [0, 1, 6, 12].map(closeAt);
    if (!now || !end || !six || !twelve) {
      excluded.push(s.ticker);
      continue;
    }
    const momentum6m = end / six - 1;
    const momentum12m = end / twelve - 1;
    scored.push({
      ticker: s.ticker,
      company: s.company,
      price: now,
      momentum6m,
      momentum12m,
      score: (momentum6m + momentum12m) / 2,
    });
  }

  const ranked: RankedStock[] = scored
    .sort((a, b) => b.score - a.score || a.ticker.localeCompare(b.ticker))
    .map((s, i) => ({ ...s, rank: i + 1 }));

  return { ranked, excluded, decisionDate: monthEnd.get(decision) ?? 'unavailable' };
}
