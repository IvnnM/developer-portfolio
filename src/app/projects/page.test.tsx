import { readFileSync } from "node:fs";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { capstoneProject, inventoryProject } from "@/data/portfolio";
import ProjectsPage from "./page";

const FEATURED_PROJECT = {
  title: "Inventory & Project Tracking System",
  organization: "Metro Mobilia Corporation",
  summary:
    "A centralized web application that brings branch inventory records, stock movements, project tracking, and delivery confirmation into one shared platform.",
  technologies: [
    "PHP",
    "MySQL",
    "JavaScript",
    "HTML",
    "CSS",
    "Bootstrap",
    "jQuery",
    "AJAX",
  ],
  href: "/projects/inventory-project-tracking",
} as const;

const CAPSTONE_PROJECT = {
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
  href: "/projects/capstone-e-commerce-demo",
} as const;

const APPROVED_PROJECTS = [FEATURED_PROJECT, CAPSTONE_PROJECT] as const;

function readSource(relativePath: string): string {
  return readFileSync(new URL(relativePath, import.meta.url), "utf8");
}

describe("Projects gallery", () => {
  it("features both approved projects in gallery order", () => {
    render(<ProjectsPage />);

    const projectCards = screen.getAllByRole("article");

    expect(projectCards).toHaveLength(2);
    expect(
      within(projectCards[0]).getByRole("heading", {
        level: 2,
        name: FEATURED_PROJECT.title,
      }),
    ).toBeInTheDocument();
    expect(
      within(projectCards[1]).getByRole("heading", {
        level: 2,
        name: CAPSTONE_PROJECT.title,
      }),
    ).toBeInTheDocument();
  });

  it("presents each project's organization and concise summary", () => {
    render(<ProjectsPage />);

    for (const project of APPROVED_PROJECTS) {
      const projectCard = screen.getByRole("article", {
        name: project.title,
      });

      expect(
        within(projectCard).getByText(project.organization),
      ).toBeInTheDocument();
      expect(
        within(projectCard).getByText(project.summary),
      ).toBeInTheDocument();
    }
  });

  it("shows the approved storefront image in the capstone card", () => {
    render(<ProjectsPage />);

    const projectCard = screen.getByRole("article", {
      name: CAPSTONE_PROJECT.title,
    });

    const image = within(projectCard).getByRole("img", {
      name: /DKAT Store customer storefront/i,
    });

    expect(image).toHaveAttribute(
      "src",
      "/images/projects/capstone-e-commerce-demo/storefront.png",
    );
  });

  it("lists the approved primary technologies for each project", () => {
    render(<ProjectsPage />);

    for (const project of APPROVED_PROJECTS) {
      const projectCard = screen.getByRole("article", {
        name: project.title,
      });
      const technologyList = within(projectCard).getByRole("list", {
        name: /technologies/i,
      });

      expect(
        within(technologyList)
          .getAllByRole("listitem")
          .map((item) => item.textContent),
      ).toEqual(project.technologies);
    }
  });

  it("links each project to its detailed internal case study", () => {
    render(<ProjectsPage />);

    for (const project of APPROVED_PROJECTS) {
      const caseStudyLink = screen.getByRole("link", {
        name: `Read the case study for ${project.title}`,
      });

      expect(caseStudyLink).toHaveAttribute("href", project.href);
      expect(caseStudyLink.getAttribute("href")).not.toMatch(/^https?:/);
    }
  });

  it("shows the approved demo links and keeps other links internal", () => {
    render(<ProjectsPage />);

    expect(screen.getAllByRole("article")).toHaveLength(2);

    for (const project of [inventoryProject, capstoneProject]) {
      const demoLink = screen.getByRole("link", {
        name: `Live demo for ${project.title}`,
      });

      expect(demoLink.getAttribute("href")).toBe(project.demoUrl);
      expect(demoLink).toHaveAttribute("target", "_blank");
      expect(demoLink).toHaveAttribute("rel", "noreferrer noopener");
    }

    expect(
      screen.queryByRole("button", { name: /coming soon/i }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: /github/i }),
    ).not.toBeInTheDocument();

    const approvedHrefs = new Set([
      inventoryProject.demoUrl ?? "",
      capstoneProject.demoUrl ?? "",
      FEATURED_PROJECT.href,
      CAPSTONE_PROJECT.href,
    ]);

    for (const link of screen.getAllByRole("link")) {
      expect(approvedHrefs.has(link.getAttribute("href") ?? "")).toBe(true);
    }
  });

  it("uses an accessible section and heading structure", () => {
    render(<ProjectsPage />);

    expect(screen.getByRole("region", { name: "Projects" })).toBeInTheDocument();

    const headings = screen.getAllByRole("heading");

    expect(headings.map((heading) => heading.tagName)).toEqual([
      "H1",
      "H2",
      "H3",
      "H2",
      "H3",
    ]);
  });

  it("keeps the gallery content server-rendered", () => {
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
