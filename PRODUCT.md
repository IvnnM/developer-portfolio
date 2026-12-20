# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences, weighted equally: recruiters and hiring managers evaluating Ivan
for a full-time role, and potential clients or collaborators evaluating him for
contract or project work. Both arrive with limited time, often from a link in a
message or application, and need to judge capability and credibility quickly on
desktop or mobile.

## Product Purpose

A personal portfolio for Ivan Medrano, Full-Stack Developer. It presents his
background, skills, professional experience, a selected case study, contact
methods, and a downloadable résumé. Success means a qualified visitor
understands what he builds, trusts that he has shipped it in production, and
takes the next step: starting a conversation, reading the case study, or
downloading the résumé.

## Positioning

Ivan turns manual, spreadsheet-bound operations into working software. The
proof is end-to-end ownership of a centralized Inventory & Project Tracking
System: business-process analysis, frontend and backend implementation, QR-based
inventory and delivery workflows, testing, and multi-branch deployment. The
combination is full-stack web plus React Native mobile experience applied to
real operational problems, not demo-only work.

## Operating Context

Visitors browse a small static site of eight routes: home, about, experience,
projects, two project case studies, contact, and résumé. The inventory
case-study route carries screenshots captured from the public demo. Contact happens through
email, GitHub, or LinkedIn; there is no form backend. The résumé PDF is a public
download. Theme choice is persisted, and the site is expected to work without
JavaScript for its primary content.

## Capabilities and Constraints

- The site is statically exported from Next.js 16 and has no runtime server.
- Approved copy lives in one typed module, `src/data/portfolio.ts`; pages render
  it and content changes must not require duplicating copy.
- Exactly one visible H1 per page, semantic landmarks, a skip link, keyboard
  operable navigation, and WCAG 2.1 AA contrast and focus expectations are
  required.
- Light and dark themes are both first-class and driven by theme tokens, never
  fixed palette classes; the visitor's choice persists.
- Motion is limited to opacity and transform, gated by `motion-safe`, and fully
  disabled under reduced motion.
- No contact form backend, no analytics or tracking, no private data such as a
  phone number, and no invented project screenshots, metrics, or testimonials.
- The live demo URL and local case-study screenshots are approved evidence.
- The automated suite protects route content, theme behavior, accessibility
  semantics, source guardrails, and static export readiness.
- The existing technology stack and route set are fixed for this redesign.

## Brand Commitments

- Name and title: Ivan Medrano, Full-Stack Developer.
- The visitor explicitly asked for a redesign that feels premium and elegant.
- Existing public links, the live demo, the screenshot set, and the résumé PDF
  remain real and must not be replaced with placeholders.

## Evidence on Hand

- Approved portfolio copy and content model in `src/data/portfolio.ts`.
- Inventory & Project Tracking System case study with role, problem, solution,
  QR features, outcomes, and three screenshots in `public/images/projects/`.
- Public demo: `https://mmc-project-tracking-demo.vercel.app`.
- Capstone e-commerce demo case study with role, problem, solution, features,
  outcomes, and three approved screenshots of the storefront, dashboard, and
  route optimization screen.
- Public demo: `https://capstone-e-commerce-demo.vercel.app`.
- Public résumé PDF: `public/Ivan_Medrano_CV_Public.pdf`.
- Professional links: GitHub (`https://github.com/IvnnM`) and LinkedIn
  (`https://www.linkedin.com/in/medrano-ivan/`).
- Absent and not to be fabricated: testimonials, client logos, commercial
  metrics, or claims beyond the approved copy.

## Product Principles

1. The work is the proof: lead with the shipped system and its operational
   effect, not with claims about capability.
2. Make the next action obvious on every route: read the case study, open the
   demo, make contact, or download the résumé.
3. Operational clarity beats decoration; every visual choice should help a
   time-pressed visitor understand the work.
4. One coherent system across all seven routes, with the case study as the
   deepest expression of the same design language.
5. Protect speed, accessibility, and content truth as part of the product, not
   as afterthoughts.

## Accessibility & Inclusion

WCAG 2.1 AA is the floor: semantic structure, one H1 per page, contrast-safe
tokens, visible keyboard focus, 44px interactive targets where practical,
reduced-motion support, and status feedback through live regions.
