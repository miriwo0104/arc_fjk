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
});
