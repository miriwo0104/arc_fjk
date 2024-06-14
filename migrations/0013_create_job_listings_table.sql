-- CreateTable
CREATE TABLE "job_listings" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "job_id" TEXT NOT NULL,
    "job_key" TEXT NOT NULL,
    "last_update_datetime" DATETIME NOT NULL,
    "recruitment_status" INTEGER NOT NULL,
    "access_level" INTEGER NOT NULL,
    "is_company_not_public" INTEGER NOT NULL,
    "is_pickup_job" INTEGER NOT NULL,
    "posted_from" DATETIME NOT NULL,
    "posted_until" DATETIME NOT NULL,
    "title" TEXT NOT NULL,
    "company_name" TEXT NOT NULL,
    "occupation_type_id" INTEGER NOT NULL,
    "salary_min" INTEGER NOT NULL,
    "salary_max" INTEGER NOT NULL,
    "salary_display_type" INTEGER NOT NULL,
    "location_pref_id" INTEGER NOT NULL,
    "location_city" TEXT NOT NULL,
    "location_area_id" INTEGER NOT NULL,
    "job_description" TEXT NOT NULL,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
