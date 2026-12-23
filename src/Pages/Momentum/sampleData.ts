import type { RankedStock, StockMomentum } from './types';

// Made-up companies. Replaced by real data in Sprint 2.
const stocks: StockMomentum[] = [
  { ticker: 'AAA', company: 'Sample Alpha', price: 182.4, momentum6m: 0.31, momentum12m: 0.58 },
  { ticker: 'BBB', company: 'Sample Beacon', price: 94.15, momentum6m: 0.27, momentum12m: 0.41 },
  { ticker: 'CCC', company: 'Sample Cobalt', price: 411.02, momentum6m: 0.19, momentum12m: 0.47 },
  { ticker: 'DDD', company: 'Sample Delta', price: 56.8, momentum6m: 0.22, momentum12m: 0.24 },
  { ticker: 'EEE', company: 'Sample Ember', price: 238.66, momentum6m: 0.08, momentum12m: 0.29 },
  { ticker: 'FFF', company: 'Sample Fjord', price: 73.21, momentum6m: -0.04, momentum12m: 0.11 },
];

// Placeholder scoring (simple average). The real method is Sprint 3.
export const sampleRankings: RankedStock[] = stocks
  .map((s) => ({ ...s, score: (s.momentum6m + s.momentum12m) / 2 }))
  .sort((a, b) => b.score - a.score)
  .map((s, i) => ({ ...s, rank: i + 1 }));
