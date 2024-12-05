import type { ActionFunctionArgs } from "@remix-run/cloudflare";
import { parseCSV } from "~/lib/csv/parser";
import { createJobs, truncateJobs } from "~/lib/csv/database";
import {
  makeNameAndIdList,
  makeIdList,
  createPrefIdAndSpecificSearchAreaId,
} from "~/utils/listHelpers";
import { splitCsvText } from "~/lib/csv/converters";
import {
  ActionData,
  CsvKeysAndTableColumns,
  JobData,
  JobServiceTypes,
  Connectable,
  Skipped,
  ValidationError,
} from "~/lib/csv/types";

interface ValidationResult {
  validRows: string[][];
  errors: ValidationError[];
}

class CsvValidationService {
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

let skipped: Skipped = [];

export const action = async ({
  request,
  context,
}: ActionFunctionArgs & { context: Env }): Promise<ActionData> => {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File;
    const truncate = formData.get("truncate") === "on";

    if (!file) {
      return {
        success: false,
        data: [
          {
            rowNumber: 0,
            jobId: "不明",
            message: "ファイルを選択してください。",
          },
        ],
        isValidationError: true,
        stack: "",
      };
    }

    const buffer = await file.arrayBuffer();

    // R2にファイルを保存 (Workers API)
    await context.cloudflare.env.BUCKET.put(file.name, buffer, {
      httpMetadata: {
        contentType: file.type,
      },
    });

    const object = await context.cloudflare.env.BUCKET.get(file.name);

    if (!object) {
      return {
        success: false,
        data: [
          {
            rowNumber: 0,
            jobId: "不明",
            message: "ファイルが見つかりませんでした。",
          },
        ],
        isValidationError: true,
        stack: "",
      };
    }

    if (truncate) {
      await truncateJobs(context);
    }

    const text = await object.text();
    const rows = splitCsvText(text);

    const validationService = new CsvValidationService(context.db);
    const { validRows, errors } = await validationService.validateCsv(rows);

    //選べる職種、業種、エリアなどをキー:name,値:idの形で抽出
    const serviceTypes = await context.db.service_types.findMany();
    const occupationTypes = await context.db.occupation_types.findMany();
    const searchAreas = await context.db.search_areas.findMany();
    const prefectures = await context.db.prefectures.findMany();
    const serviceTypeNameAndIdList = makeNameAndIdList(serviceTypes);
    const occupationTypeNameAndIdList = makeNameAndIdList(occupationTypes);
    const twentyThreeWardNameAndIdList = makeNameAndIdList(
      searchAreas.filter((item) => item.id >= 1 && item.id <= 23)
    );
    const specificPrefectureIdList = makeIdList(
      searchAreas.filter((item) => item.id >= 25 && item.id <= 30)
    );
    const specificPrefIdAndSearchAreaId = createPrefIdAndSpecificSearchAreaId(
      searchAreas,
      prefectures,
      specificPrefectureIdList
    );
    const prefectureIdList = makeIdList(prefectures);

    const csvKeysAndTableColumns: CsvKeysAndTableColumns = {
      求人ID: "job_id",
      求人キー: "job_key",
      最終更新日: "last_update_datetime",
      募集ステータス: "recruitment_status",
      エフジョブ求人の非公開求人: "access_level",
      企業名などの情報非公開: "is_company_not_public",
      ピックアップ求人: "is_pickup_job",
      エフジョブ求人掲載開始日時: "posted_from",
      エフジョブ求人掲載終了日時: "posted_until",
      求人タイトル: "title",
      取引先名: "company_name",
      募集職種: "occupation_types",
      月給_下限: "salary_min",
      月給_上限: "salary_max",
      "月給の表示形式【編集不要】": "salary_display_type",
      "勤務地住所(都道府県)": "prefectures",
      "勤務地住所(市区郡)": "location_city",
      職務内容: "job_description",
      業態: "job_service_types",
      休日休暇: "holiday_schedule",
    };

    if (validRows.length > 0) {
      const rowsWithHeader = [rows[0], ...validRows];
      skipped = [];

      const parsedDataRaw = parseCSV(
        rowsWithHeader,
        rows[0],
        ",",
        csvKeysAndTableColumns,
        serviceTypeNameAndIdList,
        occupationTypeNameAndIdList,
        twentyThreeWardNameAndIdList,
        specificPrefIdAndSearchAreaId,
        prefectureIdList
      );

      const parsedData: JobData[] = parsedDataRaw.map((item) => ({
        job_id: item["job_id"] as string,
        job_key: item["job_key"] as string,
        last_update_datetime: item["last_update_datetime"] as string,
        recruitment_status: item["recruitment_status"] as number,
        access_level: item["access_level"] as number,
        is_company_not_public: item["is_company_not_public"] as number,
        is_pickup_job: item["is_pickup_job"] as number,
        posted_from: item["posted_from"] as string,
        posted_until: item["posted_until"] as string,
        title: item["title"] as string,
        company_name: item["company_name"] as string,
        salary_min: item["salary_min"] as number,
        salary_max: item["salary_max"] as number,
        salary_display_type: item["salary_display_type"] as number,
        location_city: item["location_city"] as string,
        job_description: item["job_description"] as string,
        holiday_schedule: item["holiday_schedule"] as string,
        created_at: item["created_at"] as string,
        job_service_types: item["job_service_types"] as JobServiceTypes,
        occupation_types: item["occupation_types"] as Connectable,
        search_areas: item["search_areas"] as Connectable,
        prefectures: item["prefectures"] as Connectable,
      }));

      try {
        await createJobs(context, parsedData);

        return {
          success: true,
          data: {
            parsedData: parsedData,
            skipped: skipped,
            validationErrors: errors,
          },
        };
      } catch (dbError) {
        return {
          success: false,
          data: [
            {
              rowNumber: 0,
              jobId: "",
              message: "データの保存中にエラーが発生しました。",
            },
          ],
          isValidationError: true,
          stack: "",
        };
      }
    } else if (errors.length > 0) {
      return {
        success: false,
        data: errors,
        isValidationError: true,
        stack: "",
      };
    }

    return {
      success: false,
      data: [
        {
          rowNumber: 0,
          jobId: "不明",
          message: "有効なデータが見つかりませんでした。",
        },
      ],
      isValidationError: true,
      stack: "",
    };
  } catch (e) {
    return {
      success: false,
      data: [
        {
          rowNumber: 0,
          jobId: "不明",
          message: "CSVファイルの処理中にエラーが発生しました。",
        },
      ],
      isValidationError: true,
      stack: "",
    };
  }
};
