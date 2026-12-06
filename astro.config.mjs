// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages: the deploy workflow sets GITHUB_REPOSITORY ("owner/repo").
// - repo "<owner>.github.io"  -> served at https://<owner>.github.io/        (base "/")
// - any other repo name       -> served at https://<owner>.github.io/<repo>/ (base "/<repo>")
// When a custom domain arrives, set the repo variable SITE_URL (e.g. https://fredrickmwepu.com)
// and add public/CNAME; the base then becomes "/".
const repo = process.env.GITHUB_REPOSITORY ?? '';
const [owner = '', name = ''] = repo.split('/');
const customSite = process.env.SITE_URL;
const isUserSite = name.toLowerCase() === `${owner.toLowerCase()}.github.io`;

const site = customSite || (owner ? `https://${owner.toLowerCase()}.github.io` : 'http://localhost:4321');
const base = customSite || !name || isUserSite ? '/' : `/${name}`;

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  image: {
    layout: 'constrained',
    responsiveStyles: true,
  },
});
