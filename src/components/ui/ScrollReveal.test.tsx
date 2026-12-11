import { act, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import ScrollReveal from "./ScrollReveal";

type ObserverInstance = {
  callback: IntersectionObserverCallback;
  observed: Element[];
  options?: IntersectionObserverInit;
  disconnected: boolean;
  unobserve: (element: Element) => void;
};

let instances: ObserverInstance[] = [];

class MockIntersectionObserver {
  private readonly instance: ObserverInstance;

  constructor(
    callback: IntersectionObserverCallback,
    options?: IntersectionObserverInit,
  ) {
    this.instance = {
      callback,
      observed: [],
      options,
      disconnected: false,
      unobserve: vi.fn(),
    };
    instances.push(this.instance);
  }

  observe(element: Element) {
    this.instance.observed.push(element);
  }

  unobserve(element: Element) {
    this.instance.unobserve(element);
  }

  disconnect() {
    this.instance.disconnected = true;
  }

  takeRecords() {
    return [];
  }
}

function installObserver() {
  instances = [];
  vi.stubGlobal(
    "IntersectionObserver",
    MockIntersectionObserver as unknown as typeof IntersectionObserver,
  );
}

function intersect(isIntersecting: boolean) {
  const instance = instances[0];

  if (!instance) {
    throw new Error("No IntersectionObserver was created");
  }

  act(() => {
    instance.callback(
      [
        {
          isIntersecting,
          target: instance.observed[0],
        } as IntersectionObserverEntry,
      ],
      {} as IntersectionObserver,
    );
  });
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("ScrollReveal", () => {
  it("renders its children and observes its container", () => {
    installObserver();

    const { container } = render(
      <ScrollReveal>
        <p>Revealed content</p>
      </ScrollReveal>,
    );

    expect(screen.getByText("Revealed content")).toBeInTheDocument();
    expect(container.firstElementChild).toHaveAttribute("data-reveal");
    expect(container.firstElementChild).toHaveClass("opacity-0");
    expect(instances).toHaveLength(1);
    expect(instances[0].observed).toHaveLength(1);
    expect(instances[0].options).toMatchObject({
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    });
  });

  it("becomes visible when the element intersects the viewport", async () => {
    installObserver();

    const { container } = render(
      <ScrollReveal>
        <p>Revealed content</p>
      </ScrollReveal>,
    );

    intersect(true);

    await waitFor(() =>
      expect(container.firstElementChild).toHaveClass("opacity-100"),
    );
    expect(instances[0].unobserve).toHaveBeenCalledOnce();
  });

  it("hides again on exit when once is false", async () => {
    installObserver();

    const { container } = render(
      <ScrollReveal once={false}>
        <p>Revealed content</p>
      </ScrollReveal>,
    );

    intersect(true);
    await waitFor(() =>
      expect(container.firstElementChild).toHaveClass("opacity-100"),
    );

    intersect(false);
    await waitFor(() =>
      expect(container.firstElementChild).toHaveClass("opacity-0"),
    );
    expect(instances[0].unobserve).not.toHaveBeenCalled();
  });

  it("shows content when IntersectionObserver is unavailable", async () => {
    vi.stubGlobal("IntersectionObserver", undefined);

    const { container } = render(
      <ScrollReveal>
        <p>Revealed content</p>
      </ScrollReveal>,
    );

    await waitFor(() =>
      expect(container.firstElementChild).toHaveClass("opacity-100"),
    );
  });

  it("disconnects the observer on unmount", () => {
    installObserver();

    const { unmount } = render(
      <ScrollReveal>
        <p>Revealed content</p>
      </ScrollReveal>,
    );

    unmount();

    expect(instances[0].disconnected).toBe(true);
  });
});
