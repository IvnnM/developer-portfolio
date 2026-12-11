# Project Demo Links Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a safe external Live Demo link to project cards and the case-study header, with a disabled Coming Soon state until an approved URL exists.

**Architecture:** One shared `ProjectDemoLink` component renders either a primary external link or a disabled button. `Project` gains an optional `demoUrl`. The gallery card and case-study header reuse the control, with the card changing its case-study CTA from primary to secondary when a demo is available.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript strict, Tailwind CSS v4, Vitest 5, React Testing Library, jest-dom, user-event.

**Spec:** `docs/superpowers/specs/2026-12-11-project-demo-links-design.md`

## Global Constraints

- Next.js 16.4.6, React 19.3.0, TypeScript strict, Tailwind CSS v4.
- Use existing theme tokens (`bg-brand`, `text-brand-ink`, `border-line`, `border-control-line`, `bg-surface`, `text-muted`, `text-foreground`). No fixed palette classes.
- External demo links: `target="_blank"` and `rel="noreferrer noopener"`.
- Accessible names include the project title; never render the same link name for different projects.
- Missing `demoUrl` means disabled `Live Demo` + `Coming Soon`; never hide the control and never invent a URL.
- Existing internal links keep their current destinations.
- Tests use Vitest + React Testing Library with jsdom.
- Quality gates: `npm test`, `npm run test:coverage`, `npm run lint`, `npm run typecheck`, `npm run build`.

## Review Focus

- Missing `demoUrl`: both locations show a disabled Coming Soon control, not nothing and not a fake link.
- Approved `demoUrl`: both locations show a working external link that opens safely in a new tab.
- Multiple projects: each demo control has a unique accessible name containing its project title.
- Disabled state: not keyboard-focusable, not clickable, and clearly reads as unavailable.
- Existing content safety: add no GitHub, testimonial, metric, or other external destination.

---

### Task 1: Shared `ProjectDemoLink` control

**Files:**
- Create: `src/components/projects/ProjectDemoLink.tsx`
- Test: `src/components/projects/ProjectDemoLink.test.tsx`

**Interfaces:**
- Consumes: `Icon` from `@/components/ui/Icon`; `ExternalLink` from `lucide-react`.
- Produces: `default function ProjectDemoLink({ title, href }: { title: string; href?: string })`.
  - `href` present: `<a>` with visible `Live Demo`, accessible name `Live demo for ${title}`.
  - `href` absent: disabled `<button>` with visible `Live Demo` and `Coming Soon`, accessible name `Live demo for ${title} coming soon`.

- [ ] **Step 1: Write the failing test**

```tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ProjectDemoLink from "./ProjectDemoLink";

const TITLE = "Inventory & Project Tracking System";
const DEMO_URL = "https://demo.example.com";

describe("ProjectDemoLink", () => {
  it("renders a safe external link when a demo URL exists", () => {
    render(<ProjectDemoLink title={TITLE} href={DEMO_URL} />);

    const link = screen.getByRole("link", {
      name: `Live demo for ${TITLE}`,
    });

    expect(link).toHaveAttribute("href", DEMO_URL);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noreferrer noopener");
    expect(link).toHaveTextContent("Live Demo");
    expect(
      screen.queryByRole("button", { name: /coming soon/i }),
    ).not.toBeInTheDocument();
  });

  it("renders a disabled Coming Soon control when no URL exists", () => {
    render(<ProjectDemoLink title={TITLE} />);

    const button = screen.getByRole("button", {
      name: `Live demo for ${TITLE} coming soon`,
    });

    expect(button).toBeDisabled();
    expect(button).toHaveTextContent("Live Demo");
    expect(button).toHaveTextContent("Coming Soon");
    expect(screen.queryByRole("link", { name: /live demo/i })).not.toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/components/projects/ProjectDemoLink.test.tsx`

Expected: FAIL because `./ProjectDemoLink` does not exist.

- [ ] **Step 3: Implement `ProjectDemoLink`**

Create `src/components/projects/ProjectDemoLink.tsx` exporting the signature above.

Use the existing primary CTA classes from `ProjectCard`:

```text
inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-brand px-6 py-3 text-center text-sm font-medium text-brand-ink transition-colors hover:bg-brand/90 sm:w-auto
```

External branch: `<a href={href} target="_blank" rel="noreferrer noopener" aria-label={...}>` with `Live Demo`, then `<Icon icon={ExternalLink} size={16} className="text-brand-ink" />`.

