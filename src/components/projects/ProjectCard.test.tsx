import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { capstoneProject, inventoryProject } from "@/data/portfolio";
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

  it("shows a disabled demo control when the project has no demo URL", () => {
    const projectWithoutDemo = { ...inventoryProject, demoUrl: undefined };

    render(<ProjectCard project={projectWithoutDemo} />);

    expect(
      screen.getByRole("button", {
        name: `Live demo for ${projectWithoutDemo.title} coming soon`,
      }),
    ).toBeDisabled();
  });

  it("numbers each card by its position", () => {
    render(
      <>
        <ProjectCard project={inventoryProject} index={0} />
        <ProjectCard project={capstoneProject} index={1} />
      </>,
    );

    const inventoryCard = screen.getByRole("article", {
      name: inventoryProject.title,
    });
    const capstoneCard = screen.getByRole("article", {
      name: capstoneProject.title,
    });

    expect(within(inventoryCard).getByText("01")).toBeInTheDocument();
    expect(within(capstoneCard).getByText("02")).toBeInTheDocument();
  });

  it("shows the demo link and keeps the case study link when a URL exists", () => {
    render(<ProjectCard project={inventoryProject} />);

    const demo = screen.getByRole("link", {
      name: `Live demo for ${inventoryProject.title}`,
    });
    const caseStudy = screen.getByRole("link", {
      name: `Read the case study for ${inventoryProject.title}`,
    });

    expect(demo.getAttribute("href")).toBe(inventoryProject.demoUrl);
    expect(demo).toHaveAttribute("target", "_blank");
    expect(demo).toHaveAttribute("rel", "noreferrer noopener");
    expect(caseStudy).toHaveAttribute(
      "href",
      `/projects/${inventoryProject.slug}`,
    );
  });
});
