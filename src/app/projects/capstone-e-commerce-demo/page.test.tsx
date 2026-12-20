import { readFileSync } from "node:fs";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { capstoneProject } from "@/data/portfolio";
import CapstoneECommerceDemoPage from "./page";

const PROJECT = {
  title: "DKAT E-Commerce & Route Optimization Demo",
  organization:
    "DKAT Chlorine and Swimming Pool Supply Trading (Capstone Project)",
  summary:
    "A browser-only demo of my university capstone for DKAT Chlorine and Swimming Pool Supply Trading — a customer storefront with map-based delivery pinning and a personnel workspace with analytics, inventory management, and optimized delivery routing across Region IV-A.",
  technologies: [
    "React",
    "TypeScript",
    "Vite",
    "Bootstrap",
    "Chart.js",
    "Leaflet",
    "React Router",
  ],
} as const;

const SECTION_HEADINGS = [
  "Project Preview",
  "My Role & Contributions",
  "The Problem",
  "The Solution",
  "Highlighted Features",
  "Project Outcomes",
] as const;

const ROLE_INTRO = [
  "DKAT Chlorine and Swimming Pool Supply Trading is a swimming pool supplies business serving customers across Region IV-A. For my university capstone, I worked with the business to replace its manual sales and inventory workflows with a centralized web system.",
  "Development was solely mine on a three-person team: I owned the system end to end — gathering requirements with the business, implementing the full stack, building the GIS-based mapping and route features, testing, and deployment — while my teammates prepared the project's documentation.",
] as const;

const CONTRIBUTIONS = [
  "Gathering the business requirements and translating manual workflows into system processes.",
  "Building the full-stack web application covering both the personnel and customer-facing sides.",
  "Implementing sales analytics and GIS-based demand mapping across the five provinces of Region IV-A.",
  "Implementing GIS-based delivery route optimization for multi-stop deliveries.",
  "Assessing the system against ISO 25010 quality requirements and testing it with the business.",
  "Rebuilding the project as a public browser-only demo so the complete workflow can be tried without a backend.",
] as const;

const PROBLEM_INTRO = [
  "DKAT recorded orders and inventory manually, so day-to-day operations depended on paper records and repeated manual encoding.",
  "Deliveries were planned without a mapping tool, making it hard to judge visit order, travel time, and cost across a service area spanning five provinces.",
] as const;

const PROBLEM_CHALLENGES = [
  [
    "Manual order records",
    "Every sale was recorded by hand, which slowed daily work and made records easy to get wrong.",
  ],
  [
    "Limited inventory insight",
    "Sales performance and stock levels were hard to see in one place, making overstock and mismatches with customer needs difficult to avoid.",
  ],
  [
    "No geographic view of demand",
    "Demand across Batangas, Cavite, Laguna, Quezon, and Rizal was invisible on a map, so inventory distribution could not be planned by location.",
  ],
  [
    "Unplanned delivery routing",
    "Multi-stop deliveries were sequenced by intuition, driving up travel time and operating costs.",
  ],
] as const;

const PROBLEM_CLOSING =
  "The business needed one system that could centralize sales and inventory data, show demand geographically, and plan deliveries intelligently.";

const SOLUTION_INTRO = [
  "The capstone delivered a sales and inventory management system that integrates prescriptive analytics with Geographic Information Systems (GIS), built around DKAT's real operations across Region IV-A.",
  "It centralizes sales, inventory, and delivery data, then turns that data into actionable views: sales performance, geographic demand, and optimized delivery routes.",
] as const;

const GIS_INTRO = "Two GIS-driven capabilities anchored the solution:";

const GIS_FEATURES = [
  [
    "GIS demand and revenue mapping",
    "The system maps demand across the five provinces, helping the business tailor inventory distribution to high-demand areas and forecast where growth will come from.",
  ],
  [
    "GIS-based route optimization",
    "Delivery stops are sequenced into an efficient route, reducing travel time and operating costs while keeping deliveries reliable.",
  ],
] as const;

const SOLUTION_CLOSING =
  "The system fused DKAT's static records with dynamic, actionable analytics, changing the daily workflow from manual encoding to real-time data management.";

