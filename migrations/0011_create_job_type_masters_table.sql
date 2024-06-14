-- CreateTable
CREATE TABLE "job_type_masters" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "job_type_category_master_id" INTEGER NOT NULL,
    CONSTRAINT "job_type_masters_job_type_category_master_id_fkey" FOREIGN KEY ("job_type_category_master_id") REFERENCES "job_type_category_masters" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
