# mahdiyar260.github.io

Portfolio of **Mahdiyar Afsari** (مهدیار افسری), built with [Astro](https://astro.build).

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
```

- All text, projects, education, skills and contacts: `src/data/site.ts`
- Each project's card picture: `src/components/Art.astro`
- Publishing: every push to `main` builds and deploys through `.github/workflows/deploy.yml`
  (GitHub Settings → Pages → Source: **GitHub Actions**).
- Custom domain: add `public/CNAME` with the domain and change `site` in `astro.config.mjs`.
