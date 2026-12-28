# Purbasha Basu — Broadcast Portfolio

A responsive, multi-tab editorial broadcast portfolio website for **Purbasha Basu** (Anchor, Field Reporter & Voice-Over Artist).

## Zero-Config GitHub Pages Deployment

No code changes, API keys, or environment variables are needed.

1. Download this project as a ZIP and extract all files (make sure the hidden `.github/` folder is included).
2. Upload/push all extracted files to a GitHub repository on the `main` (or `master`) branch.
3. In your GitHub repository, open **Settings → Pages**.
4. Under **Build and deployment → Source**, select **GitHub Actions**.
5. Any push to `main`/`master` (or manually running **Actions → Deploy Portfolio to GitHub Pages → Run workflow**) builds and publishes the site automatically.

> Built with `base: './'` and static ES-imported assets inside `src/assets/images/`, so every image, font, and animation works cleanly on any GitHub Pages subpath (`https://<username>.github.io/<repo>/`), Vercel, or Netlify without extra edits.

## Local Development

```bash
npm install
npm run dev
```

Production build & preview:

```bash
npm run build
npm run preview
```

Type-check:

```bash
npm run lint
```

## Updating Content & Images

- Portfolio text, contact details, social links, and image imports are centralized in `src/data/portfolioData.ts`.
- To replace the portrait, place the new image inside `src/assets/images/` and update the `anchorPortraitImg` import on line 1 of `src/data/portfolioData.ts`.
