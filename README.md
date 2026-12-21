# oddblox.fun

A playful interactive web-toys hub with **36 browser experiments**, anchored by **Build a Samsung Phone** (with Unpacked Keynote mode) and the linked **Phone Drop Test**.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Free Deployment

- **Cloudflare Pages / Vercel / Netlify:** Connect your GitHub repo with build command `npm run build` and output directory `dist`.
- **GitHub Pages:** This project uses hash routing (`#/toy`) and relative asset paths (`base: './'`), so built files in `dist/` work seamlessly on subpaths like `https://<username>.github.io/<repo>/`.

## Configuration

Edit [`src/config.ts`](src/config.ts) to customize:
- Site name, tagline, and footer note
- `AFFILIATE_CONFIG` (Amazon domain, tracking tag, disclosure copy)

## Disclaimer

Fan-made parody and interactive playground — not affiliated with Samsung Electronics or any brands referenced inside satirical experiments.
