-- DropTable
-- マイグレーション管理テーブルリセット
DELETE FROM d1_migrations;
-- NOTE: テーブルを追加したらこちらにも忘れず追記
DROP TABLE IF EXISTS job_listings;
DROP TABLE IF EXISTS area_masters;
DROP TABLE IF EXISTS area_category_masters;
DROP TABLE IF EXISTS business_type_masters;
DROP TABLE IF EXISTS business_type_category_masters;
DROP TABLE IF EXISTS job_type_masters;
DROP TABLE IF EXISTS job_type_category_masters;
