# Sandbox

A sandbox site for my side projects, built with React and Vite.

## Projects

- **Calculator**
- **To-do list**
- **Pokémon**
- **Momentum:** ranks S&P 500 stocks by 6- and 12-month momentum (login required, not investment advice)

## Tech

React, React Router, Vite, Firebase, TypeScript (Momentum) and Vercel.

## Run locally

```bash
npm install
npm run dev
```

## Momentum data (optional)

The live site shows sample data. To see real prices locally, add your Alpaca keys to `.env.local`:

```
ALPACA_KEY_ID=your-key-id
ALPACA_SECRET_KEY=your-secret
```

Then fetch the prices:

```bash
npx tsx --env-file=.env.local scripts/fetchPrices.ts
```

Never commit `.env.local` or `local-data/`.

## Test

```bash
npx tsx --test tests/rankStocks.test.ts
```

## Misc.

#Site link

williamfun.vercel.app
