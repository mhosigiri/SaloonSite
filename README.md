# Inspire Salon and Spa Website

Production-ready React + TypeScript + Vite site for Inspire Salon and Spa.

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

The production output is generated in `dist/`.

## Deployment Notes

This app uses client-side routing (`react-router-dom`). To avoid 404 errors on direct route visits (for example `/hair`, `/facials`, `/waxing`), route rewrite fallback files are included:

- `public/_redirects` for Netlify-style hosting
- `vercel.json` for Vercel

## Deploy Options

### Vercel

1. Import this project into Vercel.
2. Framework preset: `Vite` (auto-detected).
3. Build command: `npm run build`
4. Output directory: `dist`

### Netlify

1. Create a new site from this repository/folder.
2. Build command: `npm run build`
3. Publish directory: `dist`

### Static Host / CDN

If your host does not support rewrites natively, configure it to always serve `index.html` for unknown routes.
