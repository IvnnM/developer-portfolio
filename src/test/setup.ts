import "@testing-library/jest-dom/vitest";
import { beforeEach, vi } from "vitest";

/**
 * jsdom does not implement IntersectionObserver. Components that use it
 * (ScrollReveal) would otherwise throw during render. Individual tests can
 * override this stub to drive intersection callbacks.
 */
class NoopIntersectionObserver {
  readonly root = null;
  readonly rootMargin = "0px";
  readonly thresholds = [0];

  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }
}

beforeEach(() => {
  vi.stubGlobal(
    "IntersectionObserver",
    NoopIntersectionObserver as unknown as typeof IntersectionObserver,
  );
});