Disabled branch: `<button type="button" disabled aria-label={...}>` with the same layout classes plus `cursor-not-allowed border border-line bg-surface text-muted`. Visible content: `Live Demo` then a badge `<span>` with `Coming Soon` (`rounded-full border border-line px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.15em]`).

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run src/components/projects/ProjectDemoLink.test.tsx`

Expected: PASS, 2 tests.

- [ ] **Step 5: Commit**

```bash
git add src/components/projects/ProjectDemoLink.tsx src/components/projects/ProjectDemoLink.test.tsx
git commit -m "feat: add project demo link control"
```

---

### Task 2: Gallery integration and optional `demoUrl`

**Files:**
- Modify: `src/data/portfolio.ts` — add `demoUrl?: string` to `Project`.
- Modify: `src/components/projects/ProjectCard.tsx` — action row and CTA hierarchy.
- Modify: `src/components/projects/ProjectCard.test.tsx` — enabled and disabled states.
- Modify: `src/app/projects/page.test.tsx` — gallery disabled state.
- Modify: `src/data/portfolio.test.ts` — HTTPS guard for any future demo URL.

**Interfaces:**
- Consumes: `ProjectDemoLink({ title, href }: { title: string; href?: string })` from Task 1.
- Produces: `Project` now includes `demoUrl?: string`; gallery card renders demo then case study.

- [ ] **Step 1: Write the failing tests**

In `src/components/projects/ProjectCard.test.tsx`, add:

```tsx
it("shows a disabled demo control when the project has no demo URL", () => {
  render(<ProjectCard project={inventoryProject} />);

  expect(
    screen.getByRole("button", {
      name: `Live demo for ${inventoryProject.title} coming soon`,
    }),
  ).toBeDisabled();
});

