import { sampleRankings } from './sampleData';
import { rankStocks } from './rankStocks';
import type { RankedStock } from './types';
import { usePrices } from './usePrices';
import './momentum.css';

const pct = (v: number) => `${v > 0 ? '+' : ''}${(v * 100).toFixed(1)}%`;

export default function Momentum() {
  const prices = usePrices();
  if (prices.status === 'loading') return <p role="status">Loading prices…</p>;
  if (prices.status === 'ready') {
    const { ranked, decisionDate } = rankStocks(prices.data);
    return (
      <Dashboard
        rows={ranked}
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
  analyzed: number;
  date: string;
  updated: string;
  note: string;
}

function Dashboard({ rows, analyzed, date, updated, note }: Props) {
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
        The table shows the top 25.
      </p>
      <dl className="mo-stats">
        {stats.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <div className="mo-scroll">
        <table>
          <thead>
            <tr>
              {['Rank', 'Ticker', 'Company', 'Price', '6-month', '12-month', 'Score'].map((h) => (
                <th key={h} scope="col">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.slice(0, 25).map((r) => (
              <tr key={r.ticker}>
                <td>{r.rank}</td>
                <th scope="row">{r.ticker}</th>
                <td>{r.company}</td>
                <td>${r.price.toFixed(2)}</td>
                <td>{pct(r.momentum6m)}</td>
                <td>{pct(r.momentum12m)}</td>
                <td>{pct(r.score)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
