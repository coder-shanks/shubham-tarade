# Shubham Tarade

A React and TypeScript portfolio built with Vite.

## Local development

```sh
pnpm install --frozen-lockfile
pnpm dev --port 5182 --strictPort
```

Run `pnpm lint` and `pnpm build` before publishing. The build checks TypeScript and writes the static site to `dist/`.

## Content

- Edit the profile, career history, education and contact details in `src/data/resume.json`. The website counts completed years since August 2017.
- Run `node scripts/cv.mjs` after changing the résumé. It prints the summary, the first `cvBullets` entries for each role, project descriptions from the script and the education details to `public/Shubham_Tarade_CV.pdf`. The script uses Google Chrome. Set `CHROMIUM_PATH` to use a different Chromium executable.
- Edit the portfolio project notes, display order and game URLs in `src/data/work.ts`. Each project has a shareable link, such as `/#work/globant`.
- The three views of Sagarwadi are captures from Konkan Summer. The Ginja Ninja cover uses the game’s title artwork. Both games open separately. The other four project illustrations are conceptual.