const HIGHLIGHTED_FEATURES = [
  [
    "Sales and analytics dashboard",
    "Real-time transaction and revenue totals, pending and to-ship counts, a monthly sales trend, top-selling products, and a low-stock table.",
  ],
  [
    "GIS revenue and demand map",
    "Revenue across Batangas, Cavite, Laguna, Quezon, and Rizal drawn city by city, with per-city order counts and top products.",
  ],
  [
    "Product and inventory management",
    "A searchable catalog with stock levels, restock thresholds, and status badges, visible immediately in the customer shop.",
  ],
  [
    "Transaction management",
    "A tabbed order workspace covering pending, to-ship, delivered, and declined, with stock restored when an order is declined.",
  ],
  [
    "Delivery route optimization",
    "Select to-ship orders with delivery pins and compute the shortest route from the store, with road distances, travel-time savings, and an offline fallback.",
  ],
  [
    "Customer storefront and checkout",
    "A branded shop with cart and a checkout that places a delivery pin on the map for the exact delivery point.",
  ],
] as const;

const OUTCOMES_INTRO =
  "The capstone's conclusions tie the system directly to how DKAT works today: manual workflows replaced by real-time data management, with analytics and GIS guiding inventory and delivery decisions.";

const OUTCOME_IMPROVEMENTS = [
  [
    "Real-time data management",
    "Replacing manual records changed the daily workflow: data became current and shareable instead of reconstructed from paper.",
  ],
  [
    "Fewer errors and lower costs",
    "The study credits the integration with minimizing errors and delivering cost savings across sales and inventory operations.",
  ],
  [
    "Location-aware inventory decisions",
    "Mapping geographic demand let the business tailor inventory distribution to high-demand areas and avoid excess stock in low-demand ones.",
  ],
  [
    "Faster, more reliable deliveries",
    "Route optimization with GIS reduced travel time and operating costs, improving service reliability and customer satisfaction.",
  ],
  [
    "Validated quality",
    "The system was assessed against ISO 25010 requirements — functional adequacy, performance, usability, and security — validating its reliability and effectiveness.",
  ],
] as const;

const OUTCOMES_CLOSING =
  "The capstone concluded that fusing static records with dynamic, actionable analytics sets a standard other businesses can replicate — and the public demo lets you walk through that workflow yourself.";

function readSource(relativePath: string): string {
  return readFileSync(new URL(relativePath, import.meta.url), "utf8");
}

