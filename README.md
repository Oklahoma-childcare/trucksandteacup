# Trucks and Teacups Daycare — Website

A custom, responsive 5-page website built as a **design concept and informational preview** for **Trucks and Teacups Daycare**, Noble, Oklahoma.

## Pages
- Home — `/`
- Age Groups — `/programs/`
- About — `/about/`
- FAQs — `/faq/`
- Contact — `/contact/`

## Local preview (Local + Network URLs)

You need Node.js installed, but there are **no package dependencies** to install.

```sh
npm run dev
```

Your terminal will display:
- `Local: http://localhost:5173/`
- `Network: http://YOUR-LAN-IP:5173/`

Open the Network URL from another device on the same Wi-Fi. Local firewall settings may need to allow port 5173.

## Production / Vercel

```sh
npm run build
```

`dist/` is created automatically. `vercel.json` specifies `dist` as the output directory. Use **Other** as the Vercel framework preset, Build Command `npm run build`, and Output Directory `dist`.

## Brand and factual accuracy

- `assets/brand.svg`, `assets/favicon.svg`, and `assets/hero-world.svg` are **original concept illustrations**, not official provider branding or photography.
- Public business details are grounded in the Oklahoma Human Services listing for license `K830057880`.
- Licensed capacity is intentionally omitted from the public website.
- Facebook and Instagram are omitted: an official enterprise-owned social profile has not been established.
- The website should be approved by the childcare provider before being represented as official.
- See `UNVERIFIED-ITEMS-AUDIT.md` for verification decisions and source links.
