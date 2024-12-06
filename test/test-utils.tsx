import { render, RenderOptions } from "@testing-library/react";
import { createRemixStub } from "@remix-run/testing";
import type { ReactElement } from "react";
import userEvent from "@testing-library/user-event";
import { expect } from "vitest";

// Custom render function with router
export function renderWithRouter(
  ui: ReactElement,
  { route = "/", ...renderOptions }: RenderOptions & { route?: string } = {}
) {
  const RemixStub = createRemixStub([
    {
      path: route,
      Component: () => ui,
    },
  ]);

  return {
    user: userEvent.setup(),
    ...render(<RemixStub />, renderOptions),
  };
}

// Helper to create test files
export function createTestFile(
  content: string,
  filename = "test.csv",
  type = "text/csv"
) {
  return new File([content], filename, { type });
}

// Custom assertions
export function expectToBeVisible(element: HTMLElement) {
  expect(element).toBeVisible();
  expect(element).not.toHaveAttribute("aria-hidden", "true");
}
