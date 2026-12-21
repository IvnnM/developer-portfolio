# Personal Developer Portfolio — Specification

## 1. Purpose

A production-ready, statically exported personal portfolio for Ivan Medrano, a
Full-Stack Developer. The site presents professional background, skills,
experience, a selected project case study, contact methods, and a downloadable
public résumé.

The implementation is content-driven: approved portfolio copy lives in one typed
TypeScript module, and pages render it. Content changes must not require
duplicating copy in tests or components.

## 2. Goals

- Present an accurate, professional, and responsive portfolio.
- Keep all public content in `src/data/portfolio.ts`.
- Render all primary content on the server for SEO and no-JavaScript access.
- Meet WCAG 2.1 AA expectations for structure, contrast, focus, and motion.
- Support light and dark themes, with an explicit visitor choice persisted.
- Ship as a static site with no runtime server dependency.
- Provide a reliable, fast automated test suite for pages, components, data, and
  theme behavior.

## 3. Non-goals

- No CMS, database, authentication, or server-side form handling.
- No contact form submission backend. Contact uses email, GitHub, and LinkedIn.
- No invented project screenshots, metrics, testimonials, or external demos.
- No private contact details such as a phone number.
- No analytics or tracking in the current implementation.

## 4. Technology stack

| Area | Choice |
|---|---|
| Framework | Next.js 16 App Router |
| UI | React 19, TypeScript (strict) |
| Styling | Tailwind CSS v4 via `@tailwindcss/turbopack` |
| Icons | `lucide-react` through the shared `Icon` component |
| Testing | Vitest 5, jsdom, React Testing Library, jest-dom, user-event |
| Coverage | `@vitest/coverage-v8` |
| Linting | ESLint 9 with `eslint-config-next` |
| Build | Static export (`output: "export"`) to `out/` |

## 5. Routes and requirements

| Route | Rendering | Required content |
|---|---|---|
| `/` | Server | Exactly one H1, role label, value proposition, links to `/projects` and `/contact` |
| `/about` | Server | Introduction, education, five skill categories, accessible heading order |
| `/experience` | Server | Newest-first experience timeline with roles, companies, periods, achievements |
| `/projects` | Server | Data-driven project cards; one featured project; live demo control; internal case-study link |
| `/projects/inventory-project-tracking` | Server | Full case study: preview, role, problem, solution, features, outcomes, breadcrumb, demo control |
| `/projects/capstone-e-commerce-demo` | Server | Full capstone case study: preview, role, problem, solution, features, outcomes, breadcrumb, demo control |
| `/contact` | Client | Public email, GitHub, LinkedIn, copy-to-clipboard with status feedback |
| `/resume` | Server | Name/title, summary, experience, skills, education, public PDF download |

Every page must:

- Render exactly one visible primary `<h1>`.
- Use semantic landmarks (`header`, `nav`, `main`, `footer`, `section`, `article`).
- Use the shared responsive shell (`max-w-content`, horizontal padding, wrapping
  text that tolerates enlarged text spacing).
- Avoid publishing private data or inventing claims.

## 6. Content model

`src/data/portfolio.ts` is the single source of truth. Exported types:

- `Profile`: name and professional title.
- `Education`: degree, major, institution, period.
- `SkillCategory`: stable `id`, title, and non-empty skills list.
- `ExperienceEntry`: role, company, period, achievements.
- `Project`: slug, title, organization, summary, technologies, optional `demoUrl`.
- `CaseStudyItem`: title and description.
- `ProjectPreview`: case-study item with a stable preview id and optional local
  screenshot metadata.
- `CaseStudy`: role, problem, solution, features, outcomes, previews. Shared by the inventory and capstone case studies.

Invariants enforced by tests:

- Project slugs are unique and every registered project has a detail record.
- Skill category ids are unique and all categories and skills are non-empty.
- Experience entries are ordered newest first and contain achievements.
- Case-study preview ids are unique and cover dashboard, inventory scan, and
  delivery confirmation.
- Preview images use local paths under `/images/projects/`, have non-empty
  descriptive alt text, positive intrinsic dimensions, and point to files that
  exist in `public/`.
- The featured project is the inventory and project tracking system.
- A `demoUrl`, when present, is an HTTPS URL. A missing URL is never replaced
  with a placeholder destination.

### Project demo links

The shared `ProjectDemoLink` control appears in the project card action row and
in the case-study header after the technology list.

- With an approved `demoUrl`: a primary `Live Demo` link opens in a new tab with
  `rel="noreferrer noopener"` and an accessible name containing the project
  title. The card's case-study link becomes the secondary outline action.
