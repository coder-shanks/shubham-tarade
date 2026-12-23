# Shubham Tarade

A React and TypeScript portfolio built with Vite.

## Local development

```sh
pnpm install --frozen-lockfile
pnpm dev --port 5182 --strictPort
```

Run `pnpm lint` and `pnpm build` before publishing. The build checks TypeScript and writes the static site to `dist/`.

## Content

- Edit the profile, career history and contact details in `src/data/resume.json`. The website counts completed years since August 2017.
- The Résumé button opens the Canva PDF on Google Drive. Update `cv` in `src/data/resume.json` if the share link changes.
- Edit the portfolio project notes, display order and live links in `src/data/work.ts` (`play` for games, `site` for tools). Each project has a shareable link, such as `/#work/globant`.
- The three views of Sagarwadi are captures from Konkan Summer. The Ginja Ninja cover uses the game’s title artwork. Both games open separately. Tier List Maker and Redact Privately use screenshots. The two enterprise illustrations are conceptual.

- `public/og.png` is the 1200×630 card shown when the site is shared. Its URL in `index.html` is absolute, so update it if the domain changes.

## Timeline artwork

- [Globant logo](https://commons.wikimedia.org/wiki/File:Globant_Logo.svg) by Globant, reproduced unchanged under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
- [RedBrick AI icon](https://www.redbrickai.com/logo/icon-only.png) from the company website.
- [Siemens wordmark](https://www.siemens-advanta.com/themes/custom/particle/apps/drupal/siemens.svg) from Siemens Advanta.
- [Tata Consultancy Services logo](https://en.wikipedia.org/wiki/File:Tata_Consultancy_Services.svg) from Wikipedia.
