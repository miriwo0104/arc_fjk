import { beforeEach, describe, it, vi } from "vitest";
import {
  createJobs,
  deleteAllJobs,
  deleteAllFromTable,
} from "~/lib/csv/database";

describe("Csv database operation", () => {
  let mockDb: {
    jobs: any;
    job_service_types: any;
  };
  let mockContext: {
    db: typeof mockDb;
  };

  beforeEach(() => {
    mockDb = {
      jobs: {
        deleteMany: vi.fn().mockResolvedValue(undefined),
        createMany: vi.fn().mockResolvedValue(undefined),
        findMany: vi.fn().mockResolvedValue([]),
      },
      job_service_types: {
        deleteMany: vi.fn().mockResolvedValue(undefined),
        createMany: vi.fn().mockResolvedValue(undefined),
      },
    };

    mockContext = {
      db: mockDb,
    };
  });

  describe("deleteAllFromTable", () => {
    it("should call deleteMany on the specified table", async () => {
      await deleteAllFromTable(mockContext as any, "jobs");
      expect(mockContext.db.jobs.deleteMany).toHaveBeenCalledWith({});
    });

    it("should handle errors", async () => {
      mockContext.db.jobs.deleteMany.mockRejectedValue(new Error("DB Error"));
      await expect(
        deleteAllFromTable(mockContext as any, "jobs")
      ).rejects.toThrow("DB Error");
    });
  });

  describe("deleteAllJobs", () => {
    it("should delete both jobs and job_service_types tables", async () => {
      await deleteAllJobs(mockContext as any);
      expect(mockContext.db.job_service_types.deleteMany).toHaveBeenCalledWith(
        {}
      );
      expect(mockContext.db.jobs.deleteMany).toHaveBeenCalledWith({});
    });
  });

  describe("createJobs", () => {
    const sampleJobData: JobData[] = [
      {
        job_id: "JOB001",
        job_key: "KEY001",
        last_update_datetime: "2024-01-01T00:00:00Z",
        recruitment_status: 1,
        access_level: 1,
        is_company_not_public: 0,
        is_pickup_job: 1,
        posted_from: "2024-01-01T00:00:00Z",
        posted_until: "2024-12-31T00:00:00Z",
        title: "テストエンジニア",
        company_name: "テスト株式会社",
        salary_min: 300000,
        salary_max: 500000,
        salary_display_type: 1,
        location_city: "渋谷区",
        job_description: "テストの職務内容です",
        holiday_schedule: "土日祝日",
        annual_holiday_count: 120,
        tattoo_allowed_type: "TRUE",
        hair_color_allowed_type: "TRUE",
        mustache_allowed_type: "TRUE",
        nail_art_allowed_type: "FALSE",
        earring_allowed_type: "TRUE",
        transfer_required_type: "無",
        is_no_experience_required: "TRUE",
        annual_income_min: 3600000,
        is_age_unrestricted: "TRUE",
        academic_background_type: "大学",
        is_opening_staff_hiring: "FALSE",
        interview_count: 2,
        created_at: "2024-01-01T00:00:00Z",
        job_service_types: [1, 2], // Service type IDs
        occupation_types: { connect: { id: 1 } },
        prefectures: { connect: { id: 13 } },
        search_areas: { connect: { id: 1 } },
      },
    ];

    const mockCreatedJobs = [
      {
        id: 1, // database id
        job_id: "JOB001",
        job_key: "KEY001",
        last_update_datetime: "2024-01-01T00:00:00Z",
        recruitment_status: 1,
        access_level: 1,
        is_company_not_public: 0,
        is_pickup_job: 1,
        posted_from: "2024-01-01T00:00:00Z",
        posted_until: "2024-12-31T00:00:00Z",
        title: "テストエンジニア",
        company_name: "テスト株式会社",
        salary_min: 300000,
        salary_max: 500000,
        salary_display_type: 1,
        location_city: "渋谷区",
        job_description: "テストの職務内容です",
        holiday_schedule: "土日祝日",
        annual_holiday_count: 120,
        tattoo_allowed_type: "TRUE",
        hair_color_allowed_type: "TRUE",
        mustache_allowed_type: "TRUE",
        nail_art_allowed_type: "FALSE",
        earring_allowed_type: "TRUE",
        transfer_required_type: "無",
        is_no_experience_required: "TRUE",
        annual_income_min: 3600000,
        is_age_unrestricted: "TRUE",
        academic_background_type: "大学",
        is_opening_staff_hiring: "FALSE",
        interview_count: 2,
        created_at: "2024-01-01T00:00:00Z",
        occupation_type_id: 1,
        prefecture_id: 13,
        search_area_id: 1,
      },
    ];

    beforeEach(() => {
      mockContext.db.jobs.findMany.mockResolvedValue(mockCreatedJobs);
    });

    it("should create jobs and related service types", async () => {
      await createJobs(mockContext as any, sampleJobData);

      // Verify jobs were created
      expect(mockContext.db.jobs.createMany).toHaveBeenCalled();
      const createManyCall = mockContext.db.jobs.createMany.mock.calls[0][0];
      expect(createManyCall.data).toHaveLength(1);
      expect(createManyCall.data[0]).toHaveProperty("job_id", "JOB001");
      expect(createManyCall.data[0]).toHaveProperty("occupation_type_id", 1);
      expect(createManyCall.data[0]).toHaveProperty("prefecture_id", 13);
      expect(createManyCall.data[0]).toHaveProperty("search_area_id", 1);

      // Verify job service types were created
      expect(mockContext.db.job_service_types.createMany).toHaveBeenCalled();
      const serviceTypeCall =
        mockContext.db.job_service_types.createMany.mock.calls[0][0];
      expect(serviceTypeCall.data).toHaveLength(2); // Two service types
      expect(serviceTypeCall.data[0]).toHaveProperty("job_id", 1);
      expect(serviceTypeCall.data[0]).toHaveProperty("service_type_id");
    });

    it("should handle jobs without service types", async () => {
      const jobDataWithoutServices = [
        {
          ...sampleJobData[0],
          job_service_types: undefined,
        },
      ];

      await createJobs(mockContext as any, jobDataWithoutServices);

      expect(mockContext.db.jobs.createMany).toHaveBeenCalled();
      expect(
        mockContext.db.job_service_types.createMany
      ).not.toHaveBeenCalled();
    });

    it("should handle database errors during job creation", async () => {
      mockContext.db.jobs.createMany.mockRejectedValue(new Error("DB Error"));

      await expect(
        createJobs(mockContext as any, sampleJobData)
      ).rejects.toThrow("DB Error");
    });

    it("should handle database errors during service type creation", async () => {
      mockContext.db.job_service_types.createMany.mockRejectedValue(
        new Error("DB Error")
      );

      await expect(
        createJobs(mockContext as any, sampleJobData)
      ).rejects.toThrow("DB Error");
    });

    it("should correctly transform related fields", async () => {
      await createJobs(mockContext as any, sampleJobData);

      const createManyCall = mockContext.db.jobs.createMany.mock.calls[0][0];
      const createdJob = createManyCall.data[0];

      // Verify related fields were transformed correctly
      expect(createdJob).not.toHaveProperty("occupation_types");
      expect(createdJob).not.toHaveProperty("prefectures");
      expect(createdJob).not.toHaveProperty("search_areas");
      expect(createdJob).toHaveProperty("occupation_type_id");
      expect(createdJob).toHaveProperty("prefecture_id");
      expect(createdJob).toHaveProperty("search_area_id");
    });
  });
});
