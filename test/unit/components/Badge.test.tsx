import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Badge from "~/components/search/Badge";

describe("Badge", () => {
  it("renders the badge with correct content", () => {
    render(<Badge>5</Badge>);
    expect(screen.getByText("5")).toBeInTheDocument();
  });

  it("applies correct styling classes", () => {
    const { container } = render(<Badge>10</Badge>);

    const sup = container.querySelector("sup");
    expect(sup).toHaveClass("inline-block");

    const span = container.querySelector("span");
    expect(span).toHaveClass("text-white");
    expect(span).toHaveClass("!bg-caution");
  });

  it("handles large numbers", () => {
    render(<Badge>999</Badge>);
    expect(screen.getByText("999")).toBeInTheDocument();
  });
});
