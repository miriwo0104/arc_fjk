// import type { Env } from './types';  Env Typeを実装する方が良いでしょう
import type { JobData, JobFields, JobServiceTypesData } from "./types";

export async function truncateTable(
  context: Env,
  tableName: string
): Promise<void> {
  await context.db[tableName].deleteMany({});
}

export async function truncateJobs(context: Env): Promise<void> {
  await truncateTable(context, "job_service_types");
  await truncateTable(context, "jobs");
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
    const job = createdJobs.find(
      (job: { job_id: string }) => job.job_id === item.job_id
    );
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
