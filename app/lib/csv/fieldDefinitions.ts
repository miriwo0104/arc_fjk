import { CsvFieldDefinitions } from "./types";

export const csvFieldDefinitions: CsvFieldDefinitions = {
  求人ID: {
    column: "job_id",
    rules: ["required", "unique_job_id"],
    errorMessage: "求人IDの値が空になっています。",
  },
  求人キー: {
    column: "job_key",
    rules: ["required", "unique_job_key"],
    errorMessage: "求人キーの値が空になっています。",
  },
  募集ステータス: {
    column: "recruitment_status",
    rules: ["required"],
    errorMessage: "募集ステータスの値が空になっています。",
  },
  企業名などの情報非公開: {
    column: "is_company_not_public",
    rules: ["required"],
    errorMessage: "企業名などの情報非公開の値が空になっています。",
  },
  ピックアップ求人: {
    column: "is_pickup_job",
    rules: ["required"],
    errorMessage: "ピックアップ求人の値が空になっています。",
  },
  求人タイトル: {
    column: "title",
    rules: ["required"],
    errorMessage: "求人タイトルの値が空になっています。",
  },
  取引先名: {
    column: "company_name",
    rules: ["required"],
    errorMessage: "取引先の値が空になっています。",
  },
  募集職種: {
    column: "occupation_types",
    rules: ["required"],
    errorMessage: "募集職種の値が空になっています。",
  },
  月給_下限: {
    column: "salary_min",
    rules: ["required"],
    errorMessage: "月給下限の値が空になっています。",
  },
  "月給の表示形式【編集不要】": {
    column: "salary_display_type",
    rules: ["required"],
    errorMessage: "月給の表示形式値が空になっています。",
  },
  "勤務地住所(都道府県)": {
    column: "prefectures",
    rules: ["required"],
    errorMessage: "勤務地_都道府県IDの値が空になっています。",
  },
  "勤務地住所(市区郡)": {
    column: "location_city",
    rules: ["required"],
    errorMessage: "勤務地住所(市区郡)の値が空になっています。",
  },
  最終更新日: {
    column: "last_update_datetime",
  },
  エフジョブ求人の非公開求人: {
    column: "access_level",
  },
  エフジョブ求人掲載開始日時: {
    column: "posted_from",
  },
  エフジョブ求人掲載終了日時: {
    column: "posted_until",
  },
  職務内容: {
    column: "job_description",
  },
  業態: {
    column: "job_service_types",
  },
  休日休暇: {
    column: "holiday_schedule",
  },
  年間休日: {
    column: "annual_holiday_count",
  },
  タトゥー: {
    column: "tattoo_allowed_type",
  },
  髪色: {
    column: "hair_color_allowed_type",
  },
  髭: {
    column: "mustache_allowed_type",
  },
  ネイル: {
    column: "nail_art_allowed_type",
  },
  ピアス: {
    column: "earring_allowed_type",
  },
  転勤有無: {
    column: "transfer_required_type",
  },
  未経験者の応募: {
    column: "is_no_experience_required",
  },
  年収_下限: {
    column: "annual_income_min",
  },
  年齢不問: {
    column: "is_age_unrestricted",
  },
  学歴: {
    column: "academic_background_type",
  },
  オープニングスタッフ: {
    column: "is_opening_staff_hiring",
  },
  面接回数: {
    column: "interview_count",
  },
};
