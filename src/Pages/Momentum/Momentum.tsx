import { sampleRankings as rows } from './sampleData';
import './momentum.css';

const pct = (v: number) => `${v > 0 ? '+' : ''}${(v * 100).toFixed(1)}%`;

export default function Momentum() {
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
