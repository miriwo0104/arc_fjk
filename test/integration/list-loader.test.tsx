import { describe, it, expect, vi } from "vitest";
import { loader } from "~/routes/list/loader";
import type { Job } from "~/types";

const mockJobs: Job[] = [
  {
    id: "1",
    job_id: "1",
    job_key: "1",
    title: "Job 1",
    is_company_not_public: 0,
    company_name: "Company 1",
    salary_min: 300000,
    salary_max: 400000,
    salary_display_type: 2,
    location_city: "Test City",
    holiday_schedule: null,
    prefectures: {
      id: "1",
      name: "Tokyo",
    },
    occupation_types: {
      id: "1",
      name: "Chef",
      key: "chef",
      display_order: 1,
      occupation_type_category_id: "1",
    },
    job_service_types: [],
  },
  {
    id: "2",
    job_id: "2",
    job_key: "2",
    title: "Job 2",
    is_company_not_public: 0,
    company_name: "Company 2",
    salary_min: 300000,
    salary_max: 450000,
    salary_display_type: 1,
    location_city: "Test City",
    holiday_schedule: null,
    prefectures: {
      id: "1",
      name: "Tokyo",
    },
    occupation_types: {
      id: "1",
      name: "Chef",
      key: "chef",
      display_order: 1,
      occupation_type_category_id: "1",
    },
    job_service_types: [],
  },
  {
    id: "3",
    job_id: "3",
    job_key: "3",
    title: "Job 3",
    is_company_not_public: 0,
    company_name: "Company 3",
    salary_min: 350000,
    salary_max: 400000,
    salary_display_type: 2,
    location_city: "Test City",
    holiday_schedule: null,
    prefectures: {
      id: "1",
      name: "Tokyo",
    },
    occupation_types: {
      id: "1",
      name: "Chef",
      key: "chef",
      display_order: 1,
      occupation_type_category_id: "1",
    },
    job_service_types: [],
  },
];

// Mock database context
const mockDb = {
  jobs: {
    findMany: vi.fn(),
    count: vi.fn().mockResolvedValue(3),
  },
  occupation_types: {
    findMany: vi.fn().mockResolvedValue([{ id: "1" }]),
  },
  search_areas: {
    findMany: vi.fn().mockResolvedValue([{ id: "1" }]),
  },
  service_types: {
    findMany: vi.fn().mockResolvedValue([{ id: "1" }]),
  },
  search_area_categories: {
    findMany: vi.fn().mockResolvedValue([]),
  },
  service_type_categories: {
    findMany: vi.fn().mockResolvedValue([]),
  },
  occupation_type_categories: {
    findMany: vi.fn().mockResolvedValue([]),
  },
};

describe("Loader Integration Tests - Salary Sorting", () => {
  it("should sort jobs by salary correctly", async () => {
    const request = new Request("http://test.com/list?sort=salary");
    const context = {
      db: mockDb,
      cloudflare: { env: { ENVIRONMENT: "test" } },
    };

    mockDb.jobs.findMany.mockResolvedValue(mockJobs);

    const response = await loader({ request, context } as any);

    // Verify database was called with correct sorting parameters
    expect(mockDb.jobs.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        orderBy: [
          { salary_min: "desc" },
          { salary_display_type: "desc" },
          { salary_max: "desc" },
          { id: "desc" },
        ],
      })
    );

    const sortedJobs = response.pagingJobs;
    expect(
      sortedJobs.map((j) => ({
        id: j.id,
        min: j.salary_min,
        max: j.salary_max,
        type: j.salary_display_type,
      }))
    ).toEqual([
      { id: "1", min: 300000, max: 400000, type: 2 },
      { id: "2", min: 300000, max: 450000, type: 1 },
      { id: "3", min: 350000, max: 400000, type: 2 },
    ]);
  });

  it("should maintain default sorting when no sort parameter is provided", async () => {
    // Set up request without sort parameter
    const request = new Request("http://test.com/list");
    const context = {
      db: mockDb,
      cloudflare: { env: { ENVIRONMENT: "test" } },
    };

    // Mock jobs with last_update_datetime
    const jobsWithDates = mockJobs.map((job) => ({
      ...job,
      last_update_datetime: new Date(),
    }));
    mockDb.jobs.findMany.mockResolvedValue(jobsWithDates);

    // Call loader
    const response = await loader({ request, context } as any);

    // Verify jobs are returned in original order (by last_update_datetime)
    const unsortedJobs = response.pagingJobs;
    expect(unsortedJobs.map((job) => job.id)).toEqual(["1", "2", "3"]);
  });

  it("should handle empty result set", async () => {
    const request = new Request("http://test.com/list?sort=salary");
    const context = {
      db: mockDb,
      cloudflare: { env: { ENVIRONMENT: "test" } },
    };

    // Mock empty result
    mockDb.jobs.findMany.mockResolvedValue([]);
    mockDb.jobs.count.mockResolvedValue(0);

    const response = await loader({ request, context } as any);

    expect(response.pagingJobs).toHaveLength(0);
    expect(response.jobsCount).toBe(0);
  });

  // Test pagination with salary sort
  it("should handle pagination correctly with salary sort", async () => {
    const request = new Request("http://test.com/list?sort=salary&page=2");
    const context = {
      db: mockDb,
      cloudflare: { env: { ENVIRONMENT: "test" } },
    };

    mockDb.jobs.findMany.mockResolvedValue([mockJobs[2]]);
    mockDb.jobs.count.mockResolvedValue(3);

    const response = await loader({ request, context } as any);

    expect(response.currentPage).toBe(2);
    expect(response.pagingJobs).toHaveLength(1);
    expect(response.jobsCount).toBe(3);
  });
});
