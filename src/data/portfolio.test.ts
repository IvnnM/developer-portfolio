import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  aboutParagraphs,
  capstoneCaseStudy,
  capstoneProject,
  education,
  experience,
  inventoryProject,
  inventoryProjectTrackingCaseStudy,
  profile,
  projects,
  skillCategories,
} from "./portfolio";

describe("portfolio content invariants", () => {
  it("identifies the owner", () => {
    expect(profile.name).toBeTruthy();
    expect(profile.title).toBeTruthy();
  });

  it("provides a non-empty about section and complete education record", () => {
    expect(aboutParagraphs.length).toBeGreaterThan(0);
    expect(aboutParagraphs.every((paragraph) => paragraph.trim().length > 0)).toBe(
      true,
    );

    for (const value of Object.values(education)) {
      expect(value.trim().length).toBeGreaterThan(0);
    }
  });

  it("has unique, populated skill categories", () => {
    const ids = skillCategories.map((category) => category.id);

    expect(new Set(ids).size).toBe(ids.length);
    expect(skillCategories.length).toBeGreaterThan(0);

    for (const category of skillCategories) {
      expect(category.title.trim().length).toBeGreaterThan(0);
      expect(category.skills.length).toBeGreaterThan(0);
      expect(category.skills.every((skill) => skill.trim().length > 0)).toBe(
        true,
      );
    }
  });

  it("has ordered experience entries with achievements", () => {
    expect(experience.length).toBeGreaterThan(0);
    expect(
      experience.every(
        (entry) =>
          entry.role.trim().length > 0 &&
          entry.company.trim().length > 0 &&
          entry.period.trim().length > 0 &&
          entry.achievements.length > 0,
      ),
    ).toBe(true);
  });

  it("registers every project once and matches its detail record", () => {
    const slugs = projects.map((project) => project.slug);

    expect(new Set(slugs).size).toBe(slugs.length);
    expect(projects).toContain(inventoryProject);
    expect(inventoryProject.slug).toBe("inventory-project-tracking");
    expect(inventoryProject.technologies.length).toBeGreaterThan(0);
  });

  it("only allows HTTPS demo URLs when present", () => {
    for (const project of projects) {
      if (project.demoUrl) {
        expect(project.demoUrl).toMatch(/^https:\/\//);
      }
    }
  });

  it("publishes the approved demo URL for the featured project", () => {
    expect(inventoryProject.demoUrl).toBe(
      "https://mmc-project-tracking-demo.vercel.app",
    );
  });

  it("registers the capstone e-commerce demo project", () => {
    expect(projects).toContain(capstoneProject);
    expect(capstoneProject.slug).toBe("capstone-e-commerce-demo");
    expect(capstoneProject.title).toBe(
      "E-Commerce & Route Optimization Demo",
    );
    expect(capstoneProject.organization).toBe(
      "DKAT Chlorine and Swimming Pool Supply Trading (Capstone Project)",
    );
    expect(capstoneProject.technologies.length).toBeGreaterThan(0);
  });

  it("publishes the approved demo URL for the capstone project", () => {
    expect(capstoneProject.demoUrl).toBe(
      "https://capstone-e-commerce-demo.vercel.app",
    );
  });

  it("provides the complete case study for the capstone project", () => {
    expect(capstoneCaseStudy.role.intro.length).toBeGreaterThan(0);
    expect(capstoneCaseStudy.role.contributions.length).toBeGreaterThan(0);
    expect(capstoneCaseStudy.problem.challenges.length).toBeGreaterThan(0);
    expect(capstoneCaseStudy.solution.qrFeatures.length).toBeGreaterThan(0);
    expect(capstoneCaseStudy.features.length).toBeGreaterThan(0);
    expect(capstoneCaseStudy.features).toHaveLength(3);
    expect(capstoneCaseStudy.features.map((feature) => feature.title)).toEqual([
      "GIS demand and revenue mapping",
      "GIS-based route optimization",
      "Sales and inventory management",
    ]);
    expect(capstoneCaseStudy.outcomes.improvements.length).toBeGreaterThan(0);

    const previewIds = capstoneCaseStudy.previews.map((preview) => preview.id);

    expect(previewIds).toEqual(["storefront", "dashboard", "route"]);

    for (const preview of capstoneCaseStudy.previews) {
      expect(preview.image?.src).toMatch(
        /^\/images\/projects\/[^/]+\/[^/]+\.(png|webp|jpe?g)$/,
      );
      expect(preview.image?.alt.trim().length).toBeGreaterThan(0);
      expect(preview.image?.width).toBeGreaterThan(0);
      expect(preview.image?.height).toBeGreaterThan(0);
      expect(
        existsSync(join(process.cwd(), "public", preview.image?.src ?? "")),
      ).toBe(true);
    }
  });

  it("provides the complete case study for the featured project", () => {
    const caseStudy = inventoryProjectTrackingCaseStudy;

    expect(caseStudy.role.intro.length).toBeGreaterThan(0);
    expect(caseStudy.role.contributions.length).toBeGreaterThan(0);
    expect(caseStudy.problem.challenges.length).toBeGreaterThan(0);
    expect(caseStudy.solution.qrFeatures.length).toBeGreaterThan(0);
    expect(caseStudy.features.length).toBeGreaterThan(0);
    expect(caseStudy.outcomes.improvements.length).toBeGreaterThan(0);

    const previewIds = caseStudy.previews.map((preview) => preview.id);

    expect(new Set(previewIds).size).toBe(previewIds.length);
    expect(previewIds).toEqual([
      "dashboard",
      "inventory-scan",
      "delivery-confirmation",
    ]);

    const previewsWithImages = caseStudy.previews.filter(
      (preview) => preview.image,
    );

    expect(previewsWithImages.length).toBeGreaterThan(0);

    for (const preview of previewsWithImages) {
      expect(preview.image?.src).toMatch(
        /^\/images\/projects\/[^/]+\/[^/]+\.(png|webp|jpe?g)$/,
      );
      expect(preview.image?.alt.trim().length).toBeGreaterThan(0);
      expect(preview.image?.width).toBeGreaterThan(0);
      expect(preview.image?.height).toBeGreaterThan(0);
      expect(
        existsSync(join(process.cwd(), "public", preview.image?.src ?? "")),
      ).toBe(true);
    }
  });
});
