# Capstone Full Case Study Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the minimal capstone case study with the full six-section treatment (Preview, Role, Problem, Solution, Features, Outcomes) using approved copy, plus three live-demo screenshots.

**Architecture:** Data stays in `src/data/portfolio.ts` (typed `CaseStudy`, shared with the inventory case study); the capstone page mirrors the inventory page's structure section for section; screenshots are captured from the live Vercel demo and shipped from `public/images/projects/`.

**Tech Stack:** Next.js 16 App Router (static export), React 19, TypeScript strict, Vitest + React Testing Library, Playwright MCP for screenshot capture.

**Spec:** `docs/superpowers/specs/2026-12-20-capstone-case-study-design.md` — all copy strings come verbatim from its "Draft copy" section; this plan does not repeat them.

## Global Constraints

- Approved copy only; no invented metrics or claims. No percentages, no GitHub links, no testimonials in case-study text (source tests assert this).
- `capstoneProject.demoUrl` stays `https://capstone-e-commerce-demo.vercel.app` (no trailing slash).
- Exactly one H1 per page; section order i. Preview → ii. Role → iii. Problem → iv. Solution → v. Features → vi. Outcomes.
- External demo link: `target="_blank"` + `rel="noreferrer noopener"`; all other links internal.
- Page is server-rendered: no `"use client"`, no `useState`/`useEffect`.
- Structural colors via theme tokens only (theme-consistency source test must stay green).
- Preview images: root-relative `/images/projects/<name>.(png|webp|jpe?g)`, non-empty alt, positive width/height, file exists in `public/`.
- Coverage gates: 90% statements / 85% branches / 90% functions / 90% lines.

## Review Focus

- Oversized screenshot PNGs bloating the static export — expect each captured image under ~1.5 MB (checked manually in Task 2, not by tests).
- Screenshot content showing anything private — demo uses seeded fake data only; expect no real names, emails, or phone numbers visible (manual check in Task 2).
- `ProjectPreviewImage` width/height not matching the actual file — layout shift; verify dimensions against the file during Task 2 wiring.
- Copy drift between data and page tests after future edits — exact-string test assertions in Task 1 pin both sides.
- Stale imports of the renamed type — `npx tsc --noEmit` in every task's verification catches them.

---

### Task 1: Full case-study data and page

**Files:**
- Modify: `src/data/portfolio.ts` (rename type `InventoryCaseStudy` → `CaseStudy`; replace `capstoneCaseStudy` with the full structure: role, problem, solution, features, outcomes, 3 previews without images)
- Modify: `src/app/projects/capstone-e-commerce-demo/page.tsx` (mirror `src/app/projects/inventory-project-tracking/page.tsx` sections i.–vi., folio "02")
- Modify: `src/data/portfolio.test.ts`
- Rewrite: `src/app/projects/capstone-e-commerce-demo/page.test.tsx`

**Interfaces:**
- Consumes: `capstoneProject` (existing), `ProjectVisualPlaceholder`, `ProjectDemoLink`, `ScrollReveal` (existing components).
- Produces: `type CaseStudy` (was `InventoryCaseStudy`), `capstoneCaseStudy: CaseStudy` with fields `role{intro,contributions}`, `problem{intro,challenges,closing}`, `solution{intro,qrIntro,qrFeatures,closing}`, `features`, `outcomes{intro,improvements,closing}`, `previews` (ids: `storefront`, `dashboard`, `route`, no `image` yet).

- [ ] **Step 1: Rewrite the data test** — replace the `provides the approved case study content for the capstone project` test with a `provides the complete case study for the capstone project` test asserting: role intro/contributions non-empty, challenges ≥ 1, qrFeatures ≥ 1, features ≥ 1, improvements ≥ 1, exactly 3 previews with unique ids `["storefront", "dashboard", "route"]`, and every `preview.image` still `undefined` (screenshots come in Task 2).

- [ ] **Step 2: Run** `npx vitest run src/data/portfolio.test.ts` — expected FAIL (missing `role`/`problem`/`outcomes` on `capstoneCaseStudy`).

- [ ] **Step 3: Implement** — rename the type (`inventoryProjectTrackingCaseStudy` keeps compiling; grep confirms no other file imports the type name), replace `capstoneCaseStudy` with the spec's Draft copy: Role (2 intro paragraphs, 6 contributions), Problem (2 intro, 4 challenges, closing), Solution (2 intro, key intro, 2 key features in the `qrFeatures` slot, closing), 6 Highlighted Features, Outcomes (intro, 5 improvements, closing), 3 previews (ids above, no images).

- [ ] **Step 4: Run** `npx vitest run src/data/portfolio.test.ts` — expected PASS.