it("shows the demo link and keeps the case study link when a URL exists", () => {
  const projectWithDemo = {
    ...inventoryProject,
    demoUrl: "https://demo.example.com",
  };

  render(<ProjectCard project={projectWithDemo} />);

  const demo = screen.getByRole("link", {
    name: `Live demo for ${projectWithDemo.title}`,
  });
  const caseStudy = screen.getByRole("link", {
    name: `Read the case study for ${projectWithDemo.title}`,
  });

  expect(demo).toHaveAttribute("href", projectWithDemo.demoUrl);
  expect(demo).toHaveAttribute("target", "_blank");
  expect(demo).toHaveAttribute("rel", "noreferrer noopener");
  expect(caseStudy).toHaveAttribute(
    "href",
    `/projects/${projectWithDemo.slug}`,
  );
});
```

In `src/app/projects/page.test.tsx`, replace the test named
`does not invent additional projects, demos, or external destinations` with:

```tsx
it("shows Coming Soon while no approved demo URL exists and keeps links internal", () => {
  render(<ProjectsPage />);

  expect(screen.getAllByRole("article")).toHaveLength(1);
  expect(
    screen.getByRole("button", {
      name: `Live demo for ${FEATURED_PROJECT.title} coming soon`,
    }),
  ).toBeDisabled();
  expect(
    screen.queryByRole("link", { name: /live demo/i }),
  ).not.toBeInTheDocument();
  expect(screen.queryByRole("link", { name: /github/i })).not.toBeInTheDocument();

  for (const link of screen.getAllByRole("link")) {
    expect(link).toHaveAttribute("href", FEATURED_PROJECT.href);
  }
});
```

In `src/data/portfolio.test.ts`, add:

```ts
it("only allows HTTPS demo URLs when present", () => {
  for (const project of projects) {
    if (project.demoUrl) {
      expect(project.demoUrl).toMatch(/^https:\/\//);
    }
  }
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npx vitest run src/components/projects/ProjectCard.test.tsx src/app/projects/page.test.tsx src/data/portfolio.test.ts`

Expected: FAIL because the demo control is missing and `demoUrl` is not in the type.

- [ ] **Step 3: Implement gallery integration**

1. Add to `Project` in `src/data/portfolio.ts`:

```ts
demoUrl?: string;
```

2. In `src/components/projects/ProjectCard.tsx`, import `ProjectDemoLink`.

3. Replace the existing standalone case-study `<Link>` with an action row:

```tsx
<div className="mt-8 flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap">
  <ProjectDemoLink title={project.title} href={project.demoUrl} />
  <Link href={`/projects/${project.slug}`} className={...}>
    Read the case study{" "}
    <span className="sr-only">for {project.title}</span>
    <Icon icon={ArrowRight} size={16} className="text-brand-ink" />
  </Link>
</div>
```

4. CTA hierarchy:
   - `project.demoUrl` present: case-study link uses the secondary outline classes (`border border-control-line`, `text-foreground`, `hover:bg-surface`; no `bg-brand` / `text-brand-ink`).
   - `project.demoUrl` absent: case-study link keeps the current primary brand classes.
   - In both cases the case-study icon color must match its text color.

- [ ] **Step 4: Run tests to verify they pass**

Run: `npx vitest run src/components/projects/ProjectCard.test.tsx src/app/projects/page.test.tsx src/data/portfolio.test.ts`

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/data/portfolio.ts src/components/projects/ProjectCard.tsx src/components/projects/ProjectCard.test.tsx src/app/projects/page.test.tsx src/data/portfolio.test.ts
git commit -m "feat: show demo control on project cards"
```

---

### Task 3: Case-study integration, docs, and full verification

**Files:**
- Modify: `src/app/projects/inventory-project-tracking/page.tsx`
- Modify: `src/app/projects/inventory-project-tracking/page.test.tsx`
- Modify: `specs.md`
- Modify: `README.md`

**Interfaces:**
- Consumes: `ProjectDemoLink` and `Project.demoUrl` from Tasks 1 and 2.
- Produces: demo control after the technology list in the case-study header.

- [ ] **Step 1: Write the failing case-study test**

Add:

```tsx
it("shows the demo state approved for the project data", () => {
  render(<InventoryProjectTrackingPage />);

  if (inventoryProject.demoUrl) {
    const link = screen.getByRole("link", {
      name: `Live demo for ${PROJECT.title}`,
    });

    expect(link).toHaveAttribute("href", inventoryProject.demoUrl);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noreferrer noopener");
  } else {
    expect(
      screen.getByRole("button", {
        name: `Live demo for ${PROJECT.title} coming soon`,
      }),
    ).toBeDisabled();
  }
});
```

Add this import:

```tsx
import { inventoryProject } from "@/data/portfolio";
```

Update `does not invent screenshots, external destinations, or performance metrics`:

- Keep the image and metric assertions.
- Replace the rejection of `live demo` with `expect(article).not.toHaveTextContent(/github|testimonial/i);`.
- Replace the internal-link loop with:

```tsx
for (const link of within(article).getAllByRole("link")) {
  const href = link.getAttribute("href");

  if (href === inventoryProject.demoUrl) {
    continue;
  }

  expect(href).toMatch(/^\/(?!\/)/);
}
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/app/projects/inventory-project-tracking/page.test.tsx`

Expected: FAIL because the header has no demo control and the old test rejects `live demo` text.

- [ ] **Step 3: Implement the case-study header control**

In `src/app/projects/inventory-project-tracking/page.tsx`:

1. Import `ProjectDemoLink`.
2. After the technologies `<ul>`, add:

```tsx
<div className="mt-8">
  <ProjectDemoLink
    title={inventoryProject.title}
    href={inventoryProject.demoUrl}
  />
</div>
```

3. Do not add a case-study link here.

- [ ] **Step 4: Update documentation**

In `specs.md`:

- Add `demoUrl?: string` to the `Project` description.
- Add demo placement and enabled/disabled behavior under route requirements or a new “Project links” subsection.
- Add `ProjectDemoLink` to the test matrix and acceptance criteria.
- State that missing URLs show disabled Coming Soon and never a placeholder destination.

In `README.md`, add one line under maintaining content: set `demoUrl` on a
project only when an approved public demo exists; omit it to show Coming Soon.

- [ ] **Step 5: Run targeted and full verification**

Run:

```bash
npx vitest run src/app/projects/inventory-project-tracking/page.test.tsx
npm test
npm run test:coverage
npm run lint
npm run typecheck
npm run build
```

Expected:

- Targeted case-study suite passes.
- Full suite passes (previous count plus new tests).
- Coverage stays above 90% statements / 85% branches / 90% functions / 90% lines.
- Lint, typecheck, and static build complete without errors.

- [ ] **Step 6: Commit**

```bash
git add src/app/projects/inventory-project-tracking/page.tsx src/app/projects/inventory-project-tracking/page.test.tsx specs.md README.md
git commit -m "feat: show demo control on case study"
```
