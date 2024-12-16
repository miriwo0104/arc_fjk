import { afterEach, beforeEach, describe, expect, vi } from "vitest";
import { CsvValidationService } from "@lib/csv/validation";
import { csvFieldDefinitions } from "~/lib/csv/fieldDefinitions";

describe("CsvValidationService", () => {
  let mockDb: any;
  let validationService: CsvValidationService;
  const validHeaders = Object.keys(csvFieldDefinitions);
  const validRowData = [
    "JOB001",
    "KEY001",
    "募集中",
    "false",
    "true",
    "テストエンジニア",
    "テスト株式会社",
    "エンジニア",
    "300000",
    "範囲表示",
    "13",
    "渋谷区",
  ];

  const validRowObject = validHeaders.reduce((obj, header, index) => {
    obj[header] = validRowData[index];
    return obj;
  }, {});

  beforeEach(() => {
    mockDb = {
      jobs: {
        findMany: vi.fn().mockResolvedValue([]),
      },
    };
    validationService = new CsvValidationService(mockDb);
  });

  describe("validationRow", () => {
    it("should validate a valid row without errors", async () => {
      await validationService["loadExistingJobs"]();

      const result = await validationService.validateRow(
        validRowData,
        validRowObject,
        1
      );

      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
      expect(mockDb.jobs.findMany).toHaveBeenCalledWith({
        select: { job_id: true, job_key: true },
      });
    });

    it("should detect empty required fields", async () => {
      const rowWithEmptyFields = { ...validRowObject };
      rowWithEmptyFields["求人ID"] = "";

      const result = await validationService.validateRow(
        validRowData,
        rowWithEmptyFields,
        1
      );

      expect(result.isValid).toBe(false);
      expect(result.errors).toHaveLength(1);
      expect(result.errors[0].message).toBe(
        csvFieldDefinitions["求人ID"].errorMessage
      );
    });

    it("should detect duplicate job IDs and keys", async () => {
      mockDb.jobs.findMany.mockResolvedValueOnce([
        { job_id: "JOB001", job_key: "KEY001" },
      ]);

      await validationService["loadExistingJobs"]();

      const result = await validationService.validateRow(
        validRowData,
        validRowObject,
        1
      );

      expect(result.isValid).toBe(false);
      expect(result.errors).toHaveLength(2);
      expect(result.errors[0].message).toBe("求人IDが重複しています。");
      expect(result.errors[1].message).toBe("求人キーが重複しています。");
    });

    it("should skip duplicate checks when configured", async () => {
      validationService = new CsvValidationService(mockDb, true);
      mockDb.jobs.findMany.mockResolvedValueOnce([
        { job_id: "JOB001", job_key: "KEY001" },
      ]);

      const result = await validationService.validateRow(
        validRowData,
        validRowObject,
        1
      );

      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
      expect(mockDb.jobs.findMany).not.toHaveBeenCalled();
    });
  });

  describe("validateCsv", () => {
    it("should handle empty CSV file", async () => {
      const result = await validationService.validateCsv([]);

      expect(result.validRows).toHaveLength(0);
      expect(result.errors).toHaveLength(1);
      expect(result.errors[0].message).toBe(
        "CSVファイルにデータが含まれていません。"
      );
    });

    it("should detect missing required columns", async () => {
      const incompleteHeaders = validHeaders.slice(0, 2);
      const csvData = [incompleteHeaders, validRowData];

      const result = await validationService.validateCsv(csvData);

      expect(result.validRows).toHaveLength(0);
      expect(result.errors).toHaveLength(validHeaders.length - 2);
      expect(result.errors[0].message).toContain("カラムが存在しません");
    });

    it("should validate multiple rows correctly", async () => {
      const csvData = [
        validHeaders,
        validRowData,
        validRowData.map((value) => value.replace("001", "002")),
      ];

      const result = await validationService.validateCsv(csvData);

      expect(result.validRows).toHaveLength(2);
      expect(result.errors).toHaveLength(0);
    });

    it("should detect duplicate job IDs within CSV file", async () => {
      const duplicateRow = [...validRowData];
      const csvData = [validHeaders, validRowData, duplicateRow];

      const result = await validationService.validateCsv(csvData);

      expect(result.validRows).toHaveLength(1);
      expect(result.errors).toHaveLength(2);
      expect(result.errors[0].message).toBe(
        "求人IDがCSVファイル内で重複しています。"
      );
      expect(result.errors[1].message).toBe(
        "求人キーがCSVファイル内で重複しています。"
      );
    });

    it("should detect duplicate job keys with different job IDs", async () => {
      const rowWithDuplicateKey = [...validRowData];
      rowWithDuplicateKey[0] = "JOB002"; // Different job ID
      // but same job key as first row

      const csvData = [validHeaders, validRowData, rowWithDuplicateKey];

      const result = await validationService.validateCsv(csvData);

      expect(result.validRows).toHaveLength(1);
      expect(result.errors).toHaveLength(1);
      expect(result.errors[0].message).toBe(
        "求人キーがCSVファイル内で重複しています。"
      );
    });
  });

  it("should collect all validation errors", async () => {
    const invalidRow = [...validRowData];
    invalidRow[0] = ""; // Empty job ID

    const csvData = [validHeaders, invalidRow];

    const result = await validationService.validateCsv(csvData);

    expect(result.validRows).toHaveLength(0);
    expect(result.errors).toHaveLength(1);
    expect(result.errors[0].message).toBe(
      csvFieldDefinitions["求人ID"].errorMessage
    );
  });
});

afterEach(() => {
  vi.clearAllMocks();
});
