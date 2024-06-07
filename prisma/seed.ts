import { PrismaClient } from '@prisma/client';
import fs from 'fs';
import { parse } from 'csv-parse/sync';
import path from 'path';

const prisma = new PrismaClient();

async function truncate() {
  await prisma.job_listings.deleteMany({});
}

async function main() {
  const start = performance.now();
  await truncate();

  // __dirname の代わりに新しい方法を使用
  const dirname = path.dirname(new URL(import.meta.url).pathname);
  const filePath = path.join(dirname, 'job_listings.csv');
  const fileContent = fs.readFileSync(filePath);

  const records = parse(fileContent, {
    columns: true,
    skip_empty_lines: true
  });

  let isVerifyValue = false;
  records.forEach((record: any) => {
    if (typeof record.sf_id === 'string') {
      isVerifyValue = true;
    }
    if (typeof record.title === 'string') {
      isVerifyValue = true;
    }
    if (typeof record.company_name === 'string') {
      isVerifyValue = true;
    }
    if (typeof record.monthly_salary === 'string') {
      isVerifyValue = true;
    }
    if (typeof record.detail === 'string') {
      isVerifyValue = true;
    }
  });

  if (!isVerifyValue) {
    throw new Error('CSVのバリデーションに失敗しました');
  }

  const jobListings = records.map((record: any) => ({
    sf_id: record.sf_id,
    title: record.title,
    company_name: record.company_name,
    monthly_salary: record.monthly_salary,
    detail: record.detail
  }));

  await prisma.job_listings.createMany({
    data: jobListings
  });

  const end = performance.now();
  console.log(`Truncation took ${end - start} milliseconds`);
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });