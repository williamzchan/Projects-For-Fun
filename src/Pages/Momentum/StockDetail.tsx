import PriceChart from './PriceChart';
import { pct } from './format';
import type { RankedStock } from './types';

interface Props {
  stock: RankedStock;
  total: number;
  closes?: [string, number][];
  onClose: () => void;
}

export default function StockDetail({ stock, total, closes, onClose }: Props) {
  const change = closes?.length ? closes[closes.length - 1][1] / closes[0][1] - 1 : null;
  return (
    <section className="mo-detail" aria-label={`${stock.ticker} details`}>
      <button type="button" className="mo-close" onClick={onClose}>Close</button>
      <h2>{stock.ticker}: {stock.company}</h2>
      <p>Rank {stock.rank} of {total} qualifying stocks.</p>
      <p>
        6-month return {pct(stock.momentum6m)} and 12-month return {pct(stock.momentum12m)}, both
        skipping the latest month. Score = ({pct(stock.momentum6m)} + {pct(stock.momentum12m)}) ÷ 2
        = <strong>{pct(stock.score)}</strong>.
      </p>
      {closes && change !== null ? (
        <>
          <p>
            Adjusted daily closes, {closes[0][0]} to {closes[closes.length - 1][0]}: {pct(change)}.
            The chart includes days after the scoring window.
          </p>
          <PriceChart key={stock.ticker} closes={closes} />
        </>
      ) : (
        <p>No price history for sample stocks.</p>
      )}
    </section>
  );
}
