import { afterEach, beforeEach, describe, expect, vi } from "vitest";
import { CsvValidationService } from "@lib/csv/validation";

describe("CsvValidationService", () => {
  let mockDb: any;
  let validationService: CsvValidationService;

  beforeEach(() => {
    mockDb = {
      jobs: {
        findFirst: vi.fn().mockReturnValue(null),
      },
    };
    validationService = new CsvValidationService(mockDb);
  });

  describe("validationRow", () => {
    const validHeaders = [
      "求人ID",
      "求人キー",
      "募集ステータス",
      "企業名などの情報非公開",
      "ピックアップ求人",
      "求人タイトル",
      "取引先名",
      "募集職種",
      "月給_下限",
      "月給の表示形式【編集不要】",
      "勤務地住所(都道府県)",
      "勤務地住所(市区郡)",
    ];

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

    const validRowObject = {
      求人ID: "JOB001",
      求人キー: "KEY001",
      募集ステータス: "募集中",
      企業名などの情報非公開: "false",
      ピックアップ求人: "true",
      求人タイトル: "テストエンジニア",
      取引先名: "テスト株式会社",
      募集職種: "エンジニア",
      月給_下限: "300000",
      "月給の表示形式【編集不要】": "範囲表示",
      "勤務地住所(都道府県)": "13",
      "勤務地住所(市区郡)": "渋谷区",
    };

    it("should validate a valid row without errors", async () => {
      validationService = new CsvValidationService(mockDb);
      mockDb.jobs.findFirst.mockReturnValue(null);

      const result = await validationService.validateRow(
        validRowData,
        validRowObject,
        1,
        validHeaders
      );

      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);

      expect(mockDb.jobs.findFirst).toHaveBeenCalledTimes(2);
    });

    it("should detect missing required columns", async () => {
      validationService = new CsvValidationService(mockDb);
      const incompleteHeaders = ["求人ID", "求人キー"];

      const result = await validationService.validateRow(
        validRowData,
        validRowObject,
        1,
        incompleteHeaders
      );

      expect(result.isValid).toBe(false);
      expect(result.errors).toHaveLength(10); // 12 required fields - 2 provided
      expect(result.errors[0].message).toContain("カラムが存在しません");
    });

    it("should detect empty required fields", async () => {
      validationService = new CsvValidationService(mockDb);
      const rowWithEmptyFields = { ...validRowObject, 求人ID: "" };

      const result = await validationService.validateRow(
        validRowData,
        rowWithEmptyFields,
        1,
        validHeaders
      );

      expect(result.isValid).toBe(false);
      expect(result.errors).toHaveLength(1);
      expect(result.errors[0].message).toBe("求人IDの値が空になっています。");
    });

    it("should detect duplicate job ID when not skipping duplicate check", async () => {
      validationService = new CsvValidationService(mockDb, false);
      mockDb.jobs.findFirst.mockResolvedValueOnce({ job_id: "JOB001" });

      const result = await validationService.validateRow(
        validRowData,
        validRowObject,
        1,
        validHeaders
      );

      expect(result.isValid).toBe(false);
      expect(result.errors).toHaveLength(1);
      expect(result.errors[0].message).toBe("求人IDが重複しています。");
    });

    it("should skip duplicate check when configured", async () => {
      validationService = new CsvValidationService(mockDb, true);
      mockDb.jobs.findFirst.mockResolvedValueOnce({ job_id: "JOB001" });

      const result = await validationService.validateRow(
        validRowData,
        validRowObject,
        1,
        validHeaders
      );

      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });
  });

  describe("validateCsv", () => {
    it("should handle empty CSV file", async () => {
      validationService = new CsvValidationService(mockDb);
      const result = await validationService.validateCsv([]);

      expect(result.validRows).toHaveLength(0);
      expect(result.errors).toHaveLength(1);
      expect(result.errors[0].message).toBe(
        "CSVファイルにデータが含まれていません。"
      );
    });

    it("should validate multiple rows correctly", async () => {
      validationService = new CsvValidationService(mockDb);
      mockDb.jobs.findFirst.mockResolvedValue(null);

      const csvData = [
        [
          "求人ID",
          "求人キー",
          "募集ステータス",
          "企業名などの情報非公開",
          "ピックアップ求人",
          "求人タイトル",
          "取引先名",
          "募集職種",
          "月給_下限",
          "月給の表示形式【編集不要】",
          "勤務地住所(都道府県)",
          "勤務地住所(市区郡)",
        ],
        [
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
        ],
        [
          "JOB002",
          "KEY002",
          "募集中",
          "false",
          "true",
          "テストエンジニア2",
          "テスト株式会社2",
          "エンジニア",
          "300000",
          "範囲表示",
          "13",
          "渋谷区",
        ],
      ];

      const result = await validationService.validateCsv(csvData);

      expect(result.validRows).toHaveLength(2);
      expect(result.errors).toHaveLength(0);
    });

    it("should collect all validation errors", async () => {
      validationService = new CsvValidationService(mockDb);
      mockDb.jobs.findFirst.mockResolvedValue(null);

      const csvData = [
        [
          "求人ID",
          "求人キー",
          "募集ステータス",
          "企業名などの情報非公開",
          "ピックアップ求人",
          "求人タイトル",
          "取引先名",
          "募集職種",
          "月給_下限",
          "月給の表示形式【編集不要】",
          "勤務地住所(都道府県)",
          "勤務地住所(市区郡)",
        ],
        [
          "", // Empty job ID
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
        ],
      ];

      const result = await validationService.validateCsv(csvData);

      expect(result.validRows).toHaveLength(0);
      expect(result.errors).toHaveLength(1);
      expect(result.errors[0].message).toBe("求人IDの値が空になっています。");
    });
  });

  afterEach(() => {
    vi.clearAllMocks();
  });
});
