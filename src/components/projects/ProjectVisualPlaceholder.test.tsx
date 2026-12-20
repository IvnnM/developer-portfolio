import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { inventoryProjectTrackingCaseStudy } from "@/data/portfolio";
import ProjectVisualPlaceholder from "./ProjectVisualPlaceholder";

const previews = inventoryProjectTrackingCaseStudy.previews;

function getPreview(id: string) {
  const preview = previews.find((item) => item.id === id);

  if (!preview) {
    throw new Error(`Missing preview: ${id}`);
  }

  return preview;
}

describe("ProjectVisualPlaceholder", () => {
  it.each([
    {
      id: "dashboard",
      src: "/images/projects/inventory-project-tracking/dashboard.png",
      alt: /dashboard showing portfolio totals/i,
    },
    {
      id: "inventory-scan",
      src: "/images/projects/inventory-project-tracking/inventory-scan.png",
      alt: /package qr scan screen/i,
    },
    {
      id: "delivery-confirmation",
      src: "/images/projects/inventory-project-tracking/delivery-confirmation.png",
      alt: /delivery records screen/i,
    },
  ])("renders the $id screenshot with its description", ({ id, src, alt }) => {
    const preview = getPreview(id);

    render(<ProjectVisualPlaceholder preview={preview} />);

    const figure = screen.getByRole("figure", { name: preview.title });
    const image = within(figure).getByRole("img", { name: alt });

    expect(image).toHaveAttribute("src", expect.stringContaining(src));
    expect(within(figure).getByText("Project screenshot")).toBeInTheDocument();
    expect(within(figure).getByText(preview.description)).toBeInTheDocument();
    expect(
      within(figure).queryByText(/not an actual application screenshot/i),
    ).not.toBeInTheDocument();
  });

  it("renders an illustrative placeholder when a preview has no screenshot", () => {
    const preview = {
      id: "dashboard" as const,
      title: "Future project preview",
      description: "An illustrative layout stands in until a screenshot is approved.",
    };

    render(<ProjectVisualPlaceholder preview={preview} />);

    const figure = screen.getByRole("figure", { name: preview.title });

    expect(within(figure).getByText("Preview placeholder")).toBeInTheDocument();
    expect(within(figure).getByText(preview.description)).toBeInTheDocument();
    expect(
      within(figure).getByText(/not an actual application screenshot/i),
    ).toBeInTheDocument();
    expect(within(figure).queryByRole("img")).not.toBeInTheDocument();
  });
});
