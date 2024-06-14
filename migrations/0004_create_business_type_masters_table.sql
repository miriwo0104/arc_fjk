-- CreateTable
CREATE TABLE "business_type_masters" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "business_type_category_master_id" INTEGER NOT NULL,
    CONSTRAINT "business_type_masters_business_type_category_master_id_fkey" FOREIGN KEY ("business_type_category_master_id") REFERENCES "business_type_category_masters" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
