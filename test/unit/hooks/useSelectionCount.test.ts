import { describe, it, expect } from "vitest";
import { useSelectionCount } from "~/hooks/useSelectionCount";
import { renderHook } from "@testing-library/react";

describe("useSelectionCount", () => {
  it("counts empty selections correctly", () => {
    const conditions = {
      service_type_ids: [],
      occupation_type_ids: [],
      search_area_ids: [],
    };

    const { result } = renderHook(() => useSelectionCount(conditions));

    expect(result.current.serviceTypeCount).toBe(0);
    expect(result.current.occupationTypeCount).toBe(0);
    expect(result.current.searchAreaCount).toBe(0);
  });

  it("counts non-empty selections correctly", () => {
    const conditions = {
      service_type_ids: ["1", "2", "3"],
      occupation_type_ids: ["4", "5"],
      search_area_ids: ["6"],
    };

    const { result } = renderHook(() => useSelectionCount(conditions));

    expect(result.current.serviceTypeCount).toBe(3);
    expect(result.current.occupationTypeCount).toBe(2);
    expect(result.current.searchAreaCount).toBe(1);
  });
});
