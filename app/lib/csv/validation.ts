import { csvFieldDefinitions } from "./fieldDefinitions";
import { ValidationError, ValidationResult } from "./types";

export class CsvValidationService {
  private existingJobIds: Set<string> = new Set();
  private existingJobKeys: Set<string> = new Set();
  private seenJobKeys: Set<string> = new Set();
  private seenJobIds: Set<string> = new Set();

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

  private validateHeaders(headers: string[]): ValidationError[] {
    const errors: ValidationError[] = [];

    for (const fieldName of Object.keys(csvFieldDefinitions)) {
      if (!headers.includes(fieldName)) {
        errors.push({
          rowNumber: 0,
          jobId: "不明",
          message: `CSVに「${fieldName}」カラムが存在しません。`,
        });
      }
    }
    return errors;
  }

  private validationRules = {
    required: (value: any, fieldName: string): ValidationError | null => {
      if (
        value === undefined ||
        value === null ||
        String(value).trim() === ""
      ) {
        return {
          rowNumber: 0,
          jobId: "不明",
          message: `${fieldName}の値が空になっています。`,
        };
      }
      return null;
    },
    unique_job_id: (value: string): ValidationError | null => {
      if (!this.skipDuplicateCheck && this.existingJobIds.has(value)) {
        return {
          rowNumber: 0,
          jobId: value,
          message: "求人IDが重複しています。",
        };
      }
      return null;
    },
    unique_job_key: (value: string): ValidationError | null => {
      if (!this.skipDuplicateCheck && this.existingJobKeys.has(value)) {
        return {
          rowNumber: 0,
          jobId: "不明",
          message: "求人キーが重複しています。",
        };
      }
      return null;
    },
  };

  async validateRow(
    rowData: string[],
    rowAsObject: Record<string, any>,
    rowNumber: number
  ): Promise<{
    isValid: boolean;
    errors: ValidationError[];
  }> {
    const errors: ValidationError[] = [];
    const jobId = rowAsObject["求人ID"]?.trim();
    const jobKey = rowAsObject["求人キー"]?.trim();

    // Check for duplicates within current CSV
    if (jobId && this.seenJobIds.has(jobId)) {
      errors.push({
        rowNumber,
        jobId,
        message: "求人IDがCSVファイル内で重複しています。",
      });
    } else if (jobId) {
      this.seenJobIds.add(jobId);
    }

    if (jobKey && this.seenJobKeys.has(jobKey)) {
      errors.push({
        rowNumber,
        jobId: jobId || "不明",
        message: "求人キーがCSVファイル内で重複しています。",
      });
    } else if (jobKey) {
      this.seenJobKeys.add(jobKey);
    }

    for (const [fieldName, definition] of Object.entries(csvFieldDefinitions)) {
      const value = rowAsObject[fieldName];

      for (const rule of definition.rules || []) {
        const validationFn = this.validationRules[rule];
        const error = validationFn(value, fieldName);
        if (error) {
          error.rowNumber = rowNumber;
          if (fieldName === "求人ID") {
            error.jobId = value || "不明";
          } else {
            error.jobId = jobId || "不明";
          }
          errors.push(error);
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

    // Validate headers first
    const headerErrors = this.validateHeaders(headers);
    if (headerErrors.length > 0) {
      return {
        validRows: [],
        errors: headerErrors,
      };
    }

    // load existing jobs
    await this.loadExistingJobs();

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
        i + 1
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
