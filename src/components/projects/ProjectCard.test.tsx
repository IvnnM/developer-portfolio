import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { inventoryProject } from "@/data/portfolio";
import ProjectCard from "./ProjectCard";

describe("ProjectCard", () => {
  it("labels the article with the project title", () => {
    render(<ProjectCard project={inventoryProject} />);

    expect(
      screen.getByRole("article", { name: inventoryProject.title }),
    ).toBeInTheDocument();
  });

  it("presents the organization, summary, and technologies", () => {
    render(<ProjectCard project={inventoryProject} />);

    const card = screen.getByRole("article", { name: inventoryProject.title });

    expect(within(card).getByText(inventoryProject.organization)).toBeInTheDocument();
    expect(within(card).getByText(inventoryProject.summary)).toBeInTheDocument();

    const technologies = within(card).getByRole("list", {
      name: `Technologies used in ${inventoryProject.title}`,
    });

    expect(
      within(technologies)
        .getAllByRole("listitem")
        .map((item) => item.textContent),
    ).toEqual(inventoryProject.technologies);
  });

  it("links to the internal case study with a descriptive name", () => {
    render(<ProjectCard project={inventoryProject} />);

    const link = screen.getByRole("link", {
      name: `Read the case study for ${inventoryProject.title}`,
    });

    expect(link).toHaveAttribute(
      "href",
      `/projects/${inventoryProject.slug}`,
    );
    expect(link.getAttribute("href")).not.toMatch(/^https?:/);
  });
});
