import { ValidationError, ValidationResult } from "./types";

export class CsvValidationService {
  constructor(private db: any, private skipDuplicateCheck: boolean = false) {}

  async validateRow(
    rowData: string[],
    rowAsObject: Record<string, any>,
    rowNumber: number,
    headers: string[]
  ): Promise<{
    isValid: boolean;
    errors: ValidationError[];
  }> {
    const errors: ValidationError[] = [];
    const jobId = rowAsObject["求人ID"]?.trim();

    const requiredFields = {
      求人ID: "求人IDの値が空になっています。",
      求人キー: "求人キーの値が空になっています。",
      募集ステータス: "募集ステータスの値が空になっています。",
      企業名などの情報非公開: "企業名などの情報非公開の値が空になっています。",
      ピックアップ求人: "ピックアップ求人の値が空になっています。",
      求人タイトル: "求人タイトルの値が空になっています。",
      取引先名: "取引先の値が空になっています。",
      募集職種: "募集職種の値が空になっています。",
      月給_下限: "月給下限の値が空になっています。",
      "月給の表示形式【編集不要】": "月給の表示形式値が空になっています。",
      "勤務地住所(都道府県)": "勤務地_都道府県IDの値が空になっています。",
      "勤務地住所(市区郡)": "勤務地住所(市区郡)の値が空になっています。",
    };

    // First check if all required columns exist in the CSV
    for (const field of Object.keys(requiredFields)) {
      if (!headers.includes(field)) {
        errors.push({
          rowNumber,
          jobId: jobId || "不明",
          message: `CSVに「${field}」カラムが存在しません。`,
        });
      }
    }

    // Then check for empty values in required fields
    for (const [field, message] of Object.entries(requiredFields)) {
      const value = rowAsObject[field];
      if (
        value === undefined ||
        value === null ||
        String(value).trim() === ""
      ) {
        errors.push({
          rowNumber,
          jobId: jobId || "不明",
          message,
        });
      }
    }

    // Check for duplicate jobId within the database only if we are not truncating
    if (!this.skipDuplicateCheck) {
      if (jobId) {
        const existingJobId = await this.db.jobs.findFirst({
          where: { job_id: jobId },
        });
        if (existingJobId) {
          errors.push({
            rowNumber,
            jobId,
            message: "求人IDが重複しています。",
          });
        }
      }

      // Check for duplicate job key
      const jobKey = rowAsObject["求人キー"]?.trim();
      if (jobKey) {
        const existingJobKey = await this.db.jobs.findFirst({
          where: { job_key: jobKey },
        });
        if (existingJobKey) {
          errors.push({
            rowNumber,
            jobId: jobId || "不明",
            message: "求人キーが重複しています。",
          });
        }
      }
    }
    return {
      isValid: errors.length === 0,
      errors,
    };
  }

  async validateCsv(rows: string[][]): Promise<ValidationResult> {
    if (rows.length < 2) {
      return {
        validRows: [],
        errors: [
          {
            rowNumber: 0,
            jobId: "不明",
            message: "CSVファイルにデータが含まれていません。",
          },
        ],
      };
    }

    const headers = rows[0];
    const errors: ValidationError[] = [];
    const validRows: string[][] = [];

    // Process each row
    for (let i = 1; i < rows.length; i++) {
      const rowData = rows[i];
      const rowAsObject = rowData.reduce(
        (obj: Record<string, string>, value, index) => {
          obj[headers[index]] = value;
          return obj;
        },
        {}
      );

      const validationResult = await this.validateRow(
        rowData,
        rowAsObject,
        i + 1,
        headers
      );

      if (validationResult.isValid) {
        validRows.push(rowData);
      } else {
        errors.push(...validationResult.errors);
      }
    }

    return {
      validRows,
      errors,
    };
  }
}
