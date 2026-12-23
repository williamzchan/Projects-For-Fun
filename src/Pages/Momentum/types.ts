export interface StockMomentum {
  ticker: string;
  company: string;
  price: number;
  /** Returns as decimals (0.25 = 25%), both excluding the latest month */
  momentum6m: number;
  momentum12m: number;
}

export interface RankedStock extends StockMomentum {
  rank: number;
  score: number;
}
