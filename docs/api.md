# API仕様書

## 概要
FJOB求人サイトのAPI仕様書です。RemixのLoader/Actionパターンを使用してAPI機能を実装しています。

## 認証

### Basic認証
開発環境・ステージング環境では全体、本番環境では特定のエンドポイント（`/upload/job-listings`）でBasic認証が必要です。

```
Username: fjob
Password: arcana
```

## エンドポイント

### 1. トップページ
#### GET /
**概要**: トップページの表示

**レスポンス**: HTMLページ

**機能**:
- キービジュアル
- 検索フォーム（エリア・業種・職種）
- ピックアップ求人
- 企業ロゴ一覧
- コンテンツセクション

---

### 2. 求人一覧
#### GET /list
**概要**: 求人一覧の表示

**クエリパラメータ**:
| パラメータ | 型 | 必須 | 説明 |
|-----------|---|------|------|
| page | number | | ページ番号（デフォルト: 1） |
| q | string | | フリーワード検索 |
| serviceTypes | string[] | | サービス種別ID配列 |
| occupationTypes | string[] | | 職種ID配列 |
| searchAreas | string[] | | 検索エリアID配列 |
| sort | string | | ソート順（created_at_desc, created_at_asc, salary_desc, salary_asc） |

**レスポンス**: 
```json
{
  "jobs": [
    {
      "id": "string",
      "title": "string",
      "company_name": "string",
      "prefecture": {
        "name": "string"
      },
      "city": "string",
      "area": "string",
      "occupation_type": {
        "name": "string"
      },
      "employment_type": "string",
      "salary_min": "number",
      "salary_max": "number",
      "salary_type": "string"
    }
  ],
  "pagination": {
    "currentPage": "number",
    "totalPages": "number",
    "totalJobs": "number",
    "hasNextPage": "boolean",
    "hasPrevPage": "boolean"
  },
  "filters": {
    "serviceTypes": [],
    "occupationTypes": [],
    "searchAreas": []
  }
}
```

---

### 3. エリア別求人一覧
#### GET /list/:areaCategory
#### GET /list/:areaCategory/:area
**概要**: 指定されたエリアカテゴリまたは特定エリアの求人一覧

**パスパラメータ**:
- `areaCategory`: エリアカテゴリID
- `area`: 特定エリアID（オプション）

**クエリパラメータ**: `/list`と同様

**レスポンス**: `/list`と同様の形式

---

### 4. CSVアップロード
#### GET /upload/job-listings
**概要**: CSVアップロード画面の表示

**認証**: Basic認証必須

**レスポンス**: HTMLページ（ファイルアップロードフォーム）

#### POST /upload/job-listings
**概要**: 求人データのCSVファイルアップロード

**認証**: Basic認証必須

**リクエストボディ**:
- Content-Type: `multipart/form-data`
- Field: `file` (CSVファイル)

**CSVフォーマット**:
```csv
title,company_name,prefecture_code,city,area,occupation_type_id,service_type_ids,employment_type,salary_min,salary_max,salary_type,description,requirements,benefits,contact_email,contact_phone
```

**バリデーション**:
- 必須フィールドのチェック
- データ型の検証
- 外部キー参照の検証
- メールアドレス形式の検証

**レスポンス**:
成功時:
```json
{
  "success": true,
  "message": "CSVファイルが正常にインポートされました",
  "importedCount": 100,
  "errorCount": 0
}
```

エラー時:
```json
{
  "success": false,
  "message": "CSVファイルの処理中にエラーが発生しました",
  "errors": [
    {
      "row": 2,
      "field": "email",
      "message": "メールアドレスの形式が正しくありません"
    }
  ]
}
```

---

### 5. マスターデータAPI

#### サービス種別カテゴリ取得
**内部API**: `app/lib/queries/masters.ts`の`getServiceTypeCategories()`

#### 職種カテゴリ取得
**内部API**: `app/lib/queries/masters.ts`の`getOccupationTypeCategories()`

#### 検索エリア取得
**内部API**: `app/lib/queries/masters.ts`の`getSearchAreaCategories()`

---

## エラーハンドリング

### HTTPステータスコード
- **200**: 正常処理
- **400**: リクエストエラー
- **401**: 認証エラー
- **404**: リソース未発見
- **500**: サーバーエラー

### エラーレスポンス形式
```json
{
  "error": {
    "message": "エラーメッセージ",
    "code": "ERROR_CODE",
    "details": {}
  }
}
```

### カスタムエラーページ
- **404**: `app/routes/404.tsx`
- **500**: `app/routes/500.tsx`
- **その他**: `app/components/root/RootErrorBoundary.tsx`

## セキュリティ

### CSRF対策
- RemixのFormコンポーネント使用
- トークンベースの検証

### XSS対策
- React標準のエスケープ
- Content Security Policy

### SQLインジェクション対策
- Prisma ORMによるクエリビルダー使用
- パラメータ化クエリ

## キャッシュ戦略

### Cloudflare CDN
- 静的アセットのキャッシュ
- HTMLページのエッジキャッシュ

### アプリケーションレベル
- マスターデータのメモリキャッシュ
- データベースクエリ結果のキャッシュ

## レート制限

### API制限
- 現在実装なし
- 必要に応じてCloudflare Rate Limitingを設定

## 監視・ログ

### エラー追跡
- Sentry統合によるエラーログ
- スタックトレースの収集

### パフォーマンス監視
- レスポンス時間の測定
- データベースクエリのパフォーマンス監視