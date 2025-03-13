// parser.test.ts
import { describe, it, expect, beforeEach } from "vitest";
import { parseCSV } from "~/lib/csv/parser";
import { NameAndIdList } from "~/lib/csv/types";

describe("parseCSV", () => {
  // Common test data setup
  let headers: string[];
  let csvKeysAndTableColumns: Record<string, string>;
  let serviceTypeNameAndIdList: NameAndIdList;
  let occupationTypeNameAndIdList: NameAndIdList;
  let twentyThreeWardNameAndIdList: NameAndIdList;
  let specificPrefIdAndSearchAreaId: NameAndIdList;
  let prefectureIdList: number[];

  beforeEach(() => {
    headers = [
      "求人ID",
      "エフジョブ求人に登録",
      "勤務地住所(都道府県)",
      "求人タイトル",
      "取引先名",
      "募集職種",
      "月給_下限",
      "月給_上限",
      "月給の表示形式【編集不要】",
      "業態",
    ];

    csvKeysAndTableColumns = {
      求人ID: "job_id",
      求人タイトル: "title",
      取引先名: "company_name",
      募集職種: "occupation_types",
      月給_下限: "salary_min",
      月給_上限: "salary_max",
      "月給の表示形式【編集不要】": "salary_display_type",
      "勤務地住所(都道府県)": "prefectures",
      業態: "job_service_types",
    };

    serviceTypeNameAndIdList = {
      介護: 1,
      医療: 2,
    };

    occupationTypeNameAndIdList = {
      看護師: 1,
      介護士: 2,
    };

    twentyThreeWardNameAndIdList = {
      渋谷区: 1,
      新宿区: 2,
    };

    specificPrefIdAndSearchAreaId = {
      13: 24, // Tokyo
    };

    prefectureIdList = [13, 14, 15];
  });

  it("should filter out rows where エフジョブ求人に登録 is not true", () => {
    const rows = [
      headers,
      [
        "job1",
        "true",
        "13",
        "Title1",
        "Company1",
        "看護師",
        "200000",
        "300000",
        "範囲表示",
        "介護",
      ],
      [
        "job2",
        "false",
        "13",
        "Title2",
        "Company2",
        "介護士",
        "250000",
        "350000",
        "範囲表示",
        "医療",
      ],
    ];

    const result = parseCSV(
      rows,
      headers,
      ",",
      csvKeysAndTableColumns,
      serviceTypeNameAndIdList,
      occupationTypeNameAndIdList,
      twentyThreeWardNameAndIdList,
      specificPrefIdAndSearchAreaId,
      prefectureIdList
    );

    expect(result).toHaveLength(1);
    expect(result[0].job_id).toBe("job1");
  });

  it("should correctly parse salary fields", () => {
    const rows = [
      headers,
      [
        "job1",
        "true",
        "13",
        "Title1",
        "Company1",
        "看護師",
        "200000",
        "300000",
        "範囲表示",
        "介護",
      ],
    ];

    const result = parseCSV(
      rows,
      headers,
      ",",
      csvKeysAndTableColumns,
      serviceTypeNameAndIdList,
      occupationTypeNameAndIdList,
      twentyThreeWardNameAndIdList,
      specificPrefIdAndSearchAreaId,
      prefectureIdList
    );

    expect(result[0].salary_min).toBe(200000);
    expect(result[0].salary_max).toBe(300000);
    expect(result[0].salary_display_type).toBe(1);
  });

  it("should correctly parse occupation types", () => {
    const rows = [
      headers,
      [
        "job1",
        "true",
        "13",
        "Title1",
        "Company1",
        "看護師",
        "200000",
        "300000",
        "範囲表示",
        "介護",
      ],
    ];

    const result = parseCSV(
      rows,
      headers,
      ",",
      csvKeysAndTableColumns,
      serviceTypeNameAndIdList,
      occupationTypeNameAndIdList,
      twentyThreeWardNameAndIdList,
      specificPrefIdAndSearchAreaId,
      prefectureIdList
    );

    expect(result[0].occupation_types).toEqual({
      connect: { id: 1 },
    });
  });

  it("should handle multiple service types separated by semicolons", () => {
    const rows = [
      headers,
      [
        "job1",
        "true",
        "13",
        "Title1",
        "Company1",
        "看護師",
        "200000",
        "300000",
        "範囲表示",
        "介護;医療",
      ],
    ];

    const result = parseCSV(
      rows,
      headers,
      ",",
      csvKeysAndTableColumns,
      serviceTypeNameAndIdList,
      occupationTypeNameAndIdList,
      twentyThreeWardNameAndIdList,
      specificPrefIdAndSearchAreaId,
      prefectureIdList
    );

    expect(result[0].job_service_types).toEqual([1, 2]);
  });

  it("should handle empty or invalid values gracefully", () => {
    const rows = [headers, ["job1", "true", "13", "", "", "", "", "", "", ""]];

    const result = parseCSV(
      rows,
      headers,
      ",",
      csvKeysAndTableColumns,
      serviceTypeNameAndIdList,
      occupationTypeNameAndIdList,
      twentyThreeWardNameAndIdList,
      specificPrefIdAndSearchAreaId,
      prefectureIdList
    );

    expect(result[0].title).toBe("-");
    expect(result[0].company_name).toBe("-");
  });

  it("should remove surrounding quotes from string values", () => {
    const rows = [
      headers,
      [
        "job1",
        "true",
        "13",
        '"Title1"',
        '"Company1"',
        "看護師",
        "200000",
        "300000",
        "範囲表示",
        "介護",
      ],
    ];

    const result = parseCSV(
      rows,
      headers,
      ",",
      csvKeysAndTableColumns,
      serviceTypeNameAndIdList,
      occupationTypeNameAndIdList,
      twentyThreeWardNameAndIdList,
      specificPrefIdAndSearchAreaId,
      prefectureIdList
    );

    expect(result[0].title).toBe("Title1");
    expect(result[0].company_name).toBe("Company1");
  });

  it("should correctly parse and convert dates to ISO8601", () => {
    headers.push("掲載開始日時");
    csvKeysAndTableColumns["掲載開始日時"] = "posted_from";

    const rows = [
      headers,
      [
        "job1",
        "true",
        "13",
        "Title1",
        "Company1",
        "看護師",
        "200000",
        "300000",
        "範囲表示",
        "介護",
        "2024/01/01 09:00:00",
      ],
    ];

    const result = parseCSV(
      rows,
      headers,
      ",",
      csvKeysAndTableColumns,
      serviceTypeNameAndIdList,
      occupationTypeNameAndIdList,
      twentyThreeWardNameAndIdList,
      specificPrefIdAndSearchAreaId,
      prefectureIdList
    );

    expect(result[0].posted_from).toMatch(
      /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/
    );
  });

  it("should correctly parse appearance-related fields (tattoo, hair color, etc.)", () => {
    headers.push("タトゥー", "髪色", "髭", "ネイル", "ピアス");
    csvKeysAndTableColumns["タトゥー"] = "tattoo_allowed_type";
    csvKeysAndTableColumns["髪色"] = "hair_color_allowed_type";
    csvKeysAndTableColumns["髭"] = "mustache_allowed_type";
    csvKeysAndTableColumns["ネイル"] = "nail_art_allowed_type";
    csvKeysAndTableColumns["ピアス"] = "earring_allowed_type";

    const rows = [
      headers,
      [
        "job1",
        "true",
        "13",
        "Title1",
        "Company1",
        "看護師",
        "200000",
        "300000",
        "範囲表示",
        "介護",
        "true",
        "false",
        "",
        "TRUE",
        "FALSE",
      ],
    ];

    const result = parseCSV(
      rows,
      headers,
      ",",
      csvKeysAndTableColumns,
      serviceTypeNameAndIdList,
      occupationTypeNameAndIdList,
      twentyThreeWardNameAndIdList,
      specificPrefIdAndSearchAreaId,
      prefectureIdList
    );

    expect(result[0].tattoo_allowed_type).toBe(1); // true -> 1
    expect(result[0].hair_color_allowed_type).toBe(2); // false -> 2
    expect(result[0].mustache_allowed_type).toBe(undefined); // empty -> 0
    expect(result[0].nail_art_allowed_type).toBe(1); // TRUE -> 1
    expect(result[0].earring_allowed_type).toBe(2); // FALSE -> 2
  });

  it("should correctly parse boolean fields with special handling", () => {
    headers.push("未経験者の応募", "年齢不問", "オープニングスタッフ");
    csvKeysAndTableColumns["未経験者の応募"] = "is_no_experience_required";
    csvKeysAndTableColumns["年齢不問"] = "is_age_unrestricted";
    csvKeysAndTableColumns["オープニングスタッフ"] = "is_opening_staff_hiring";

    const rows = [
      headers,
      [
        "job1",
        "true",
        "13",
        "Title1",
        "Company1",
        "看護師",
        "200000",
        "300000",
        "範囲表示",
        "介護",
        "true",
        "false",
        "",
      ],
    ];

    const result = parseCSV(
      rows,
      headers,
      ",",
      csvKeysAndTableColumns,
      serviceTypeNameAndIdList,
      occupationTypeNameAndIdList,
      twentyThreeWardNameAndIdList,
      specificPrefIdAndSearchAreaId,
      prefectureIdList
    );

    expect(result[0].is_no_experience_required).toBe(1); // true -> 1
    expect(result[0].is_age_unrestricted).toBe(2); // false -> 2
    expect(result[0].is_opening_staff_hiring).toBe(undefined); // 空文字列はそのまま
  });

  it("should correctly parse numeric fields", () => {
    headers.push("年間休日", "年収_下限", "面接回数");
    csvKeysAndTableColumns["年間休日"] = "annual_holiday_count";
    csvKeysAndTableColumns["年収_下限"] = "annual_income_min";
    csvKeysAndTableColumns["面接回数"] = "interview_count";

    const rows = [
      headers,
      [
        "job1",
        "true",
        "13",
        "Title1",
        "Company1",
        "看護師",
        "200000",
        "300000",
        "範囲表示",
        "介護",
        "120",
        "4000000",
        "2",
      ],
    ];

    const result = parseCSV(
      rows,
      headers,
      ",",
      csvKeysAndTableColumns,
      serviceTypeNameAndIdList,
      occupationTypeNameAndIdList,
      twentyThreeWardNameAndIdList,
      specificPrefIdAndSearchAreaId,
      prefectureIdList
    );

    expect(result[0].annual_holiday_count).toBe(120);
    expect(result[0].annual_income_min).toBe(4000000);
    expect(result[0].interview_count).toBe(2);
  });

  it("should correctly parse transfer_required_type field", () => {
    headers.push("転勤有無");
    csvKeysAndTableColumns["転勤有無"] = "transfer_required_type";

    const rows = [
      headers,
      [
        "job1",
        "true",
        "13",
        "Title1",
        "Company1",
        "看護師",
        "200000",
        "300000",
        "範囲表示",
        "介護",
        "有",
      ],
    ];

    const result = parseCSV(
      rows,
      headers,
      ",",
      csvKeysAndTableColumns,
      serviceTypeNameAndIdList,
      occupationTypeNameAndIdList,
      twentyThreeWardNameAndIdList,
      specificPrefIdAndSearchAreaId,
      prefectureIdList
    );

    expect(result[0].transfer_required_type).toBe(1); // 有 -> 1
  });

  it("should correctly parse academic_background_type field", () => {
    headers.push("学歴");
    csvKeysAndTableColumns["学歴"] = "academic_background_type";

    const rows = [
      headers,
      [
        "job1",
        "true",
        "13",
        "Title1",
        "Company1",
        "看護師",
        "200000",
        "300000",
        "範囲表示",
        "介護",
        "大学",
      ],
    ];

    const result = parseCSV(
      rows,
      headers,
      ",",
      csvKeysAndTableColumns,
      serviceTypeNameAndIdList,
      occupationTypeNameAndIdList,
      twentyThreeWardNameAndIdList,
      specificPrefIdAndSearchAreaId,
      prefectureIdList
    );

    expect(result[0].academic_background_type).toBe(2); // 大学 -> 2
  });
  
});
