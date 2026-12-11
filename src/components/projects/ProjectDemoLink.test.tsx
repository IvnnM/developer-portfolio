import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ProjectDemoLink from "./ProjectDemoLink";

const TITLE = "Inventory & Project Tracking System";
const DEMO_URL = "https://demo.example.com";

describe("ProjectDemoLink", () => {
  it("renders a safe external link when a demo URL exists", () => {
    render(<ProjectDemoLink title={TITLE} href={DEMO_URL} />);

    const link = screen.getByRole("link", {
      name: `Live demo for ${TITLE}`,
    });

    expect(link).toHaveAttribute("href", DEMO_URL);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noreferrer noopener");
    expect(link).toHaveTextContent("Live Demo");
    expect(
      screen.queryByRole("button", { name: /coming soon/i }),
    ).not.toBeInTheDocument();
  });

  it("renders a disabled Coming Soon control when no URL exists", () => {
    render(<ProjectDemoLink title={TITLE} />);

    const button = screen.getByRole("button", {
      name: `Live demo for ${TITLE} coming soon`,
    });

    expect(button).toBeDisabled();
    expect(button).toHaveTextContent("Live Demo");
    expect(button).toHaveTextContent("Coming Soon");
    expect(
      screen.queryByRole("link", { name: /live demo/i }),
    ).not.toBeInTheDocument();
  });
});