- Without a `demoUrl`: a disabled `Live Demo` control with a `Coming Soon` badge
  is shown. It is not focusable or clickable, and no case-study action changes.
- No demo URL is invented, and no other external destination is added.

### Project previews

- Approved screenshots live in `public/images/projects/` and are referenced with
  root-relative paths under project folders such as `/images/projects/inventory-project-tracking/inventory-scan.png`.
- A `ProjectPreview` may include an `image` object with `src`, descriptive
  `alt`, and intrinsic `width` and `height`.
- Previews with an image render the screenshot with a `Project screenshot` label.
  Previews without an image keep the illustrative mock and an explicit
  `Preview placeholder` label.

## 7. Architecture

```text
src/
  app/                     App Router pages, layout, global styles
    layout.tsx             Fonts, metadata, skip link, theme provider, shell
    page.tsx               Home
    about/ experience/     Content pages
    projects/              Gallery and case study
    contact/               Client-side clipboard interaction
    resume/                Web résumé and PDF download
  components/
    layout/                Header, footer, skip link
    projects/              Project card, demo link, screenshots, and visual placeholders
    theme/                 Theme provider and toggle
    ui/                    Icon and scroll-reveal primitives
  data/portfolio.ts        Approved portfolio content and types
  lib/theme.ts             Theme resolution, persistence, init script
  test/                    Setup, matchMedia helper, source guards
```

### Server/client boundary

Pages are server components unless interaction requires a client component.
`SiteHeader`, `ThemeProvider`, `ThemeToggle`, `ScrollReveal`, and `ContactPage`
are client components. Primary page copy stays server-rendered.

### Theme system

- A tiny inline script runs before hydration and applies the saved theme or the
  system preference, preventing a wrong-theme flash.
- The visitor choice is stored under the `theme-preference` key.
- Precedence: saved choice, then system preference, then light.
- `useSyncExternalStore` keeps theme state hydration-safe and listens for system
  changes while no explicit choice exists.
- Storage and `matchMedia` failures degrade gracefully to an in-memory theme.
- Structural colors must use theme tokens, not fixed Tailwind palette classes or
  `dark:` media variants. This is guarded by source tests.

### Motion

Hero and section reveals use opacity and transform only. They are gated by
`motion-safe`, and reduced-motion preferences disable animation globally.
`ScrollReveal` falls back to visible content when `IntersectionObserver` is
unavailable.

## 8. Accessibility requirements

- One H1 per page; headings descend without skipped levels.
- Skip link targets `#main-content`; main is focusable.
- Navigation has distinct accessible names; the mobile menu exposes
  `aria-expanded`, `aria-controls`, Escape handling, and focus restoration.
- The mobile navigation remains mounted so `aria-controls` always resolves.
- A no-JavaScript navigation fallback is rendered in `<noscript>`.
- Interactive targets are at least 44px high where practical.
- Control borders meet at least 3:1 contrast against page and surface colors.
- Decorative icons are `aria-hidden`; labeled icons expose an accessible name.
- Status messages use `role="status"` and `aria-live="polite"`.
- External links use `rel="noreferrer noopener"`.
- Approved screenshots have descriptive alt text and match the public demo;
  temporary visuals are explicitly labeled as placeholders, not screenshots.

## 9. Testing specification

### Environment

- Runner: Vitest with the jsdom environment.
- Rendering: React Testing Library.
- Matchers: `@testing-library/jest-dom/vitest`.
- Interaction: `@testing-library/user-event`.
- Config: `vitest.config.mts`, native tsconfig path resolution for `@/*`.
- Setup: `src/test/setup.ts`.
  - Installs a no-op `IntersectionObserver` stub because jsdom lacks it.
  - Individual tests may override the stub to drive reveal behavior.
- `src/test/match-media.ts` provides a controllable `matchMedia` stub and resets
  document theme state after each test.

### Test matrix

