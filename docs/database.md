# データベース仕様書

## 概要
FJOB求人サイトのデータベースはCloudflare D1（SQLite）を使用し、Prisma ORMを通じてアクセスします。

## データベース構成

### 環境別データベース
- **ローカル環境**: `job_listings` (local)
- **プレビュー環境**: `job_listings` (preview)
- **本番環境**: `job_listings` (production)

## テーブル設計

### 1. jobs（求人情報）
求人情報の基本データを格納

| カラム名 | 型 | 必須 | 説明 |
|---------|---|------|------|
| id | String | ◯ | 主キー（UUID） |
| title | String | ◯ | 求人タイトル |
| company_name | String | ◯ | 企業名 |
| prefecture_id | String | ◯ | 都道府県ID（外部キー） |
| city | String | | 市区町村 |
| area | String | | 詳細エリア |
| occupation_type_id | String | ◯ | 職種ID（外部キー） |
| employment_type | String | | 雇用形態 |
| salary_min | Int | | 最低給与 |
| salary_max | Int | | 最高給与 |
| salary_type | String | | 給与種別（月給/年収など） |
| description | String | | 求人詳細 |
| requirements | String | | 応募要件 |
| benefits | String | | 待遇・福利厚生 |
| contact_email | String | | 応募用メールアドレス |
| contact_phone | String | | 応募用電話番号 |
| is_active | Boolean | ◯ | 有効フラグ |
| created_at | DateTime | ◯ | 作成日時 |
| updated_at | DateTime | ◯ | 更新日時 |

### 2. job_service_types（求人-サービス種別関連）
求人とサービス種別の多対多関係を管理

| カラム名 | 型 | 必須 | 説明 |
|---------|---|------|------|
| job_id | String | ◯ | 求人ID（外部キー） |
| service_type_id | String | ◯ | サービス種別ID（外部キー） |

### 3. prefectures（都道府県）
都道府県マスタ

| カラム名 | 型 | 必須 | 説明 |
|---------|---|------|------|
| id | String | ◯ | 主キー |
| name | String | ◯ | 都道府県名 |
| code | String | ◯ | 都道府県コード |
| sort_order | Int | ◯ | ソート順 |

### 4. search_area_categories（検索エリアカテゴリ）
検索用エリアカテゴリの管理

| カラム名 | 型 | 必須 | 説明 |
|---------|---|------|------|
| id | String | ◯ | 主キー |
| name | String | ◯ | カテゴリ名 |
| sort_order | Int | ◯ | ソート順 |

### 5. search_areas（検索エリア）
検索用エリアの詳細

| カラム名 | 型 | 必須 | 説明 |
|---------|---|------|------|
| id | String | ◯ | 主キー |
| name | String | ◯ | エリア名 |
| search_area_category_id | String | ◯ | エリアカテゴリID（外部キー） |
| sort_order | Int | ◯ | ソート順 |

### 6. service_type_categories（サービス種別カテゴリ）
サービス種別のカテゴリ管理

| カラム名 | 型 | 必須 | 説明 |
|---------|---|------|------|
| id | String | ◯ | 主キー |
| name | String | ◯ | カテゴリ名 |
| sort_order | Int | ◯ | ソート順 |

### 7. service_types（サービス種別）
サービス種別の詳細

| カラム名 | 型 | 必須 | 説明 |
|---------|---|------|------|
| id | String | ◯ | 主キー |
| name | String | ◯ | サービス種別名 |
| service_type_category_id | String | ◯ | サービス種別カテゴリID（外部キー） |
| sort_order | Int | ◯ | ソート順 |

### 8. occupation_type_categories（職種カテゴリ）
職種のカテゴリ管理

| カラム名 | 型 | 必須 | 説明 |
|---------|---|------|------|
| id | String | ◯ | 主キー |
| name | String | ◯ | カテゴリ名 |
| sort_order | Int | ◯ | ソート順 |

### 9. occupation_types（職種）
職種の詳細

| カラム名 | 型 | 必須 | 説明 |
|---------|---|------|------|
| id | String | ◯ | 主キー |
| name | String | ◯ | 職種名 |
| occupation_type_category_id | String | ◯ | 職種カテゴリID（外部キー） |
| sort_order | Int | ◯ | ソート順 |

## リレーションシップ

### 外部キー制約
- jobs.prefecture_id → prefectures.id
- jobs.occupation_type_id → occupation_types.id
- job_service_types.job_id → jobs.id
- job_service_types.service_type_id → service_types.id
- search_areas.search_area_category_id → search_area_categories.id
- service_types.service_type_category_id → service_type_categories.id
- occupation_types.occupation_type_category_id → occupation_type_categories.id

### インデックス設計
- jobs.prefecture_id
- jobs.occupation_type_id
- jobs.is_active
- jobs.created_at
- job_service_types.job_id
- job_service_types.service_type_id

## データ操作

### マイグレーション
```bash
# ローカル環境
npm run local-migrate

# プレビュー環境
npm run preview-migrate

# 本番環境
npm run remote-migrate
```

### シーディング
```bash
# ローカル環境
npm run local-seed

# プレビュー環境
npm run preview-seed

# 本番環境
npm run remote-seed
```

### データベースリセット
```bash
# ローカル環境
npm run local-migrate-reset-and-seed

# プレビュー環境
npm run preview-migrate-reset-and-seed

# 本番環境
npm run remote-migrate-reset-and-seed
```

## バックアップ・復旧

### バックアップ戦略
- Cloudflare D1の自動バックアップ機能を利用
- 定期的なデータエクスポート
- マイグレーション履歴の管理

### データ復旧手順
1. バックアップからの復元
2. マイグレーション実行
3. シーディング実行
4. データ整合性確認

## パフォーマンス最適化

### クエリ最適化
- 適切なインデックスの設定
- N+1問題の回避
- バッチ処理の活用

### 容量管理
- 定期的な不要データ削除
- アーカイブ戦略
- 監視とアラート設定