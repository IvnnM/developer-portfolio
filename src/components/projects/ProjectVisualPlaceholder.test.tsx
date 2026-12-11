import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { inventoryProjectTrackingCaseStudy } from "@/data/portfolio";
import ProjectVisualPlaceholder from "./ProjectVisualPlaceholder";

describe("ProjectVisualPlaceholder", () => {
  it.each(inventoryProjectTrackingCaseStudy.previews)(
    "renders the $id placeholder as an honest figure",
    (preview) => {
      render(<ProjectVisualPlaceholder preview={preview} />);

      const figure = screen.getByRole("figure", { name: preview.title });

      expect(within(figure).getByText("Preview placeholder")).toBeInTheDocument();
      expect(
        within(figure).getByText(/not an actual application screenshot/i),
      ).toBeInTheDocument();
      expect(within(figure).getByText(preview.description)).toBeInTheDocument();
      expect(figure.querySelector("img")).toBeNull();
    },
  );
});
