# Shubham Tarade

A React and TypeScript portfolio built with Vite.

## Local development

```sh
pnpm install --frozen-lockfile
pnpm dev --port 5182 --strictPort
```

Run `pnpm lint` and `pnpm build` before publishing. The latter checks TypeScript and writes the static site to `dist/`.

## Content

- Edit career information, contact links and the résumé URL in `src/data/resume.json`. The introduction counts completed years since August 2017.
- Edit project notes, display order and game URLs in `src/data/work.ts`. A project’s slug also gives its shareable link, such as `/#work/globant`.
- The three views of Sagarwadi are captures from Konkan Summer. The Ginja Ninja cover uses the game’s title artwork. Both games open separately. Their engines and audio stay out of the portfolio bundle.
- The two professional illustrations are conceptual. The arcade controller and artwork for the case studies are SVGs in `public/`.
- Geist comes from Fontsource. The handwritten label uses Kalam, distributed with its license in `public/fonts/`.
