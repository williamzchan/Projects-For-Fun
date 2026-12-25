import { sampleRankings } from './sampleData';
import { useState } from 'react';
import RankingsTable from './RankingsTable';
import StockDetail from './StockDetail';
import { rankStocks } from './rankStocks';
import type { RankedStock } from './types';
import { usePrices } from './usePrices';
import './momentum.css';

export default function Momentum() {
  const prices = usePrices();
  if (prices.status === 'loading') return <p role="status">Loading prices…</p>;
  if (prices.status === 'ready') {
    const { ranked, decisionDate } = rankStocks(prices.data);
    return (
      <Dashboard
        rows={ranked}
        history={prices.data.stocks}
        analyzed={prices.data.stocks.length}
        date={decisionDate}
        updated={new Date(prices.data.fetchedAt).toLocaleDateString()}
        note="Private local data from Alpaca."
      />
    );
  }
  return (
    <>
      {prices.status === 'error' && <p role="alert">{prices.message}</p>}
      <Dashboard
        rows={sampleRankings}
        analyzed={sampleRankings.length}
        date="Sample"
        updated="Not connected"
        note="Sample data with made-up companies."
      />
    </>
  );
}

interface Props {
  rows: RankedStock[];
  history?: { ticker: string; closes: [string, number][] }[];
  analyzed: number;
  date: string;
  updated: string;
  note: string;
}

function Dashboard({ rows, history, analyzed, date, updated, note }: Props) {
  const [selected, setSelected] = useState<string | null>(null);
  const stock = rows.find((r) => r.ticker === selected);
  const positive = rows.filter((r) => r.score > 0).length;
  const stats: [string, string][] = [
    ['Stocks analyzed', String(analyzed)],
    ['Qualifying stocks', String(rows.length)],
    ['Positive momentum', `${positive} of ${rows.length}`],
    ['Top stock', rows[0]?.ticker ?? 'None'],
    ['Analysis date', date],
    ['Last data update', updated],
  ];

  return (
    <main className="mo">
      <h1>Momentum rankings</h1>
      <p role="note" className="mo-note">
        {note} Not investment advice.
      </p>
      <p>
        Score is the average of the 6-month and 12-month returns. Both stop one month before the
        analysis date, so the latest month is skipped. Price is the close on the analysis date.
        Select a ticker for details.
      </p>
      <dl className="mo-stats">
        {stats.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      {stock && (
        <StockDetail
          stock={stock}
          total={rows.length}
          closes={history?.find((h) => h.ticker === stock.ticker)?.closes}
          onClose={() => setSelected(null)}
        />
      )}
      <RankingsTable rows={rows} onSelect={setSelected} />
    </main>
  );
}
