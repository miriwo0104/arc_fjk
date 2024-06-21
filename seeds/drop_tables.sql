-- DropTable
-- マイグレーション管理テーブルリセット
DELETE FROM d1_migrations;
-- NOTE: テーブルを追加したらこちらにも忘れず追記
DROP TABLE IF EXISTS jobs;
DROP TABLE IF EXISTS search_areas;
DROP TABLE IF EXISTS search_area_categories;
DROP TABLE IF EXISTS service_types;
DROP TABLE IF EXISTS service_type_categories;
DROP TABLE IF EXISTS occupation_types;
DROP TABLE IF EXISTS occupation_type_categories;
DROP TABLE IF EXISTS job_service_types;
DROP TABLE IF EXISTS prefectures;
