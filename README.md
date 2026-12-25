# Personal website

Built with [Astro](https://astro.build). Every page is plain HTML, and projects and career stops are Markdown files.

## Add a project or a career stop

```sh
npm run new project "My project"
npm run new stop "My new job"
```

This creates a Markdown file in `src/content/projects` or `src/content/career`. Write in it, then delete the `draft: true` line and push. The cover tiles, share image and sitemap make themselves.

A stop is one place on the career tram. Its `order` decides where the tram gets to it, and the hill grows to fit.

Drafts show while you work and never on the live site.

## Work on it

```sh
npm install
npm run dev
```

## Where things are

| What | Where |
| --- | --- |
| Your name, tagline, email and links | `src/site.ts` |
| The order of the homepage | `src/pages/index.astro` |
| Career stops | `src/content/career` |
| Contact form and analytics ids | `src/site.ts` |
| Projects | `src/content/projects` |
| Tile patterns | `src/lib/tiles.ts` |
| Page parts | `src/components` |

A project keeps the same tile pattern as long as its file name stays the same. To choose one yourself, add `pattern: 0` to `pattern: 5`.

## Publish

Pushing to `main` publishes the site. In the repository, Settings > Pages > Source has to be "GitHub Actions".

When your domain is back, change `site` in `astro.config.mjs` and add a file `public/CNAME` with the domain in it.
