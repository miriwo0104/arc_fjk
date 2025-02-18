import { describe, it } from "vitest";
import { compareSalaries } from "~/routes/list/loader";

import type { Job } from "~/types";

type JobTest = Pick<
  Job,
  "id" | "salary_min" | "salary_max" | "salary_display_type"
>;

describe("Sorting by salary", () => {
  it("should sort by minimum salary in desc order", () => {
    const jobs: JobTest[] = [
      {
        id: "1",
        salary_min: 300000,
        salary_max: 400000,
        salary_display_type: 2,
      },
      {
        id: "2",
        salary_min: 350000,
        salary_max: 450000,
        salary_display_type: 2,
      },
      {
        id: "3",
        salary_min: 250000,
        salary_max: 350000,
        salary_display_type: 2,
      },
    ];
    const sorted = [...jobs].sort(compareSalaries);
    expect(sorted.map((j) => j.salary_min)).toEqual([350000, 300000, 250000]);
  });

  it("should prefer range over fixed amount for equal minimum salaries", () => {
    const jobs: JobTest[] = [
      {
        id: "1",
        salary_min: 300000,
        salary_max: 400000,
        salary_display_type: 2,
      },
      {
        id: "2",
        salary_min: 300000,
        salary_max: 400000,
        salary_display_type: 1,
      },
    ];

    const sorted = [...jobs].sort(compareSalaries);
    expect(sorted[0].salary_display_type).toBe(1);
  });

  it("should prefer higher maximum salary when both jobs have ranges and equal minimum salary", () => {
    const jobs: JobTest[] = [
      {
        id: "1",
        salary_min: 300000,
        salary_max: 400000,
        salary_display_type: 1,
      },
      {
        id: "2",
        salary_min: 300000,
        salary_max: 450000,
        salary_display_type: 1,
      },
    ];

    const sorted = [...jobs].sort(compareSalaries);
    expect(sorted[0].salary_max).toBe(450000);
  });

  it("should prefer higher job ID when all salary conditions are equal", () => {
    const jobs: JobTest[] = [
      {
        id: "1",
        salary_min: 300000,
        salary_max: 400000,
        salary_display_type: 1,
      },
      {
        id: "2",
        salary_min: 300000,
        salary_max: 400000,
        salary_display_type: 1,
      },
    ];

    const sorted = [...jobs].sort(compareSalaries);
    expect(sorted[0].id).toBe("2");
  });

  it("should handle mixed salary scenarios correctly", () => {
    const jobs: JobTest[] = [
      {
        id: "1",
        salary_min: 300000,
        salary_max: 400000,
        salary_display_type: 2,
      }, // Fixed
      {
        id: "2",
        salary_min: 300000,
        salary_max: 450000,
        salary_display_type: 1,
      }, // Range
      {
        id: "3",
        salary_min: 350000,
        salary_max: 400000,
        salary_display_type: 2,
      }, // Higher min
      {
        id: "4",
        salary_min: 300000,
        salary_max: 400000,
        salary_display_type: 1,
      }, // Range
    ];

    const sorted = [...jobs].sort(compareSalaries);
    expect(sorted.map((j) => j.id)).toEqual(["3", "2", "4", "1"]);
  });
});
