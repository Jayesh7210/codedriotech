# codedrio.co.in

Website for CodeDrio Technologies, a software development company. See `DESIGN.md` for the visual rules.

## Stack

React 19 + Vite and plain CSS. A small history router in `src/App.jsx`; every route is declared once in
`src/routes.js`. `npm run build` prerenders each route to static HTML (title, meta, OG, JSON-LD, sitemap, robots, 404).

## Commands

```bash
npm run dev      # development server
npm run build    # client build + SSR build + prerender into dist/
npm run preview  # serve dist/ on http://127.0.0.1:4400 (clean URLs + 404)
npm run lint
```

## Editing content

Services, process, questions, email address and products live in `src/data/site.js`.

- **Add a product:** add an entry to `products`. The Products page, menu link and sitemap entry appear at the next
  build. While the list is empty, none of them exist.
- **Add a service:** add an entry to `services`. Its page, links and contact form option are created from it. It also needs a
  picture at `public/img/services/<slug>.webp`.

`dist/` is deployed to Cloudflare with the settings in `wrangler.jsonc`.
