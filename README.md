# Fredrick Mwepu, portfolio

Personal portfolio built with [Astro](https://astro.build) and hosted on GitHub Pages.

Palette: Powder Blue `#84B4E6` (PANTONE 14-4214 TCX), Sweet Corn `#FBF4DB` (PANTONE 11-0106 TCX),
red `#DD110A` for accents and ink `#12263D` for text. Tokens live at the top of `src/styles/global.css`.

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

## Where things live

| What | File |
| --- | --- |
| Name, intro, contact links, journey, CV | `src/data/site.ts` |
| Projects (one Markdown file each) | `src/content/projects/*.md` |
| Project images | `src/assets/projects/` |
| Colours, type, layout | `src/styles/global.css` |
| Pages | `src/pages/` (home, work, work/[slug], lab, about, cv, 404) |

### Add a project

Copy any file in `src/content/projects/`, change the frontmatter and write the story under the headings.

- `featured: true` puts it on the home page (sorted by `order`).
- `lab: true` moves it from Work to Lab.
- `coverFit: contain` is for renders with a transparent background.
- `draft: true` hides it everywhere.

## Deploy to GitHub Pages

1. Create a repository. Naming it `FreDrickMwepu.github.io` gives the address `https://fredrickmwepu.github.io/`;
   any other name gives `https://fredrickmwepu.github.io/<repo-name>/`. The config handles both.
2. Push this folder to the `main` branch.
3. In the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Every push to `main` now builds and publishes the site (`.github/workflows/deploy.yml`).

### Custom domain later

1. Add a file `public/CNAME` containing the domain, e.g. `fredrickmwepu.com`.
2. In the repository: **Settings → Secrets and variables → Actions → Variables**, add `SITE_URL` = `https://fredrickmwepu.com`.
3. Point the domain's DNS at GitHub Pages and set the domain under **Settings → Pages**.
