// app/routes/upload.job-listings.tsx
import { Form, useActionData, useNavigation } from '@remix-run/react';
import type { ActionFunctionArgs } from '@remix-run/cloudflare';
import { useState } from 'react';
import DotFlashing from '../components/DotFlashing';
import '../styles/loader.css';

type Skipped = string[];

type ActionSuccessData = {
  success: true;
  data: {
    parsedData: JobData[];
    skipped: Skipped;
  };
};
type ActionErrorData = {
  success: false;
  data: string;
  stack: string | undefined;
};
type ActionData = ActionSuccessData | ActionErrorData;

type CsvKeysAndTableColumns = Record<string, string>;
type NameAndIdList = Record<string, number>;
type Connectable = { connect: { id: number } };

type JobServiceTypes = number[];

type JobServiceTypesData = {
  job_id: string;
  service_type_id: number;
};

interface BaseJobFields {
  job_id: string;
  job_key: string;
  last_update_datetime?: string; // ISO 8601形式
  recruitment_status?: number;
  access_level?: number;
  is_company_not_public?: number; // SQLiteのBOOLEANはINTEGERとして扱われます
  is_pickup_job?: number; // SQLiteのBOOLEANはINTEGERとして扱われます
  posted_from?: string; // ISO 8601形式
  posted_until?: string; // ISO 8601形式
  title: string;
  company_name: string;
  salary_min?: number;
  salary_max?: number;
  salary_display_type?: number;
  location_city?: string;
  job_description?: string;
  holiday_schedule?: string; // 追加
  created_at?: string; // 省略可能 (DEFAULT CURRENT_TIMESTAMPのため)
}

interface JobData extends BaseJobFields {
  job_service_types?: JobServiceTypes;
  occupation_types?: Connectable;
  search_areas?: Connectable;
  prefectures?: Connectable;
}

interface JobFields extends BaseJobFields {
  occupation_type_id?: number;
  prefecture_id?: number;
  search_area_id?: number;
}

interface Prefecture {
  id: number;
  name: string;
}

interface SearchArea {
  id: number;
  name: string;
  display_order: number;
  search_area_category_id: number;
}

let skipped: Skipped = [];

