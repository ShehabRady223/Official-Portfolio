# Developer Portfolio

Next.js 16 · TypeScript · Tailwind CSS · Framer Motion (requires Node 20.9+)

## Run
```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Customize
- All content lives in `data/portfolio.json` (name, email, GitHub, LinkedIn, skills, projects, SEO).
- Brand colors for tool icons are the `color` / `colorLight` fields on each skill.
- Projects: each has a `type` (Full-stack, Backend, Automation, Frontend) that becomes a filter chip. Screenshots go in `public/projects/` named after the project (e.g. `taskflow.png`). Projects without an image (e.g. backend-only) show an animated illustration: set `preview` to one of kanban, api, schema, chart, flow (defaults by type). Rebuild after adding images.
- Optional photo: put an image in `public/` and set `personal.photo` (e.g. "/me.jpg").
- Replace `public/cv.pdf` with your real CV.
- Set `site.url` to your real domain (sitemap, canonical, Open Graph).
- Default theme is dark; change it in `components/Providers.tsx`.
