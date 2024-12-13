import { csvFieldDefinitions } from "./fieldDefinitions";
import { ValidationError, ValidationResult } from "./types";

export class CsvValidationService {
  private existingJobIds: Set<string> = new Set();
  private existingJobKeys: Set<string> = new Set();

  constructor(private db: any, private skipDuplicateCheck: boolean = false) {}

  private async loadExistingJobs() {
    if (!this.skipDuplicateCheck) {
      const existingJobIds = await this.db.jobs.findMany({
        select: { job_id: true, job_key: true },
      });

      this.existingJobIds = new Set(existingJobIds.map((job) => job.job_id));
      this.existingJobKeys = new Set(existingJobIds.map((job) => job.job_key));
    }
  }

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

    for (const fieldName of Object.keys(csvFieldDefinitions)) {
      if (!headers.includes(fieldName)) {
        errors.push({
          rowNumber,
          jobId: jobId || "不明",
          message: `CSVに「${fieldName}」カラムが存在しません。`,
        });
      }
    }

    for (const [fieldName, { rules, errorMessage }] of Object.entries(
      csvFieldDefinitions
    )) {
      if (rules?.includes("required")) {
        const value = rowAsObject[fieldName];
        if (
          value === undefined ||
          value === null ||
          String(value).trim() === ""
        ) {
          errors.push({
            rowNumber,
            jobId: jobId || "不明",
            message: errorMessage || `${fieldName}は必須項目です。`,
          });
        }
      }
    }

    // Replaced DB queries with Set check
    if (!this.skipDuplicateCheck) {
      if (jobId && this.existingJobIds.has(jobId)) {
        errors.push({
          rowNumber,
          jobId,
          message: "求人IDが重複しています。",
        });
      }

      const jobKey = rowAsObject["求人キー"]?.trim();
      if (jobKey && this.existingJobKeys.has(jobKey)) {
        errors.push({
          rowNumber,
          jobId: jobId || "不明",
          message: "求人キーが重複しています。",
        });
      }
    }
    return {
      isValid: errors.length === 0,
      errors,
    };
  }

  async validateCsv(rows: string[][]): Promise<ValidationResult> {
    // load existing jobs
    await this.loadExistingJobs();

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
