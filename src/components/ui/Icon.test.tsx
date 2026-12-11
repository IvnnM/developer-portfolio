import { render, screen } from "@testing-library/react";
import { ArrowRight } from "lucide-react";
import { describe, expect, it } from "vitest";
import Icon from "./Icon";

describe("Icon", () => {
  it("renders a decorative icon at the default size", () => {
    const { container } = render(<Icon icon={ArrowRight} />);
    const svg = container.querySelector("svg");

    expect(svg).not.toBeNull();
    expect(svg).toHaveAttribute("aria-hidden", "true");
    expect(svg).toHaveAttribute("width", "20");
    expect(svg).toHaveAttribute("height", "20");
    expect(svg).toHaveClass("shrink-0");
  });

  it("accepts a custom size and class name", () => {
    const { container } = render(
      <Icon icon={ArrowRight} size={32} className="text-brand" />,
    );
    const svg = container.querySelector("svg");

    expect(svg).toHaveAttribute("width", "32");
    expect(svg).toHaveAttribute("height", "32");
    expect(svg).toHaveClass("shrink-0", "text-brand");
  });

  it("exposes an accessible name when a label is provided", () => {
    render(<Icon icon={ArrowRight} ariaLabel="Continue" />);

    const svg = screen.getByLabelText("Continue");

    expect(svg).not.toHaveAttribute("aria-hidden");
    expect(svg).toHaveAttribute("aria-label", "Continue");
  });
});
