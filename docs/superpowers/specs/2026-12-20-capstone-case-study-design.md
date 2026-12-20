# Capstone case study — design

Date: 2026-12-20

## Intent

Give the DKAT capstone project the same full case-study treatment as the
inventory project: Project Preview, My Role & Contributions, The Problem,
The Solution, Highlighted Features, and Project Outcomes. The story is the
real university capstone built for DKAT Chlorine and Swimming Pool Supply
Trading; the public React demo (`https://capstone-e-commerce-demo.vercel.app`)
is its live, runnable recreation and the source of approved screenshots.

## Approaches considered

- **A. Real-capstone story — chosen.** The case study tells what the business
  did before, what the system changed, and what the capstone concluded. The
  demo appears as the rebuild that lets visitors try the workflow. Deepest
  story; matches the product positioning ("real operational problems, not
  demo-only work").
- **B. Demo-only story.** The case study would describe rebuilding the
  capstone as a React demo in December 2026. Rejected: "I rebuilt my capstone
  as a demo" is a paragraph, not a case study.

## Content sources (approved by Ivan)

- His role: **sole developer on a three-person team** — requirements,
  full-stack implementation, GIS mapping and routing features, testing, and
  deployment were all his; teammates prepared the project's documentation.
- The problem: **manual order and inventory records**; deliveries planned
  without a mapping tool across a five-province service area.
- The outcome: the capstone paper's conclusions — real-time data management,
  fewer errors and cost savings, location-aware inventory decisions, reduced
  travel time and operating costs, better service reliability and customer
  satisfaction, and **ISO 25010 assessment** validating functional adequacy,
  performance, usability, and security.
- The demo: every module is live and merged (login/roles, storefront,
  checkout delivery pin, dashboard, product and inventory management,
  transactions, route optimization), per the demo repo's merged specs.

No metrics are invented; the copy contains no numbers that are not in the
sources above.

## Structure

Data: rename the `InventoryCaseStudy` type to `CaseStudy` (same shape) and
type `capstoneCaseStudy` with it. Field names stay (`solution.qrIntro` /
`solution.qrFeatures` hold the capstone's two GIS headline features). The
capstone page mirrors the inventory page exactly: breadcrumb, header with
demo control, sections i.–vi., back link. Folio stays "02".

## Draft copy

### My Role & Contributions

Intro:

1. "DKAT Chlorine and Swimming Pool Supply Trading is a swimming pool
   supplies business serving customers across Region IV-A. For my university
   capstone, I worked with the business to replace its manual sales and
   inventory workflows with a centralized web system."
2. "Development was solely mine on a three-person team: I owned the system
   end to end — gathering requirements with the business, implementing the
   full stack, building the GIS-based mapping and route features, testing,
   and deployment — while my teammates prepared the project's documentation."

Contributions:

- "Gathering the business requirements and translating manual workflows into
  system processes."
- "Building the full-stack web application covering both the personnel and
  customer-facing sides."
- "Implementing sales analytics and GIS-based demand mapping across the five
  provinces of Region IV-A."
- "Implementing GIS-based delivery route optimization for multi-stop
  deliveries."
- "Assessing the system against ISO 25010 quality requirements and testing it
  with the business."
- "Rebuilding the project as a public browser-only demo so the complete
  workflow can be tried without a backend."

### The Problem

Intro:

1. "DKAT recorded orders and inventory manually, so day-to-day operations
   depended on paper records and repeated manual encoding."
2. "Deliveries were planned without a mapping tool, making it hard to judge
   visit order, travel time, and cost across a service area spanning five
   provinces."

Challenges:

1. "Manual order records" — "Every sale was recorded by hand, which slowed
   daily work and made records easy to get wrong."
2. "Limited inventory insight" — "Sales performance and stock levels were
   hard to see in one place, making overstock and mismatches with customer
   needs difficult to avoid."
3. "No geographic view of demand" — "Demand across Batangas, Cavite, Laguna,
   Quezon, and Rizal was invisible on a map, so inventory distribution could
   not be planned by location."
4. "Unplanned delivery routing" — "Multi-stop deliveries were sequenced by
   intuition, driving up travel time and operating costs."

Closing: "The business needed one system that could centralize sales and
inventory data, show demand geographically, and plan deliveries
intelligently."

### The Solution

Intro:

1. "The capstone delivered a sales and inventory management system that
   integrates prescriptive analytics with Geographic Information Systems
   (GIS), built around DKAT's real operations across Region IV-A."
2. "It centralizes sales, inventory, and delivery data, then turns that data
   into actionable views: sales performance, geographic demand, and optimized
   delivery routes."

Key intro: "Two GIS-driven capabilities anchored the solution:"

Key features (the `qrFeatures` slot):

1. "GIS demand and revenue mapping" — "The system maps demand across the five
   provinces, helping the business tailor inventory distribution to
   high-demand areas and forecast where growth will come from."
2. "GIS-based route optimization" — "Delivery stops are sequenced into an
   efficient route, reducing travel time and operating costs while keeping
   deliveries reliable."

Closing: "The system fused DKAT's static records with dynamic, actionable
analytics, changing the daily workflow from manual encoding to real-time
data management."

### Highlighted Features

1. "Sales and analytics dashboard" — "Real-time transaction and revenue
   totals, pending and to-ship counts, a monthly sales trend, top-selling
   products, and a low-stock table."
2. "GIS revenue and demand map" — "Revenue across Batangas, Cavite, Laguna,
   Quezon, and Rizal drawn city by city, with per-city order counts and top
   products."
3. "Product and inventory management" — "A searchable catalog with stock
   levels, restock thresholds, and status badges, visible immediately in the
   customer shop."
4. "Transaction management" — "A tabbed order workspace covering pending,
   to-ship, delivered, and declined, with stock restored when an order is
   declined."
5. "Delivery route optimization" — "Select to-ship orders with delivery pins
   and compute the shortest route from the store, with road distances,
   travel-time savings, and an offline fallback."
6. "Customer storefront and checkout" — "A branded shop with cart and a
   checkout that places a delivery pin on the map for the exact delivery
   point."

### Project Outcomes

Intro: "The capstone's conclusions tie the system directly to how DKAT works
today: manual workflows replaced by real-time data management, with analytics
and GIS guiding inventory and delivery decisions."

Improvements:

1. "Real-time data management" — "Replacing manual records changed the daily
   workflow: data became current and shareable instead of reconstructed from
   paper."
2. "Fewer errors and lower costs" — "The study credits the integration with
   minimizing errors and delivering cost savings across sales and inventory
   operations."
3. "Location-aware inventory decisions" — "Mapping geographic demand let the
   business tailor inventory distribution to high-demand areas and avoid
   excess stock in low-demand ones."
4. "Faster, more reliable deliveries" — "Route optimization with GIS reduced
   travel time and operating costs, improving service reliability and
   customer satisfaction."
5. "Validated quality" — "The system was assessed against ISO 25010
   requirements — functional adequacy, performance, usability, and security —
   validating its reliability and effectiveness."

Closing: "The capstone concluded that fusing static records with dynamic,
actionable analytics sets a standard other businesses can replicate — and the
public demo lets you walk through that workflow yourself."

### Project Preview

Three screenshots captured from the live demo during implementation, shown to
Ivan for approval before shipping:

1. "Customer storefront" — the DKAT Store shop with catalog and cart.
2. "Personnel dashboard" — stat cards, sales trend, revenue map, low stock.
3. "Route optimization" — numbered delivery stops and the optimized route.

Until a screenshot is approved, its preview ships as the honest placeholder.

## Changes

- `src/data/portfolio.ts` — rename type to `CaseStudy`; replace
  `capstoneCaseStudy` with the full approved copy above.
- `src/app/projects/capstone-e-commerce-demo/page.tsx` — mirror the inventory
  page: preview, role, problem, solution, features, outcomes sections.
- `src/app/projects/capstone-e-commerce-demo/page.test.tsx` — assert every
  approved section, screenshot sources, demo control, internal links, and no
  invented claims (parity with the inventory page suite).
- `src/data/portfolio.test.ts` — full case-study invariants for the capstone
  (non-empty role/problem/solution/outcomes, unique preview ids, local image
  paths that exist).
- `public/images/projects/capstone-e-commerce-demo/` — three approved demo screenshots.
- `specs.md`, `PRODUCT.md` — route description, test matrix, evidence list.

## Left to the builder

- Capture and compose the three screenshots (browser automation against the
  live demo; Ivan approves each).
- Final wording polish within the approved facts; no new claims.
