-- CreateTable
CREATE TABLE "area_masters" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "area_category_master_id" INTEGER NOT NULL,
    CONSTRAINT "area_masters_area_category_master_id_fkey" FOREIGN KEY ("area_category_master_id") REFERENCES "area_category_masters" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
