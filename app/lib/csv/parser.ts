import {
  convertStringBooleanToNumber,
  convertToISO8601,
  isNumberBoolean,
  splitCsvText,
} from "./converters";
import {
  removeSurroundingQuotes,
  determineLocationAreaId,
} from "./fieldProcessors";
import type {
  NameAndIdList,
  CsvKeysAndTableColumns,
  Connectable,
  Skipped,
} from "./types";

let skipped: Skipped = [];

export function parseCSV(
  rows: string[][],
  headers: string[],
  delimiter: string,
  csvKeysAndTableColumns: CsvKeysAndTableColumns,
  serviceTypeNameAndIdList: NameAndIdList,
  occupationTypeNameAndIdList: NameAndIdList,
  twentyThreeWardNameAndIdList: NameAndIdList,
  specificPrefIdAndSearchAreaId: NameAndIdList,
  prefectureIdList: Array<number>
) {
  const prefectureIndex = headers.indexOf("勤務地住所(都道府県)");
  const jobIdIndex = headers.indexOf("求人ID");
  const registerToFjob = headers.indexOf("エフジョブ求人に登録");

  return rows
    .slice(1)
    .filter((row) => {
      const registerToFjobValue = convertStringBooleanToNumber(
        row[registerToFjob]
      );
      if (registerToFjobValue !== 1) {
        skipped.push(row[jobIdIndex]);
      }
      return registerToFjobValue === 1; // true の行のみ残す
    })
    .map((row: string[]) => {
      const values: (string | number)[] = row; // split by delimiter directly
      // Create a dictionary using headers and values
      const obj: { [key: string]: string | number | number[] | Connectable } =
        {};

      for (let i = 0; i < headers.length; i++) {
        headers[i] = headers[i].trim();
        if (csvKeysAndTableColumns[headers[i]]) {
          const columnName = csvKeysAndTableColumns[headers[i]];
          if (
            !values[i] &&
            !(
              columnName === "title" ||
              columnName === "company_name" ||
              columnName === "location_city"
            )
          ) {
            continue; // 次のループへ
          }

          if (values[i]) {
            values[i] = convertStringBooleanToNumber(values[i] as string);
          }
          const prefectureId = Number(values[prefectureIndex]);
          let trimmedValue: string | undefined;
          switch (columnName) {
            case "title":
            case "company_name":
              try {
                if (!values[i]) {
                  values[i] = "-";
                }
                obj[columnName] = removeSurroundingQuotes(
                  values[i] as string
                ).trim();
              } catch (e) {
                obj[columnName] = "-";
              }
              break;
            case "is_company_not_public":
            case "is_pickup_job": {
              const isBoolean = isNumberBoolean(values[i]);
              if (isBoolean) {
                obj[columnName] = Number(values[i]);
              }
              break;
            }
            case "salary_min":
            case "salary_max":
            case "annual_income_min":
            case "annual_holiday_count":
            case "interview_count":
              try {
                values[i] = removeSurroundingQuotes(values[i] as string).trim();
                const numberValue = Number(values[i]);
                if (!Number.isNaN(numberValue)) {
                  obj[columnName] = numberValue;
                }
              } catch (e) {
                const error = e as Error;
                console.error(
                  `Error processing value at index ${i}:`,
                  error.message
                );
              }
              break;
            case "salary_display_type": {
              const salaryDisplayYypeMap: NameAndIdList = {
                範囲表示: 1,
                最低額表示: 2,
              };
              if (salaryDisplayYypeMap[values[i]]) {
                obj[columnName] = salaryDisplayYypeMap[values[i]];
              }
              break;
            }
            case "recruitment_status": {
              const recruitmentStatusMap: NameAndIdList = {
                募集中: 1,
                緊急募集: 2,
              };
              if (recruitmentStatusMap[values[i]]) {
                obj[columnName] = recruitmentStatusMap[values[i]];
              }
              break;
            }
            case "transfer_required_type": {
              const transferRequiredTypeMap: NameAndIdList = {
                有: 1,
                無: 2,
              };
              if (transferRequiredTypeMap[values[i]]) {
                obj[columnName] = transferRequiredTypeMap[values[i]];
              }
              break;
            }
            case "academic_background_type": {
              const academicBackgroundTypeMap: NameAndIdList = {
                "大学院（MBA含む）": 1,
                "大学": 2,
                "短期大学": 3,
                "高等専門学校": 4,
                "専門学校": 5,
                "高校": 6,
                "中学校": 7,
                "その他": 8,
                "不問": 9,
              };
              if (academicBackgroundTypeMap[values[i]]) {
                obj[columnName] = academicBackgroundTypeMap[values[i]];
              }
              break;
            }
            case "posted_from":
            case "posted_until":
            case "last_update_datetime":
              try {
                const value: string = values[i] as string;
                obj[columnName] = convertToISO8601(value.trim());
              } catch (e) {
                const error = e as Error;
                console.error(
                  `Error processing value at index ${i}:`,
                  error.message
                );
              }
              break;
            case "access_level": {
              try {
                const accessLevelRaw = Number(values[i]);
                let accessLevel = null;
                switch (accessLevelRaw) {
                  case 1:
                    accessLevel = 2;
                    break;
                  case 0:
                    accessLevel = 1;
                    break;
                }
                if (accessLevel) {
                  obj[columnName] = accessLevel;
                }
              } catch (e) {
                const error = e as Error;
                console.error(
                  `Error processing value at index ${i}:`,
                  error.message
                );
              }
              break;
            }
            case "tattoo_allowed_type":
            case "hair_color_allowed_type":
            case "mustache_allowed_type":
            case "nail_art_allowed_type":
            case "earring_allowed_type": {
              try {
                const convertedNumber = Number(values[i]);
                let value = null;
                switch (convertedNumber) {
                  case 1: // TRUE
                    value = 1;
                    break;
                  case 0: // FALSE
                    value = 2;
                    break;
                  default:
                    value = 0;
                    break;
                }
                obj[columnName] = value;
              } catch (e) {
                const error = e as Error;
                console.error(
                  `Error processing value at index ${i}:`,
                  error.message
                );
              }
              break;
            }
            case "is_no_experience_required":
            case "is_age_unrestricted":
            case "is_opening_staff_hiring": {
              try {
                const convertedNumber = Number(values[i]);
                let value = null;
                switch (convertedNumber) {
                  case 1: // TRUE
                    value = 1;
                    break;
                  case 0: // FALSE
                    value = 2;
                    break;
                  default:
                    value = "";
                    break;
                }
                obj[columnName] = value;
              } catch (e) {
                const error = e as Error;
                console.error(
                  `Error processing value at index ${i}:`,
                  error.message
                );
              }
              break;
            }
            case "job_service_types":
              try {
                const value: string = values[i] as string;
                const serviceTypeIds = value
                  .split(";")
                  .map((s: string) => s.trim())
                  .filter((s: string) => s !== "")
                  .map((s: string) => serviceTypeNameAndIdList[s])
                  .filter(
                    (id: number | undefined) => id !== undefined
                  ) as number[]; // idの型を明示
                // 型指定するために一旦定数に格納
                const serviceTypeIdsForDeduplicated: number[] = Array.from(
                  new Set(serviceTypeIds)
                );
                obj[columnName] = serviceTypeIdsForDeduplicated;
              } catch (e) {
                const error = e as Error;
                console.error(
                  `Error processing value at index ${i}:`,
                  error.message
                );
              }
              break;
            case "occupation_types": {
              try {
                const value: string = values[i] as string;
                trimmedValue = value?.trim(); // values[i] が undefined の場合も考慮
                const occupationTypeId =
                  occupationTypeNameAndIdList[trimmedValue];
                if (occupationTypeId) {
                  // 値が存在する場合のみ代入
                  obj[columnName] = {
                    connect: { id: occupationTypeId },
                  };
                }
              } catch (e) {
                const error = e as Error;
                console.error(
                  `Error processing value at index ${i}:`,
                  error.message
                );
              }
              break;
            }
            case "prefectures": {
              try {
                const prefectureId = Number(values[i]);
                if (prefectureIdList.includes(prefectureId)) {
                  // 値が存在する場合のみ代入
                  obj[columnName] = {
                    connect: { id: prefectureId },
                  };
                }
              } catch (e) {
                const error = e as Error;
                console.error(
                  `Error processing value at index ${i}:`,
                  error.message
                );
              }
              break;
            }
            case "location_city": {
              try {
                const value: string = values[i] as string;
                const searchAreaId = determineLocationAreaId(
                  removeSurroundingQuotes(value.trim()).trim(),
                  prefectureId,
                  twentyThreeWardNameAndIdList,
                  specificPrefIdAndSearchAreaId,
                  prefectureIdList
                );
                if (searchAreaId) {
                  obj["search_areas"] = {
                    connect: { id: searchAreaId },
                  };
                }
              } catch (e) {
                const error = e as Error;
                console.error(
                  `Error processing value at index ${i}:`,
                  error.message
                );
              }
              if (values[i]) {
                const value: string = values[i] as string;
                obj[columnName] = removeSurroundingQuotes(value.trim()).trim();
              }
              break;
            }
            case "holiday_schedule":
            case "job_description": {
              if (typeof values[i] === "string") {
                const value: string = values[i] as string;
                obj[columnName] = removeSurroundingQuotes(value).trim();
              }
              break;
            }
            default:
              if (typeof values[i] === "string") {
                const value: string = values[i] as string;
                values[i] = value.trim();
              }
              obj[columnName] = values[i];
              break;
          }
        }
      }
      return obj;
    });
}
