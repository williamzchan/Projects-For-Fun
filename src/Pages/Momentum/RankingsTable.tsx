import { useState } from 'react';
import { pct } from './format';
import type { RankedStock } from './types';

const columns: [keyof RankedStock, string][] = [
  ['rank', 'Rank'], ['ticker', 'Ticker'], ['company', 'Company'], ['price', 'Price'],
  ['momentum6m', '6-month'], ['momentum12m', '12-month'], ['score', 'Score'],
];

export default function RankingsTable({ rows, onSelect }: {
  rows: RankedStock[];
  onSelect: (ticker: string) => void;
}) {
  const [query, setQuery] = useState('');
  const [topOnly, setTopOnly] = useState(true);
  const [bothPositive, setBothPositive] = useState(false);
  const [sort, setSort] = useState<{ key: keyof RankedStock; dir: 1 | -1 }>({ key: 'rank', dir: 1 });

  const q = query.trim().toLowerCase();
  const shown = rows
    // A search looks through every stock, not only the top 25
    .filter((r) =>
      q ? `${r.ticker} ${r.company}`.toLowerCase().includes(q) : !topOnly || r.rank <= 25,
    )
    .filter((r) => !bothPositive || (r.momentum6m > 0 && r.momentum12m > 0))
    .sort((a, b) => {
      const x = a[sort.key];
      const y = b[sort.key];
      return sort.dir * (typeof x === 'string' ? x.localeCompare(String(y)) : x - Number(y));
    });

  return (
    <>
      <div className="mo-controls">
        <label>
          Search <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
        <label>
          <input type="checkbox" checked={topOnly} onChange={(e) => setTopOnly(e.target.checked)} />{' '}
          Top 25 only
        </label>
        <label>
          <input type="checkbox" checked={bothPositive} onChange={(e) => setBothPositive(e.target.checked)} />{' '}
          Both returns positive
        </label>
        <span role="status">{shown.length} shown</span>
      </div>
      <div className="mo-scroll">
        <table>
          <thead>
            <tr>
              {columns.map(([key, label]) => (
                <th
                  key={key}
                  scope="col"
                  aria-sort={sort.key !== key ? undefined : sort.dir === 1 ? 'ascending' : 'descending'}
                >
                  <button
                    type="button"
                    onClick={() => setSort({ key, dir: sort.key === key && sort.dir === 1 ? -1 : 1 })}
                  >
                    {label}{sort.key === key ? (sort.dir === 1 ? ' ▲' : ' ▼') : ''}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {shown.map((r) => (
              <tr key={r.ticker}>
                <td>{r.rank}</td>
                <th scope="row">
                  <button type="button" onClick={() => onSelect(r.ticker)}>{r.ticker}</button>
                </th>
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
    </>
  );
}
