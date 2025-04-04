-- CreateTable
CREATE TABLE "search_areas" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "key" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "display_order" INTEGER NOT NULL,
    "search_area_category_id" INTEGER NOT NULL,
    CONSTRAINT "search_areas_search_area_category_id_fkey" FOREIGN KEY ("search_area_category_id") REFERENCES "search_area_categories" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
