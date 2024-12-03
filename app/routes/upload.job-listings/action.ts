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
} from "~/lib/csv/types";

let skipped: Skipped = [];

export const action = async ({
  request,
  context,
}: ActionFunctionArgs & { context: Env }): Promise<ActionData> => {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File; // File型にキャスト
    const truncate = formData.get("truncate") === "on";

    if (!file) {
      return {
        success: false,
        data: "Invalid file",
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

    //R2からファイルを保存
    const object = await context.cloudflare.env.BUCKET.get(file.name);

    if (!object) {
      return {
        success: false,
        data: "File not found in R2",
        stack: "",
      };
    }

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

    //csvキーとjobテーブルのカラムの対応リスト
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

    const text = await object.text();

    const rows = splitCsvText(text);
    // return json(rows)
    // 最初の行をヘッダーとして分割
    const delimiter = ",";
    const headers = rows[0];
    skipped = [];
    const parsedDataRaw = parseCSV(
      rows,
      headers,
      delimiter,
      csvKeysAndTableColumns,
      serviceTypeNameAndIdList,
      occupationTypeNameAndIdList,
      twentyThreeWardNameAndIdList,
      specificPrefIdAndSearchAreaId,
      prefectureIdList
    );

    // マッピング
    const parsedData: JobData[] = parsedDataRaw.map((item) => ({
      // NOTE: 本当はアサーション使いたくないんだけどね。。。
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

    if (truncate) {
      //データを空にしてから保存
      await truncateJobs(context);
    }
    await createJobs(context, parsedData);

    return {
      success: true,
      data: {
        parsedData: parsedData,
        skipped: skipped,
      },
    };
  } catch (e) {
    const error = e as Error;
    return {
      success: false,
      data: error.message,
      stack: error.stack,
    };
  }

  // return json(parsedData.length+ '件のデータが保存されました。');
};
