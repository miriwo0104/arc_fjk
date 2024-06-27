// app/routes/upload.job-listings.tsx
import {Form, useActionData} from "@remix-run/react";
import type {ActionFunctionArgs} from "@remix-run/cloudflare";
import {json} from "@remix-run/cloudflare";
import {useState} from "react";
import {arrayOutputType} from "zod";

type ActionData = {
  success?: boolean;
  data?: [];
  error?: string;
};

export default function Upload() {
  const [file, setFile] = useState<File | null>(null);
  const actionData = useActionData<ActionData>();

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
      <Form method="post" encType="multipart/form-data" className="flex flex-col items-center space-y-4 w-full md:w-1/2">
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
          className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded w-40"
        >
          アップロード
        </button>
      </Form>
      {file && (
        <div className="mt-4 text-center">
          <h2 className="text-xl font-bold">選択されたファイル:</h2>
          <p>{file.name}</p>
        </div>
      )}
      {actionData && (
        <pre className="mt-4 w-full md:w-1/2">
          {JSON.stringify(actionData, null, 2)}
        </pre>
      )}
    </div>
  );
}

export const action = async ({ request, context }: ActionFunctionArgs & { context: Env })  => {

  const formData = await request.formData();
  const file = formData.get("file") as File; // File型にキャスト

  if (!file) {
    return json({ error: "Invalid file" }, { status: 400 });
  }

  const buffer = await file.arrayBuffer();

  // R2 にファイルを保存 (Workers API)
  await context.cloudflare.env.BUCKET.put(file.name, buffer, {
    httpMetadata: {
      contentType: file.type,
    },
  });

  // R2 からファイルを取得するための署名付き URL を生成
  const object = await context.cloudflare.env.BUCKET.get(file.name);

  if(!object){
    return json({ data: [] });
  }
  const serviceTypes = await context.db.service_types.findMany();
  const occupationTypes = await context.db.occupation_types.findMany();
  const serviceAreas = await context.db.search_areas.findMany();
  const prefectures = await context.db.prefectures.findMany();
  const serviceTypeNameAndIdList = makeNameAndIdList(serviceTypes);
  const occupationTypeNameAndIdList = makeNameAndIdList(occupationTypes);
  const twentyThreeWardNameAndIdList = makeNameAndIdList(serviceAreas.filter(item => item.id >= 1 && item.id <= 23));
  const specificPrefectureNameAndIdList = makeNameAndIdList(serviceAreas.filter(item => item.id >= 25 && item.id <= 30));
  // const serviceAreaNameAndIdList = makeNameAndIdList(serviceAreas);
  const prefectureNameAndIdList = makeNameAndIdList(prefectures);

  const csvKeysAndTableColumns  = {
    "求人ID": "job_id",
    "求人キー": "job_key",
    "最終更新日": "last_update_datetime",
    "募集ステータス": "recruitment_status",
    "エフジョブ求人の非公開求人": "access_level",
    "企業名などの情報非公開": "is_company_not_public",
    "ピックアップ求人": "is_pickup_job",
    "エフジョブ求人掲載開始日時": "posted_from",
    "エフジョブ求人掲載終了日時": "posted_until",
    "求人タイトル": "title",
    "企業名": "company_name",
    "募集職種": "occupation_type_id",
    "月給_下限": "salary_min",
    "月給_上限": "salary_max",
    "月給の表示形式": "salary_display_type",
    "勤務地住所(都道府県)": "location_pref_id",
    "勤務地住所(市区郡)": "location_city",
    "職務内容": "job_description",
    '業態' : "job_service_types"

  };

  const text = await object.text();

  const rows = text.split('\r\n').map((row: string) => row.replace(/\r/g, '')); // \r を削除

  // 最初の行をヘッダーとして分割
  const delimiter = ',';
  const headers = rows[0].split(delimiter);
  const parsedData = parseCsv(
    rows, headers, delimiter, csvKeysAndTableColumns, serviceTypeNameAndIdList, occupationTypeNameAndIdList, twentyThreeWardNameAndIdList, specificPrefectureNameAndIdList, prefectureNameAndIdList );

  await truncateTable(context, 'job_service_types');
  await truncateTable(context, 'jobs');
  await createJobs(context, parsedData);
  // 解析結果の利用
  return json(parsedData);

};

export  async function truncateTable(context: Env, tableName: string) {
    await context.db[tableName].deleteMany({});
}

// JobDataインターフェースを定義（他の場所で定義されている場合は不要）
interface JobData {
  id : number
  job_id: string;
  job_key: string;
  last_update_datetime: string; // ISO 8601形式
  recruitment_status: number;
  access_level: number;
  is_company_not_public: number; // SQLiteのBOOLEANはINTEGERとして扱われます
  is_pickup_job: number;        // SQLiteのBOOLEANはINTEGERとして扱われます
  posted_from: string;          // ISO 8601形式
  posted_until: string;         // ISO 8601形式
  title: string;
  company_name: string;
  occupation_type_id: number;
  salary_min: number;
  salary_max: number;
  salary_display_type: number;
  location_pref_id: number;
  location_city: string;
  location_area_id: number;
  job_description: string;
  created_at?: string; // 省略可能 (DEFAULT CURRENT_TIMESTAMPのため)
  job_service_types: number[];
}

