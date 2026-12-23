import { useEffect, useState } from 'react';

export interface PriceData {
  fetchedAt: string;
  stocks: { ticker: string; company: string; closes: [string, number][] }[];
  missing: string[];
}

export type PriceState =
  | { status: 'loading' }
  | { status: 'sample' }
  | { status: 'error'; message: string }
  | { status: 'ready'; data: PriceData };

// Real data is only requested by the local dev server, never by the live site.
const isDev = (import.meta as unknown as { env: { DEV: boolean } }).env.DEV;

export function usePrices(): PriceState {
  const [state, setState] = useState<PriceState>({ status: isDev ? 'loading' : 'sample' });

  useEffect(() => {
    if (!isDev) return;
    fetch('/local-data/prices.json')
      .then(async (res) => {
        // A missing file comes back as the app's HTML page
        if (!res.headers.get('content-type')?.includes('json')) {
          throw new Error('No price file. Run the fetch script, then reload.');
        }
        const data = (await res.json()) as PriceData;
        if (!data.stocks?.length) throw new Error('The price file is empty.');
        setState({ status: 'ready', data });
      })
      .catch((e: Error) => setState({ status: 'error', message: e.message }));
  }, []);

  return state;
}
