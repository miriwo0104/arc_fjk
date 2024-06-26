-- CreateTable
CREATE TABLE "service_types" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "display_order" INTEGER NOT NULL,
    "is_searchable" INTEGER NOT NULL,
    "service_type_category_id" INTEGER NOT NULL,
    CONSTRAINT "service_types_service_type_category_id_fkey" FOREIGN KEY ("service_type_category_id") REFERENCES "service_type_categories" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
