import '@testing-library/jest-dom/vitest'

// dotlottie-web uses IntersectionObserver for offscreen pausing; jsdom doesn't provide it.
if (typeof globalThis.IntersectionObserver === 'undefined') {
  class MockIntersectionObserver implements IntersectionObserver {
    readonly root: Element | Document | null = null
    readonly rootMargin = '0px'
    readonly scrollMargin = '0px'
    readonly thresholds: ReadonlyArray<number> = [0]
    disconnect() {}
    observe() {}
    takeRecords(): IntersectionObserverEntry[] {
      return []
    }
    unobserve() {}
  }

  globalThis.IntersectionObserver = MockIntersectionObserver
}
