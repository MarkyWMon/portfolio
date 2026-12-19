# portfolio

Mark Monahan's career portfolio, built with Astro and deployed to Cloudflare Workers (static assets).

## Editing

- Each project is a Markdown file in `src/content/projects/`. The front matter sets the title, summary, section (`work`, `training`, `speaking`, `writing`, `sector`), year, order and cover. Add `draft: true` to hide a project.
- Covers are in `public/covers/`, slide images in `public/slides/<deck>/`, downloads in `public/files/`.
- The career page is `src/pages/career.astro`.

## Running locally

```
npm install
npm run dev
```

## Deploying

Cloudflare Workers Builds is connected to this repo: every push to `main` runs `npm run build` and `npx wrangler deploy`, which publishes `dist/` using `wrangler.jsonc`.
