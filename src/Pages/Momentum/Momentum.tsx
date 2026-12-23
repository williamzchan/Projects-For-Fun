import { sampleRankings as rows } from './sampleData';
import { usePrices, type PriceData } from './usePrices';
import './momentum.css';

const pct = (v: number) => `${v > 0 ? '+' : ''}${(v * 100).toFixed(1)}%`;

function Prices({ data }: { data: PriceData }) {
  const latest = data.stocks.map((s) => s.closes[s.closes.length - 1][0]).sort().pop();
  return (
    <main className="mo">
      <h1>S&amp;P 500 prices</h1>
      <p role="note" className="mo-note">
        Private local data from Alpaca. Momentum rankings arrive in Sprint 3.
      </p>
      <p>
        {data.stocks.length} stocks loaded, {data.missing.length} missing. Latest trading day: {latest}.
        Fetched {new Date(data.fetchedAt).toLocaleString()}.
      </p>
      <div className="mo-scroll">
        <table className="mo-prices">
          <thead>
            <tr>
              {['Ticker', 'Company', 'Last close', 'Date'].map((h) => (
                <th key={h} scope="col">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.stocks.map((s) => {
              const [date, close] = s.closes[s.closes.length - 1];
              return (
                <tr key={s.ticker}>
                  <th scope="row">{s.ticker}</th>
                  <td>{s.company}</td>
                  <td>${close.toFixed(2)}</td>
                  <td>{date}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </main>
  );
}

export default function Momentum() {
  const prices = usePrices();
  if (prices.status === 'loading') return <p role="status">Loading prices…</p>;
  if (prices.status === 'ready') return <Prices data={prices.data} />;
  return (
    <>
      {prices.status === 'error' && <p role="alert">{prices.message}</p>}
      <SampleDashboard />
    </>
  );
}

function SampleDashboard() {
  const positive = rows.filter((r) => r.score > 0).length;
  const stats: [string, string][] = [
    ['Stocks analyzed', String(rows.length)],
    ['Qualifying stocks', String(rows.length)],
    ['Positive momentum', `${positive} of ${rows.length}`],
    ['Top stock', rows[0]?.ticker ?? 'None'],
    ['Analysis date', 'Sample'],
    ['Last data update', 'Not connected'],
  ];

  return (
    <main className="mo">
      <h1>Momentum rankings</h1>
      <p role="note" className="mo-note">
        Sample data with made-up companies. Not investment advice.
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
            {rows.map((r) => (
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
