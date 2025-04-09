-- CreateTable
CREATE TABLE "jobs" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "job_id" TEXT NOT NULL,
    "job_key" TEXT NOT NULL,
    "last_update_datetime" DATETIME,
    "recruitment_status" INTEGER NOT NULL DEFAULT 3,
    "access_level" INTEGER NOT NULL DEFAULT 3,
    "is_company_not_public" INTEGER NOT NULL DEFAULT 1,
    "is_pickup_job" INTEGER NOT NULL DEFAULT 0,
    "posted_from" DATETIME,
    "posted_until" DATETIME,
    "title" TEXT NOT NULL,
    "company_name" TEXT NOT NULL,
    "occupation_type_id" INTEGER NOT NULL DEFAULT 53,
    "salary_min" INTEGER NOT NULL DEFAULT 0,
    "salary_max" INTEGER NOT NULL DEFAULT 0,
    "salary_display_type" INTEGER NOT NULL DEFAULT 2,
    "prefecture_id" INTEGER NOT NULL DEFAULT 48,
    "location_city" TEXT,
    "search_area_id" INTEGER NOT NULL DEFAULT 33,
    "job_description" TEXT,
    "holiday_schedule" TEXT,
    "annual_holiday_count" INTEGER,
    "tattoo_allowed_type" INTEGER NOT NULL DEFAULT 0,
    "hair_color_allowed_type" INTEGER NOT NULL DEFAULT 0,
    "mustache_allowed_type" INTEGER NOT NULL DEFAULT 0,
    "nail_art_allowed_type" INTEGER NOT NULL DEFAULT 0,
    "earring_allowed_type" INTEGER NOT NULL DEFAULT 0,
    "transfer_required_type" INTEGER,
    "is_no_experience_required" INTEGER,
    "annual_income_min" INTEGER NOT NULL DEFAULT 0,
    "is_age_unrestricted" INTEGER,
    "academic_background_type" INTEGER,
    "is_opening_staff_hiring" INTEGER,
    "interview_count" INTEGER,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "jobs_occupation_type_id_fkey" FOREIGN KEY ("occupation_type_id") REFERENCES "occupation_types" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "jobs_prefecture_id_fkey" FOREIGN KEY ("prefecture_id") REFERENCES "prefectures" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "jobs_search_area_id_fkey" FOREIGN KEY ("search_area_id") REFERENCES "search_areas" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "jobs_job_id_key" ON "jobs"("job_id");

-- CreateIndex
CREATE UNIQUE INDEX "jobs_job_key_key" ON "jobs"("job_key");
