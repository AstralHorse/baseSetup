import '@testing-library/jest-dom'
import { expect, afterEach, beforeAll, beforeEach, vi } from 'vitest'
import { cleanup } from '@testing-library/react'
import * as matchers from '@testing-library/jest-dom/matchers'

// Mock window.fetch
beforeAll(() => {
  vi.stubGlobal('fetch', vi.fn())
})

// Reset fetch mock between tests
beforeEach(() => {
  vi.mocked(fetch).mockReset()
})

// Extend Vitest's expect method with testing-library methods
expect.extend(matchers)

// Cleanup after each test case (e.g. clearing jsdom)
afterEach(() => {
  cleanup()
})

// Global setup
beforeAll(() => {
  // Add any global test setup here
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  })
})
