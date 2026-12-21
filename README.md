# Personal Developer Portfolio

A statically exported personal developer portfolio showcasing projects, skills, experience, and a detailed case study. Content is data-driven and maintained in a single TypeScript module.

## Project purpose

Present a professional, accessible, and responsive portfolio for a Full-Stack Developer, including an About/Education section, five skills categories, an experience timeline, a projects gallery, and a detailed inventory/project-tracking case study. Contact and Résumé routes are now implemented with public contact methods and a downloadable public résumé PDF.

## Technology stack

- **Framework:** Next.js 16.4.6 (App Router)
- **UI:** React 19.3.0, TypeScript
- **Styling:** Tailwind CSS v4 (via `@tailwindcss/turbopack`)
- **Testing:** Vitest 5, React Testing Library, jsdom
- **Linting:** ESLint 9 with `eslint-config-next`
- **Build:** Static export (`output: "export"` in `next.config.ts`)

## Current implemented routes

| Route | Description |
|---|---|
| `/` | Home / hero |
| `/about` | About, education, and five skills categories |
| `/experience` | Experience timeline (newest first) |
| `/projects` | Projects gallery |
| `/projects/inventory-project-tracking` | Detailed case study |
| `/projects/capstone-e-commerce-demo` | Capstone e-commerce demo case study |
| `/contact` | Contact (email, GitHub, LinkedIn, copy-to-clipboard) |
| `/resume` | Résumé (web résumé with public PDF download) |

## Local setup and development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The dev server supports hot reload.

## Maintaining portfolio content

All portfolio content lives in `src/data/portfolio.ts`. Types and data are co-located there:

- `aboutParagraphs`, `education`, `skillCategories`
- `experience`
- `projects`, `inventoryProject`, `capstoneProject`
- `inventoryProjectTrackingCaseStudy`, `capstoneCaseStudy`

Edit the typed arrays/objects in that file to update content. Keep changes consistent with the existing types and tests. Approved portfolio content must not be silently altered.

Set a project's optional `demoUrl` only when an approved public demo exists. Omit it to show the disabled `Coming Soon` control; never add a placeholder URL.

Approved project screenshots live in project folders under `public/images/projects/<project-slug>/`. Reference them from the case study's `previews` array with root-relative `image.src` paths plus descriptive `alt`, `width`, and `height` values. Previews without an image keep the illustrative placeholder and its explicit label.

## Testing and build commands

```bash
npm run lint          # ESLint
npm run typecheck     # TypeScript strict check
npm test              # Unit/component tests
npm run test:coverage # Coverage report and thresholds
npm run build         # Production build + static export to out/
npm run preview       # wrangler dev serving out/ locally
npm run deploy        # build then deploy to Cloudflare Workers (requires Cloudflare auth)
```

For watch mode: `npm run test:watch`.

## Deployment

`next.config.ts` sets `output: "export"`. `npm run build` emits a fully static site to `out/`.

The site is deployed to Cloudflare Workers as static assets via `wrangler.jsonc`, which serves `./out` with clean URLs (auto trailing-slash handling) and a 404 page for missing routes; no host-level rewrite config is needed. The résumé PDF (`public/Ivan_Medrano_CV_Public.pdf`) and project screenshots are served from the same origin as static assets — no R2 bucket is used.

```bash
npm run preview   # wrangler dev serving out/ locally
npm run deploy    # npm run build && wrangler deploy (requires Cloudflare auth; run `wrangler login` first)
```

## Documentation

- `specs.md` — product and technical specification, testing matrix, quality gates, and acceptance criteria

## Current status

All routes are implemented. Release readiness requires the quality gates in
`specs.md` to pass on the release commit: lint, typecheck, tests, coverage, build,
and the manual accessibility and Lighthouse checks.

No private contact information is published in this repository.
