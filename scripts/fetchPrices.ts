import { mkdir, writeFile } from 'node:fs/promises';

const LIST_URL =
  'https://raw.githubusercontent.com/datasets/s-and-p-500-companies/main/data/constituents.csv';
const BARS_URL = 'https://data.alpaca.markets/v2/stocks/bars';
const DAY = 86_400_000;

const key = process.env.ALPACA_KEY_ID;
const secret = process.env.ALPACA_SECRET_KEY;
if (!key || !secret) throw new Error('Set ALPACA_KEY_ID and ALPACA_SECRET_KEY in .env.local');

async function get(url: string, headers: Record<string, string> = {}): Promise<Response> {
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(url, { headers });
    if (res.ok) return res;
    if (attempt >= 3 || (res.status !== 429 && res.status < 500)) {
      throw new Error(`${res.status} ${await res.text()}`);
    }
    await new Promise((done) => setTimeout(done, attempt * 20_000));
  }
}

const csv = await (await get(LIST_URL)).text();
const companies = new Map<string, string>();
for (const line of csv.trim().split(/\r?\n/).slice(1)) {
  const match = line.match(/^([^,]+),("(?:[^"]|"")*"|[^,]*)/);
  if (match) companies.set(match[1], match[2].replace(/^"|"$/g, '').replace(/""/g, '"'));
}
if (companies.size < 450) throw new Error(`Stock list looks wrong: ${companies.size} rows`);

const tickers = [...companies.keys()];
const closes: Record<string, [string, number][]> = {};
const isoDay = (ms: number) => new Date(ms).toISOString().slice(0, 10);

for (let i = 0; i < tickers.length; i += 100) {
  let pageToken: string | null = null;
  do {
    const params = new URLSearchParams({
      symbols: tickers.slice(i, i + 100).join(','),
      timeframe: '1Day',
      start: isoDay(Date.now() - 420 * DAY),
      end: isoDay(Date.now() - DAY),
      adjustment: 'all',
      feed: 'sip',
      limit: '10000',
    });
    if (pageToken) params.set('page_token', pageToken);
    const res = await get(`${BARS_URL}?${params}`, {
      'APCA-API-KEY-ID': key,
      'APCA-API-SECRET-KEY': secret,
    });
    const body = (await res.json()) as {
      bars: Record<string, { t: string; c: number }[]> | null;
      next_page_token: string | null;
    };
    for (const [ticker, bars] of Object.entries(body.bars ?? {})) {
      (closes[ticker] ??= []).push(...bars.map((b): [string, number] => [b.t.slice(0, 10), b.c]));
    }
    pageToken = body.next_page_token;
  } while (pageToken);
  console.log(`Fetched ${Math.min(i + 100, tickers.length)} of ${tickers.length}`);
}

const stocks = tickers
  .filter((t) => closes[t]?.length)
  .map((t) => ({ ticker: t, company: companies.get(t)!, closes: closes[t] }));
const missing = tickers.filter((t) => !closes[t]?.length);
if (!stocks.length) throw new Error('No price data returned');

await mkdir('local-data', { recursive: true });
await writeFile(
  'local-data/prices.json',
  JSON.stringify({ fetchedAt: new Date().toISOString(), stocks, missing }),
);
console.log(`Saved ${stocks.length} stocks. Missing: ${missing.join(', ') || 'none'}`);