- [ ] **Step 5: Rewrite the page test** — model on `src/app/projects/inventory-project-tracking/page.test.tsx`, asserting: H1 title; section headings in order `["Project Preview", "My Role & Contributions", "The Problem", "The Solution", "Highlighted Features", "Project Outcomes"]`; heading tag sequence `["H1", "H2", "H2", "H2", "H2", "H2", "H2", "H3"×6]`; exact role intro/contributions, challenges, solution, features, outcomes strings from the spec; approved demo link (`target="_blank"`, `rel="noreferrer noopener"`); breadcrumb + "Back to projects" → `/projects`; 3 "Preview placeholder" labels and zero `<img>`; no `/github|testimonial/i` text, no `/\b\d+(?:\.\d+)?%/`; no invented claims; server-rendered source guards; `max-w-content`/`px-6`/`break-words` shell.

- [ ] **Step 6: Run** `npx vitest run src/app/projects/capstone-e-commerce-demo/page.test.tsx` — expected FAIL (page still renders the minimal Overview/Features sections).

- [ ] **Step 7: Implement the page** — copy the inventory page's structure (breadcrumb, header with folio "02" + demo control, sections i.–vi. with `SectionHeading`, features grid, back-link footer), rendering `capstoneCaseStudy` fields; the `solution.qrIntro`/`qrFeatures` block renders like the inventory solution's, labeled by the spec's key-intro copy.

- [ ] **Step 8: Run** the two suites — expected PASS.

- [ ] **Step 9: Commit**

```bash
git add src/data/portfolio.ts src/data/portfolio.test.ts src/app/projects/capstone-e-commerce-demo/
git commit -m "feat(projects): add full capstone case study"
```

### Task 2: Screenshots from the live demo

**Files:**
- Create: `public/images/projects/capstone-e-commerce-demo/storefront.png`, `capstone-dashboard.png`, `capstone-route.png`
- Modify: `src/data/portfolio.ts` (add `image` metadata to the 3 previews)
- Modify: `src/data/portfolio.test.ts`, `src/app/projects/capstone-e-commerce-demo/page.test.tsx` (flip placeholder assertions to screenshot assertions)

**Interfaces:**
- Consumes: `capstoneCaseStudy.previews` from Task 1.
- Produces: `ProjectPreviewImage` values `{ src, alt, width, height }` per preview.

- [ ] **Step 1: Capture** via the Playwright MCP against `https://capstone-e-commerce-demo.vercel.app` at 1920px viewport width: sign in as `customer@demo.example` / `demo` (role Customer) → `/shop` full page → `capstone-storefront.png`; sign in as `personnel@demo.example` / `demo` → `/dashboard` → `capstone-dashboard.png`; → `/dashboard/route`, optimize the seeded to-ship orders → `capstone-route.png` (route drawn).

- [ ] **Step 2: Show the three captures to Ivan** — no image ships without approval. If capture tooling fails, ship with placeholders and note the follow-up instead of blocking.

- [ ] **Step 3: Wire approved images** — save to `public/images/projects/`, check each file < ~1.5 MB and note its pixel dimensions; add `image: { src: "/images/projects/capstone-<name>.png", alt: "<descriptive, from spec intent>", width: <actual>, height: <actual> }` to each preview.

- [ ] **Step 4: Flip the tests** — data test: each preview image passes the inventory suite's checks (local path pattern, non-empty alt, positive dimensions, `existsSync` in `public/`); page test: exactly 3 `<img>` with approved srcs, zero "Preview placeholder" text, alt non-empty.

- [ ] **Step 5: Run** both suites — expected PASS.

- [ ] **Step 6: Commit**

```bash
git add public/images/projects/ src/data/portfolio.ts src/data/portfolio.test.ts src/app/projects/capstone-e-commerce-demo/page.test.tsx
git commit -m "feat(projects): add capstone demo screenshots"
```

### Task 3: Docs

**Files:**
- Modify: `specs.md`, `PRODUCT.md`

- [ ] **Step 1: Update `specs.md`** — route-table row for `/projects/capstone-e-commerce-demo` becomes "Full case study: preview, role, problem, solution, features, outcomes, breadcrumb, demo control"; content-model section notes both projects share the `CaseStudy` shape; test-matrix row matches the rewritten suite.

- [ ] **Step 2: Update `PRODUCT.md`** — evidence list replaces "honest placeholder visuals pending approved screenshots" with the three demo screenshots line.

- [ ] **Step 3: Commit**

```bash
git add specs.md PRODUCT.md
git commit -m "docs: update specs for capstone case study"
```

### Task 4: Quality gates and dev server

- [ ] **Step 1: Run all gates** — `npm run lint`, `npm run typecheck`, `npm test`, `npm run test:coverage`, `npm run build`; all must pass (coverage ≥ 90/85/90/90; build exports `/projects/capstone-e-commerce-demo`).

- [ ] **Step 2: Restart the dev server** in the background and spot-check `/projects` and `/projects/capstone-e-commerce-demo` over HTTP (200 + section strings present).
