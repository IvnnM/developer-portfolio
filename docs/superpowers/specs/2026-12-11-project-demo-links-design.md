# Project demo links — design

Date: 2026-12-11

## Intent

Let visitors reach a running demo of a project directly from the gallery and the
case study. When a demo does not exist, show an explicit disabled "Coming Soon"
control instead of hiding the option or inventing a destination.

## Approaches considered

- **A. Project card + case-study header — chosen.** The demo appears where a
  visitor decides what to open, and again when they land directly on a case
  study. One shared component keeps both consistent.
- **B. Project card only.** Fewer duplicate controls, but visitors arriving from
  a shared case-study link never see the demo.
- **C. Case-study only.** More context before the click, but hides demo
  availability from the gallery.

## Design

### Data

Add one optional field to `Project` in `src/data/portfolio.ts`:

```ts
demoUrl?: string;
```

No URL is added yet. The inventory project therefore renders the disabled state
until an approved public demo URL exists.

### Shared control

New `src/components/projects/ProjectDemoLink.tsx` with props:

```ts
{ title: string; href?: string }
```

- `href` present: primary brand link, label `Live Demo`, external-link icon,
  `target="_blank"`, `rel="noreferrer noopener"`.
  Accessible name: `Live demo for <project title>`.
- `href` absent: disabled button, visible text `Live Demo` plus a `Coming Soon`
  badge. Accessible name: `Live demo for <project title> coming soon`.
  Non-interactive and not focusable, matching a disabled control.

### Placement

- **Project card:** action row under the summary containing the demo control and
  the case-study link.
  - Demo available: demo is the primary brand action; case study becomes the
    secondary outline action.
  - Demo unavailable: demo is disabled; case study remains the primary action.
- **Case-study header:** demo control after the technology list. No case-study
  link because the visitor is already on it.

### Content and safety

- External links open a new tab with `noopener noreferrer`.
- The control never renders a placeholder URL.
- Existing internal-only navigation rules stay in place for all other links.
- Tests that previously rejected "live demo" text are updated to allow only
  this approved control.

## Files

- `src/data/portfolio.ts` — optional `demoUrl`.
- `src/components/projects/ProjectDemoLink.tsx` — new shared control.
- `src/components/projects/ProjectCard.tsx` — action row and CTA hierarchy.
- `src/app/projects/inventory-project-tracking/page.tsx` — header control.
- `src/components/projects/ProjectDemoLink.test.tsx` — enabled and disabled.
- `src/components/projects/ProjectCard.test.tsx` — both CTA states.
- `src/app/projects/page.test.tsx` — disabled state in gallery.
- `src/app/projects/inventory-project-tracking/page.test.tsx` — case-study
  control and external-link guard.
- `src/data/portfolio.test.ts` — `demoUrl`, when present, is HTTPS.
- `specs.md` — content model, placement, testing matrix, acceptance.

## Acceptance criteria

1. With a `demoUrl`, the card and case-study header render a primary external
   link that opens safely in a new tab.
2. Without a `demoUrl`, both locations render a disabled `Live Demo` control
   with `Coming Soon`.
3. Existing case-study and internal links keep their current behavior.
4. Tests, coverage, lint, typecheck, and static build pass.