// JobServiceTypeインターフェースを定義（他の場所で定義されている場合は不要）
interface JobServiceType {
  job_id: string; // または job_key
  service_type_id: number;
}

export async function createJobs(context: Env, parsedData: JobData[]): Promise<void> {
  await Promise.all(
    parsedData.map(async (jobData) => {
      const { job_service_types, ...jobFields } = jobData;

      // jobs テーブルにレコードを作成
      const createdJob = await context.db.jobs.create({
        data: jobFields,
        select: { id: true },
      });

      // job_service_types の各 ID に対してレコードを作成
      const jobServiceTypesToCreate: JobServiceType[] = job_service_types.map(serviceTypeId => ({
        job_id: createdJob.id, // または createdJob.job_key
        service_type_id: serviceTypeId,
      }));

      await context.db.job_service_types.createMany({
        data: jobServiceTypesToCreate,
      });
    })
  );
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

export function convertStringBooleanToNumber(str: string): number|string {
  return str === 'TRUE' ? 1 : str === 'FALSE' ? 0 : str; //無効な値は-1
}

export function makeNameAndIdList(data : Array<{ name: string; id: number }>): Record<string, number> {
  const result: Record<string, number> = {};

  for (const item of data) {
    result[item.name] = item.id;
  }

  return result;
}

function determineLocationAreaId(
  city: string,
  prefecture: string,
  twentyThreeWardNameAndIdList: Record<string, number>,
  specificPrefectureNameAndIdList: Record<string, number>
): number {
  if (twentyThreeWardNameAndIdList[city]) {
    return twentyThreeWardNameAndIdList[city];
  } else if (specificPrefectureNameAndIdList[prefecture]) {
    return specificPrefectureNameAndIdList[prefecture];
  } else if (prefecture === "東京都") {
    return 25;
  } else if (["滋賀県", "奈良県", "和歌山県"].includes(prefecture)) {
    return 31;
  } else if (prefecture) {
    return 32;
  } else {
    return 0;
  }
}

export function parseCsv(
  rows: string[],
  headers: string[],
  delimiter: string,
  csvKeysAndTableColumns : object,
  serviceTypeNameAndIdList : object,
  occupationTypeNameAndIdList : object,
  twentyThreeWardNameAndIdList : object,
  specificPrefectureNameAndIdList : object,
  prefectureNameAndIdList : object
  ) {
  const prefectureIndex = headers.indexOf("勤務地住所(都道府県)");
  return rows.slice(1).map((row: string) => {
    const values = row.split(delimiter); // split by delimiter directly
    // Create a dictionary using headers and values
    const obj: { [x: string]: string } = {};
    for (let i = 0; i < headers.length; i++) {
      if(csvKeysAndTableColumns[headers[i]]){
        const columnName = csvKeysAndTableColumns[headers[i]];
        if(values[i]){
          values[i] = convertStringBooleanToNumber(values[i]);
        }
        let trimmedValue: string | undefined;
        switch (columnName) {
          case 'is_pickup_job' :
          case 'salary_min' :
          case 'salary_max':
            obj[columnName] = values[i] ? Number(values[i]) : 0;
            break;
          case 'salary_display_type' :
            //todo どういう値で入ってくるかわからないので、後回し
            obj[columnName] = 0;
            break;
          case 'recruitment_status':
            const recruitmentStatusMap: Record<string, number> = {
              "募集中": 1,
              "緊急募集": 2,
            };
            obj[columnName] = recruitmentStatusMap[values[i]] || 2; // デフォルト値は 2
            break;
          case 'posted_from':
          case 'posted_until':
          case 'last_update_datetime':
            obj[columnName] = values[i] ? convertToISO8601(values[i].trim()) : null;
            break;
          case 'access_level':
            const isPublic = isNumberBoolean(values[i]) && values[i] === 0; // 公開かどうかを判定
            obj[columnName] = isPublic ? 1 : 2; // 三項演算子で値を決定
            break;
          case 'job_service_types':
            obj[columnName] = (values[i] || "") // nullやundefinedの場合、空文字列に置き換える
              .split(';') // セミコロンで分割
              .map(s => s.trim()) // 各要素をトリム
              .filter(s => s !== "") // 空文字列を除外
              .map(s => serviceTypeNameAndIdList[s]) // IDに変換
              .filter(id => id !== undefined) as number[]; // undefinedを除外してnumber[]にキャスト
            break;
          case 'occupation_type_id':
            trimmedValue = values[i]?.trim();
            obj[columnName] = occupationTypeNameAndIdList[trimmedValue] ?? 0; // Nullish coalescing operator (??) を使用
            break;
          case 'location_pref_id':
            trimmedValue = values[i]?.trim();
            obj[columnName] = prefectureNameAndIdList[trimmedValue] ?? 0; // Nullish coalescing operator (??) を使用
            break;
          case 'location_city':
            obj['location_area_id'] = determineLocationAreaId(values[i], values[prefectureIndex], twentyThreeWardNameAndIdList, specificPrefectureNameAndIdList);
            obj[columnName] = values[i] ? values[i].trim() : "";
            break;
          default:
            if(typeof value === 'string'){
              values[i] = values[i] ? values[i].trim() : "";
            }
            obj[columnName] = values[i];
            break;
        }
      }
    }
    return obj;
  });
}