describe("Capstone e-commerce demo case study", () => {
  it("renders the approved title, organization, and summary", () => {
    render(<CapstoneECommerceDemoPage />);

    expect(
      screen.getByRole("heading", { level: 1, name: PROJECT.title }),
    ).toBeInTheDocument();
    expect(screen.getByText(PROJECT.organization)).toBeInTheDocument();
    expect(screen.getByText(PROJECT.summary)).toBeInTheDocument();
  });

  it("lists the approved technologies in the header", () => {
    render(<CapstoneECommerceDemoPage />);

    const technologyList = screen.getByRole("list", {
      name: "Technologies used",
    });

    expect(
      within(technologyList)
        .getAllByRole("listitem")
        .map((item) => item.textContent),
    ).toEqual(PROJECT.technologies);
  });

  it("renders the approved demo link", () => {
    render(<CapstoneECommerceDemoPage />);

    const link = screen.getByRole("link", {
      name: `Live demo for ${PROJECT.title}`,
    });

    expect(link).toHaveAttribute("href", capstoneProject.demoUrl);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noreferrer noopener");
  });

  it("renders every approved section in order", () => {
    render(<CapstoneECommerceDemoPage />);

    const headings = screen.getAllByRole("heading");

    expect(headings.map((heading) => heading.tagName)).toEqual([
      "H1",
      "H2",
      "H2",
      "H2",
      "H2",
      "H2",
      "H3",
      "H3",
      "H3",
      "H3",
      "H3",
      "H3",
      "H2",
    ]);
    expect(
      headings
        .filter((heading) => heading.tagName === "H2")
        .map((heading) => heading.textContent),
    ).toEqual(SECTION_HEADINGS);
  });

  it("presents the approved role and contributions", () => {
    render(<CapstoneECommerceDemoPage />);

    for (const paragraph of ROLE_INTRO) {
      expect(screen.getByText(paragraph)).toBeInTheDocument();
    }

    const contributionList = screen.getByRole("list", {
      name: "Key contributions",
    });

    expect(
      within(contributionList)
        .getAllByRole("listitem")
        .map((item) => item.textContent),
    ).toEqual(CONTRIBUTIONS);
  });

  it("presents the approved problem", () => {
    render(<CapstoneECommerceDemoPage />);

    for (const paragraph of PROBLEM_INTRO) {
      expect(screen.getByText(paragraph)).toBeInTheDocument();
    }

    for (const [title, description] of PROBLEM_CHALLENGES) {
      const item = screen.getByText(`${title}:`).closest("li");

      expect(item).toHaveTextContent(description);
    }

    expect(screen.getByText(PROBLEM_CLOSING)).toBeInTheDocument();
  });

  it("presents the approved solution with the two GIS capabilities", () => {
    render(<CapstoneECommerceDemoPage />);

    for (const paragraph of SOLUTION_INTRO) {
      expect(screen.getByText(paragraph)).toBeInTheDocument();
    }

    expect(screen.getByText(GIS_INTRO)).toBeInTheDocument();

    for (const [title, description] of GIS_FEATURES) {
      const item = screen.getByText(`${title}:`).closest("li");

      expect(item).toHaveTextContent(description);
    }

    expect(screen.getByText(SOLUTION_CLOSING)).toBeInTheDocument();
  });

  it("presents the approved highlighted features", () => {
    render(<CapstoneECommerceDemoPage />);

    for (const [title, description] of HIGHLIGHTED_FEATURES) {
      const heading = screen.getByRole("heading", { level: 3, name: title });
      const card = heading.closest("li");

      expect(card).toHaveTextContent(description);
    }
  });

  it("presents the approved outcomes", () => {
    render(<CapstoneECommerceDemoPage />);

    expect(screen.getByText(OUTCOMES_INTRO)).toBeInTheDocument();

    for (const [title, description] of OUTCOME_IMPROVEMENTS) {
      const item = screen.getByText(`${title}:`).closest("li");

      expect(item).toHaveTextContent(description);
    }

    expect(screen.getByText(OUTCOMES_CLOSING)).toBeInTheDocument();
  });

  it("renders the three approved live-demo screenshots", () => {
    render(<CapstoneECommerceDemoPage />);

    const article = screen.getByRole("article", { name: PROJECT.title });

    expect(screen.queryByText("Preview placeholder")).not.toBeInTheDocument();

    const images = article.querySelectorAll("img");

    expect(images).toHaveLength(3);

    for (const image of images) {
      expect(image.getAttribute("src")).toMatch(
        /^\/images\/projects\/capstone-e-commerce-demo\/(storefront|dashboard|route)\.png$/,
      );
      expect(image.getAttribute("alt")?.trim()).toBeTruthy();
    }
  });

  it("only uses approved links and makes no invented claims", () => {
    render(<CapstoneECommerceDemoPage />);

    const article = screen.getByRole("article", { name: PROJECT.title });

    expect(article).not.toHaveTextContent(/github|testimonial/i);
    expect(article).not.toHaveTextContent(/\b\d+(?:\.\d+)?%/);

    for (const link of within(article).getAllByRole("link")) {
      const href = link.getAttribute("href");

      if (href === capstoneProject.demoUrl) {
        continue;
      }

      expect(href).toMatch(/^\/(?!\/)/);
    }
  });

  it("provides internal navigation back to the projects gallery", () => {
    render(<CapstoneECommerceDemoPage />);

    expect(
      screen.getByRole("navigation", { name: "Breadcrumb" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Back to projects" }),
    ).toHaveAttribute("href", "/projects");
  });

  it("keeps the page server-rendered", () => {
    const source = readSource("./page.tsx");

    expect(source).not.toMatch(/^["']use client["'];?$/m);
    expect(source).not.toMatch(/\buse(State|Effect|LayoutEffect|Reducer)\b/);
  });

  it("uses the shared responsive content shell", () => {
    const source = readSource("./page.tsx");

    expect(source).toContain("max-w-content");
    expect(source).toContain("px-6");
    expect(source).toContain("break-words");
  });
});