| Suite | What it protects |
|---|---|
| `src/app/page.test.tsx` | Hero copy, primary/secondary CTA, landmark naming, server rendering, motion and wrapping guards |
| `src/app/about/page.test.tsx` | Introduction, education, five skill categories, no ratings, heading structure |
| `src/app/experience/page.test.tsx` | Timeline order, role/company/period/achievement rendering |
| `src/app/projects/page.test.tsx` | One real project, technologies, demo state, internal case-study link, accessible structure |
| `src/app/projects/inventory-project-tracking/page.test.tsx` | Every approved case-study section, approved screenshots, remaining placeholder, demo state, internal links, no invented claims |
| `src/app/projects/capstone-e-commerce-demo/page.test.tsx` | Every approved case-study section, live-demo screenshots, demo control, internal links, no invented claims |
| `src/app/contact/page.test.tsx` | Public contact destinations, safe external links, clipboard success/error/unavailable states |
| `src/app/resume/page.test.tsx` | Summary, experience, skills, education, PDF download, PDF file integrity, no phone number |
| `src/components/layout/*.test.tsx` | Header navigation, mobile menu behavior, skip link, footer social links |
| `src/components/theme/ThemeProvider.test.tsx` | Saved/system theme resolution, persistence, storage failures, control labels, menu coexistence |
| `src/components/ui/Icon.test.tsx` | Default size, custom size/class, decorative vs labeled icons |
| `src/components/ui/ScrollReveal.test.tsx` | Observe/reveal/exit behavior, cleanup, missing-API fallback |
| `src/components/projects/ProjectCard.test.tsx` | Accessible article name, content, demo CTA hierarchy, descriptive internal link |
| `src/components/projects/ProjectDemoLink.test.tsx` | Safe external link and disabled Coming Soon states |
| `src/components/projects/ProjectVisualPlaceholder.test.tsx` | Approved screenshot rendering and honest placeholder labeling |
| `src/data/portfolio.test.ts` | Content-model invariants and unique identifiers |
| `src/lib/theme.test.ts` | Theme resolution, storage guards, document application, init script |
| `src/test/theme-consistency.test.ts` | No hardcoded structural colors; control-border contrast tokens |

### Commands

| Command | Purpose |
|---|---|
| `npm test` | Run the full suite once |
| `npm test -- --reporter=verbose` | Run with per-test output |
| `npm run test:watch` | Watch mode during development |
| `npm run test:coverage` | Run with V8 coverage and thresholds |
| `npm run typecheck` | TypeScript strict check without emitting |
| `npm run lint` | ESLint |
| `npm run build` | Production build and static export |

### Coverage gates

Coverage includes `src/**/*.{ts,tsx}` and excludes tests, test utilities, and
type declarations. Reports are written to `coverage/` (HTML, LCOV, text).

Enforced minimums:

- Statements: 90%
- Branches: 85%
- Functions: 90%
- Lines: 90%

## 10. Quality gates

A change is release-ready only when all of these pass on the same commit:

1. `npm run lint`
2. `npm run typecheck`
3. `npm test`
4. `npm run test:coverage`
5. `npm run build`

Manual checks before deployment:

- Keyboard-only navigation through header, mobile menu, skip link, contact
  controls, and project demo controls.
- Screen-reader spot check of each route at desktop and mobile widths.
- Light and dark themes with system preference both ways, plus a persisted
  manual choice.
- Reduced-motion preference.
- Text zoom or enlarged text spacing on hero and cards.
- Lighthouse mobile accessibility and performance review on the production
  static output.
- Verify the résumé link and PDF download on the deployed host.

## 11. Build and deployment

- `next.config.ts` uses `output: "export"`.
- `npm run build` writes the static site to `out/`.
- The site is deployed to Cloudflare Workers as static assets via
  `wrangler.jsonc`, which serves `./out` with clean URLs (auto trailing-slash
  handling) and a 404 page for missing routes; no host-level rewrite config is
  needed.
- Assets in `public/` are copied as-is. The résumé PDF is
  `public/Ivan_Medrano_CV_Public.pdf`; approved project screenshots live in
  `public/images/projects/`. The PDF is served from the same origin (no R2).
- `npm run preview` runs `wrangler dev` locally against `out/`;
  `npm run deploy` builds then deploys to Cloudflare Workers (requires Cloudflare
  auth via `wrangler login`).
- No environment variables are required.

## 12. Acceptance criteria

The project is accepted when:

- All eight routes render the approved content and structure.
- All automated quality gates pass.
- No console errors occur during tests or production build.
- Theme choice, system preference, and fallback behavior work as specified.
- Mobile navigation, skip link, and contact controls are keyboard operable.
- Project demo controls show an approved external link or a disabled Coming Soon
  state, with no invented destination.
- No private information or invented project claims are published.
- The static export serves correctly with the résumé PDF available.

## 13. Known limitations

- Tests run in jsdom; they do not replace visual regression or real-browser E2E
  testing.
- No Playwright suite exists yet. Add one before relying on layout or animation
  behavior in production.
- Clean URLs and 404 handling are managed by `wrangler.jsonc` on Cloudflare Workers.
- The PDF is checked for format and page markers, not visual layout.
- Clipboard behavior depends on browser permissions; the UI handles denial but
  cannot bypass it.
