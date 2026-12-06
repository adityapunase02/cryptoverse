# CryptoVerse

Live crypto exchanges, coin prices (INR/USD) and price charts, with a 3D bitcoin on the home page.
Data comes from the [CoinGecko API](https://www.coingecko.com/en/api).

Live: https://cryptoverse-eta-ten.vercel.app

## Run locally

```bash
npm install
npm run dev
```

## Stack

React 18 · Vite · React Router · Chart.js (react-chartjs-2) · Three.js (@react-three/fiber, drei) · axios · react-icons · react-loader-spinner

## Configuration

| Variable | Required | Purpose |
|---|---|---|
| `VITE_COINGECKO_API_KEY` | No | Free CoinGecko Demo API key. Raises the rate limit a lot compared with keyless access. |

## Notes

- `public/bitcoin.glb` (the 3D model, ~6.5 MB) is downloaded during `npm run build` by `scripts/fetch-model.mjs` if it is not in the repo. Commit the file to `public/` to remove that dependency.
- `vercel.json` and `public/_redirects` make page refreshes on routes like `/coins/bitcoin` work on Vercel and Netlify.
- API responses are cached for 2 minutes and failed requests show a Retry button (see `src/components/api.js`).

This code was restored from the source maps of the original Netlify deployment. The earlier, simpler Vite version is kept on the `legacy-vite-app` branch.
