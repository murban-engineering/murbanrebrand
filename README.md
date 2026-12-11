# murbanrebrand

This is a [Next.js](https://nextjs.org) project bootstrapped with [v0](https://v0.app).

## GitHub Pages deployment

This project is configured for a seamless GitHub Pages deployment:

- `next.config.mjs` exports the app as static files into `out/` for GitHub Pages.
- GitHub Pages builds serve committed WebP assets directly; Vercel builds use the Next.js image optimizer and Vercel's CDN when `VERCEL=1` is supplied.
- The GitHub Actions workflow in `.github/workflows/deploy.yml` builds and deploys the `out/` folder automatically on pushes to the `images` branch.
- The workflow automatically sets the correct base path for both project Pages sites, such as `/murbanrebrand`, and user or organization Pages sites, such as `owner.github.io`.

To enable the deployment in GitHub:

1. Go to the repository **Settings** tab.
2. Open **Pages**.
3. Set **Build and deployment** → **Source** to **GitHub Actions**.
4. Push to `images` or run the **Deploy to GitHub Pages** workflow manually.

For local verification, run:

```bash
pnpm install
pnpm build:pages
```

The static site will be generated in `out/`.

## Image delivery

The shared `SiteImage` component uses Vercel image optimization for Vercel builds, which generates responsive modern formats and caches the results on Vercel's CDN. Non-Vercel builds keep static export enabled and use the committed WebP files directly. `vercel.json` applies long-lived caching to static image URLs.

To prepare WebP files for new public images, install Pillow with `python -m pip install Pillow` and run `python scripts/convert-public-images-to-webp.py`. The script keeps sources by default. After reviewing the generated files, run `python scripts/convert-public-images-to-webp.py --replace-originals` to update local references and remove replaced source images.

## Built with v0

This repository is linked to a [v0](https://v0.app) project. You can continue developing by visiting the link below -- start new chats to make changes, and v0 will push commits directly to this repo. Pushes to `images` deploy to GitHub Pages.

[Continue working on v0 →](https://v0.app/chat/projects/prj_nwvTBzDFbHCN26hEvJvtetdXW4Oq)

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Learn More

To learn more, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.
- [v0 Documentation](https://v0.app/docs) - learn about v0 and how to use it.

<a href="https://v0.app/chat/api/kiro/clone/murban-engineering/murbanrebrand" alt="Open in Kiro"><img src="https://pdgvvgmkdvyeydso.public.blob.vercel-storage.com/open%20in%20kiro.svg?sanitize=true" /></a>
