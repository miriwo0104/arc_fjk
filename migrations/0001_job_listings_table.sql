-- CreateTable
CREATE TABLE "job_listings" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "sf_id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "company_name" TEXT NOT NULL,
    "monthly_salary" TEXT NOT NULL,
    "detail" TEXT NOT NULL
);