export default function Upload() {
  const [file, setFile] = useState<File | null>(null);
  const actionData = useActionData<ActionData>();
  const transition = useNavigation();
  const isSubmitting = transition.state === 'submitting';

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-3xl font-bold mb-4 text-center">
        <span className="pb-1">エフジョブ</span>
        <br />
        <span className="">求人リストのCSVアップロード</span>
      </h1>
      <Form
        method="post"
        encType="multipart/form-data"
        className="flex flex-col items-center space-y-4 w-full md:w-1/2"
        data-discover="true"
      >
        <label
          htmlFor="file"
          className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded cursor-pointer w-40 flex items-center justify-center"
        >
          ファイルを選択
          <input
            id="file"
            type="file"
            name="file"
            accept=".csv"
            onChange={handleFileChange}
            className="hidden"
          />
        </label>
        <button
          type="submit"
          className={`bg-orange-500 text-white font-bold py-2 px-4 rounded w-40 h-10 flex items-center justify-center ${
            isSubmitting ? 'cursor-not-allowed' : 'hover:bg-orange-600'
          }`}
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <div className="loader ease-linear rounded-full border-4 border-t-4 border-white h-6 w-6"></div>
          ) : (
            'アップロード'
          )}
        </button>
        <label className="flex items-center space-x-2">
          <input type="checkbox" name="truncate" className="form-checkbox" />
          <span>求人リストを空にしてから、データを入れる</span>
        </label>
        <p className="flex items-center space-x-2">
          ※エフジョブ求人に登録にtrueが入っていない行はインポートされません
        </p>
      </Form>
      <div className="relative mt-4 w-full md:w-1/2">
        <div className="h-16 flex items-center justify-center">
          {file && (
            <div className="text-center">
              <h2 className="text-xl font-bold">選択されたファイル:</h2>
              <p>{file.name}</p>
            </div>
          )}
        </div>
        <div className="h-16 flex items-center justify-center">
          {isSubmitting && (
            <div className="text-center">
              <p>
                アップロード中です。少々時間がかかることがあります
                <DotFlashing />
              </p>
            </div>
          )}
          {actionData && !isSubmitting && (
            <div className="text-center w-full">
              {actionData.success && actionData.data.parsedData && (
                <p className="text-green text-center font-bold">
                  {actionData.data.parsedData.length}
                  件のデータが保存されました。
                </p>
              )}
              {actionData.success && actionData.data.skipped.length > 0 && (
                <p className="text-yellow-400 text-center font-bold">
                  {actionData.data.skipped.length}
                  件のデータがスキップされました。
                </p>
              )}
              {!actionData.success && actionData.data && (
                <div className="text-red-500 text-center font-bold">
                  <div className="overflow-auto mt-14 max-h-32 p-4 bg-white shadow-lg">
                    <p>{actionData.data}</p>
                    {actionData.stack && (
                      <pre className="text-xs text-left whitespace-pre-wrap">
                        {actionData.stack}
                      </pre>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export const action = async ({
  request,
  context,
}: ActionFunctionArgs & { context: Env }): Promise<ActionData> => {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File; // File型にキャスト
    const truncate = formData.get('truncate') === 'on';

    if (!file) {
      return {
        success: false,
        data: 'Invalid file',
        stack: '',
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
        data: 'File not found in R2',
        stack: '',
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
      求人ID: 'job_id',
      求人キー: 'job_key',
      最終更新日: 'last_update_datetime',
      募集ステータス: 'recruitment_status',
      エフジョブ求人の非公開求人: 'access_level',
      企業名などの情報非公開: 'is_company_not_public',
      ピックアップ求人: 'is_pickup_job',
      エフジョブ求人掲載開始日時: 'posted_from',
      エフジョブ求人掲載終了日時: 'posted_until',
      求人タイトル: 'title',
      取引先名: 'company_name',
      募集職種: 'occupation_types',
      月給_下限: 'salary_min',
      月給_上限: 'salary_max',
      '月給の表示形式【編集不要】': 'salary_display_type',
      '勤務地住所(都道府県)': 'prefectures',
      '勤務地住所(市区郡)': 'location_city',
      職務内容: 'job_description',
      業態: 'job_service_types',
      休日休暇: 'holiday_schedule',
    };

    const text = await object.text();

    const rows = splitCsvText(text);
    // return json(rows)
    // 最初の行をヘッダーとして分割
    const delimiter = ',';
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
      job_id: item['job_id'] as string,
      job_key: item['job_key'] as string,
      last_update_datetime: item['last_update_datetime'] as string,
      recruitment_status: item['recruitment_status'] as number,
      access_level: item['access_level'] as number,
      is_company_not_public: item['is_company_not_public'] as number,
      is_pickup_job: item['is_pickup_job'] as number,
      posted_from: item['posted_from'] as string,
      posted_until: item['posted_until'] as string,
      title: item['title'] as string,
      company_name: item['company_name'] as string,
      salary_min: item['salary_min'] as number,
      salary_max: item['salary_max'] as number,
      salary_display_type: item['salary_display_type'] as number,
      location_city: item['location_city'] as string,
      job_description: item['job_description'] as string,
      holiday_schedule: item['holiday_schedule'] as string,
      created_at: item['created_at'] as string,
      job_service_types: item['job_service_types'] as JobServiceTypes,
      occupation_types: item['occupation_types'] as Connectable,
      search_areas: item['search_areas'] as Connectable,
      prefectures: item['prefectures'] as Connectable,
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

export function createPrefIdAndSpecificSearchAreaId(
  searchAreas: SearchArea[],
  prefectures: Prefecture[],
  validIds: number[]
): Record<number, number> {
  return searchAreas
    .filter((area) => validIds.includes(area.id))
    .reduce((acc, area) => {
      const prefectureId = prefectures.find(
        (pref) => pref.name === area.name
      )?.id;
      if (prefectureId !== undefined) {
        acc[prefectureId] = area.id;
      }
      return acc;
    }, {} as Record<number, number>);
}

export async function truncateTable(context: Env, tableName: string) {
  await context.db[tableName].deleteMany({});
}

export async function truncateJobs(context: Env) {
  // 求人関連テーブルをトランケート
  await truncateTable(context, 'job_service_types');
  await truncateTable(context, 'jobs');
}

export async function createJobs(
  context: Env,
  parsedData: JobData[]
): Promise<void> {
  // Temporary storage for job_service_types data
  const jobServiceTypesToCreate: JobServiceTypesData[] = [];

  // jobs テーブルに保存するデータ
  const jobsToCreate: JobFields[] = parsedData.map((jobData) => {
    const {
      job_service_types,
      occupation_types,
      prefectures,
      search_areas,
      ...jobDetails
    } = jobData;

    const jobFields: JobFields = jobDetails;

    if (job_service_types) {
      jobServiceTypesToCreate.push(
        ...job_service_types.map((serviceTypeId) => ({
          job_id: jobFields.job_id, // job_id を使用
          service_type_id: serviceTypeId,
        }))
      );
    }

    // occupation_types, prefectures, search_areas を jobFields に追加
    if (occupation_types) {
      jobFields.occupation_type_id = occupation_types.connect.id;
    }
    if (prefectures) {
      jobFields.prefecture_id = prefectures.connect.id;
    }
    if (search_areas) {
      jobFields.search_area_id = search_areas.connect.id;
    }

    return jobFields;
  });

  // jobs テーブルにデータを保存
  await context.db.jobs.createMany({
    data: jobsToCreate,
    // skipDuplicates: true, // 重複データをスキップ (または事前に削除)
  });

  // jobs テーブルから保存されたデータを取得
  const createdJobs = await context.db.jobs.findMany({
    where: {
      job_id: {
        in: jobsToCreate.map((job) => job.job_id),
      },
    },
  });

  // job_service_types に必要なデータを作成
  const jobServiceTypesData = jobServiceTypesToCreate.map((item) => {
    const job = createdJobs.find((job) => job.job_id === item.job_id);
    return {
      job_id: job.id,
      service_type_id: item.service_type_id,
    };
  });

  // job_service_types テーブルにデータを保存
  if (jobServiceTypesData.length > 0) {
    await context.db.job_service_types.createMany({
      data: jobServiceTypesData,
      // skipDuplicates: true, // 重複データをスキップ (または事前に削除)
    });
  }
}

function splitCsvText(text: string): string[][] {
  const rows: string[][] = [];
  let currentRow: string[] = [];
  let inQuotes = false;
  let currentField = '';

  for (const char of text) {
    switch (char) {
      case '"':
        inQuotes = !inQuotes;
        currentField += char;
        break;
      case ',':
        if (inQuotes) {
          currentField += char;
        } else {
          currentRow.push(currentField);
          currentField = '';
        }
        break;
      case '\r': // CR（キャリッジリターン）を無視
        break;
      case '\n':
        if (inQuotes) {
          currentField += char; // 引用符内の改行はフィールドの一部として扱う
        } else {
          currentRow.push(currentField);
          rows.push(currentRow);
          currentField = '';
          currentRow = [];
        }
        break;
      default:
        currentField += char;
    }
  }

  // 最後のフィールドと行を追加
  if (currentField) {
    currentRow.push(currentField);
  }
  if (currentRow.length > 0) {
    rows.push(currentRow);
  }

  return rows;
}

export function convertToISO8601(dateString: string): string {
  // Dateオブジェクトを作成
  const date = new Date(dateString);

  // ISO 8601形式の文字列に変換
  return date.toISOString();
}

export function isNumberBoolean(value: unknown): boolean {
  return value === 1 || value === 0;
}

export function convertStringBooleanToNumber(str: string): number | string {
  return str === 'true' || str === 'TRUE'
    ? 1
    : str === 'false' || str === 'FALSE'
    ? 0
    : str; //無効な値は-1
}

export function makeNameAndIdList(
  data: Array<{ name: string; id: number }>
): NameAndIdList {
  const result: NameAndIdList = {};

  for (const item of data) {
    result[item.name] = item.id;
  }

  return result;
}

export function makeIdList(
  data: Array<{ name: string; id: number }>
): number[] {
  return data.map((item) => item.id);
}

function determineLocationAreaId(
  city: string,
  prefectureId: number,
  twentyThreeWardNameAndIdList: NameAndIdList,
  specificPrefIdAndSearchAreaId: NameAndIdList,
  prefectureIdList: Array<number>
): number | null {
  if (twentyThreeWardNameAndIdList[city]) {
    return twentyThreeWardNameAndIdList[city];
  } else if (specificPrefIdAndSearchAreaId[prefectureId]) {
    return specificPrefIdAndSearchAreaId[prefectureId];
  } else if (prefectureId === 13) {
    return 24;
  } else if ([25, 29, 30].includes(prefectureId)) {
    return 31;
  } else if (prefectureIdList.includes(prefectureId)) {
    return 32;
  } else {
    return null;
  }
}

function removeSurroundingQuotes(str: string): string {
  if (str.startsWith('"') && str.endsWith('"')) {
    return str.slice(1, -1).replace(/""/g, '"');
  }
  return str;
}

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
  const prefectureIndex = headers.indexOf('勤務地住所(都道府県)');
  const jobIdIndex = headers.indexOf('求人ID');
  const registerToFjob = headers.indexOf('エフジョブ求人に登録');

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
              columnName === 'title' ||
              columnName === 'company_name' ||
              columnName === 'location_city'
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
            case 'title':
            case 'company_name':
              try {
                if (!values[i]) {
                  values[i] = '-';
                }
                obj[columnName] = removeSurroundingQuotes(
                  values[i] as string
                ).trim();
              } catch (e) {
                obj[columnName] = '-';
              }
              break;
            case 'is_company_not_public':
            case 'is_pickup_job': {
              const isBoolean = isNumberBoolean(values[i]);
              if (isBoolean) {
                obj[columnName] = Number(values[i]);
              }
              break;
            }
            case 'salary_min':
            case 'salary_max':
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
            case 'salary_display_type': {
              const salaryDisplayYypeMap: NameAndIdList = {
                範囲表示: 1,
                最低額表示: 2,
              };
              if (salaryDisplayYypeMap[values[i]]) {
                obj[columnName] = salaryDisplayYypeMap[values[i]];
              }
              break;
            }
            case 'recruitment_status': {
              const recruitmentStatusMap: NameAndIdList = {
                募集中: 1,
                緊急募集: 2,
              };
              if (recruitmentStatusMap[values[i]]) {
                obj[columnName] = recruitmentStatusMap[values[i]];
              }
              break;
            }
            case 'posted_from':
            case 'posted_until':
            case 'last_update_datetime':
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
            case 'access_level': {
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
            case 'job_service_types':
              try {
                const value: string = values[i] as string;
                const serviceTypeIds = value
                  .split(';')
                  .map((s: string) => s.trim())
                  .filter((s: string) => s !== '')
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
            case 'occupation_types': {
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
            case 'prefectures': {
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
            case 'location_city': {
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
                  obj['search_areas'] = {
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
            case 'holiday_schedule':
            case 'job_description': {
              if (typeof values[i] === 'string') {
                const value: string = values[i] as string;
                obj[columnName] = removeSurroundingQuotes(value).trim();
              }
              break;
            }
            default:
              if (typeof values[i] === 'string') {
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
