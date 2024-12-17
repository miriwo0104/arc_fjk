/// <reference types="vitest" />

import "@testing-library/jest-dom";
import { vi } from "vitest";
import { cleanup } from "@testing-library/react";

// Extend matchers
expect.extend({});

// Reset handlers after each test
afterEach(() => {
  cleanup();
});

// Mock FormData with all required methods
global.FormData = vi.fn(() => ({
  append: vi.fn(),
  delete: vi.fn(),
  get: vi.fn(),
  getAll: vi.fn(),
  has: vi.fn(),
  set: vi.fn(),
  forEach: vi.fn(),
  entries: vi.fn(() => [][Symbol.iterator]()),
  keys: vi.fn(() => [][Symbol.iterator]()),
  values: vi.fn(() => [][Symbol.iterator]()),
  [Symbol.iterator]: vi.fn(() => [][Symbol.iterator]()),
})) as unknown as typeof FormData;

// Mock fetch
global.fetch = vi.fn();

// Mock URL
global.URL.createObjectURL = vi.fn();
