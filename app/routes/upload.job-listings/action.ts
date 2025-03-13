import type { ActionFunctionArgs } from "@remix-run/cloudflare";
import { parseCSV } from "~/lib/csv/parser";
import { splitCsvText } from "~/lib/csv/converters";
import { CsvValidationService } from "~/lib/csv/validation";
import { createJobs, deleteAllJobs } from "~/lib/csv/database";
import {
  makeNameAndIdList,
  makeIdList,
  createPrefIdAndSpecificSearchAreaId,
} from "~/utils/listHelpers";
import {
  ActionData,
  CsvKeysAndTableColumns,
  JobData,
  JobServiceTypes,
  Connectable,
  Skipped,
} from "~/lib/csv/types";

let skipped: Skipped = [];

export const action = async ({
  request,
  context,
}: ActionFunctionArgs & { context: Env }): Promise<ActionData> => {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File;
    const deleteAll = Boolean(formData.get("deleteAll"));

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

    if (deleteAll) {
      await deleteAllJobs(context);
    }

    const text = await object.text();
    const rows = splitCsvText(text);

    const validationService = new CsvValidationService(context.db, deleteAll);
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
      年間休日: "annual_holiday_count",
      タトゥー: "tattoo_allowed_type",
      髪色: "hair_color_allowed_type",
      髭: "mustache_allowed_type",
      ネイル: "nail_art_allowed_type",
      ピアス: "earring_allowed_type",
      転勤有無: "transfer_required_type",
      未経験者の応募: "is_no_experience_required",
      年収_下限: "annual_income_min",
      年齢不問: "is_age_unrestricted",
      学歴: "academic_background_type",
      オープニングスタッフ: "is_opening_staff_hiring",
      面接回数: "interview_count",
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
        annual_holiday_count: item["annual_holiday_count"] as number,
        tattoo_allowed_type: item["tattoo_allowed_type"] as number,
        hair_color_allowed_type: item["hair_color_allowed_type"] as number,
        mustache_allowed_type: item["mustache_allowed_type"] as number,
        nail_art_allowed_type: item["nail_art_allowed_type"] as number,
        earring_allowed_type: item["earring_allowed_type"] as number,
        transfer_required_type: item["transfer_required_type"] as number,
        is_no_experience_required: item["is_no_experience_required"] as number,
        annual_income_min: item["annual_income_min"] as number,
        is_age_unrestricted: item["is_age_unrestricted"] as number,
        academic_background_type: item["academic_background_type"] as number,
        is_opening_staff_hiring: item["is_opening_staff_hiring"] as number,
        interview_count: item["interview_count"] as number,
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
