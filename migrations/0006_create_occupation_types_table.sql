-- CreateTable
CREATE TABLE "occupation_types" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "display_order" INTEGER NOT NULL,
    "occupation_type_category_id" INTEGER NOT NULL,
    CONSTRAINT "occupation_types_occupation_type_category_id_fkey" FOREIGN KEY ("occupation_type_category_id") REFERENCES "occupation_type_categories" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
