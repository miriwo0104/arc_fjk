# システムアーキテクチャ仕様書

## システム概要
FJOB求人サイトは、Remix（React）とCloudflareサービスを活用したモダンなWebアプリケーションです。

## アーキテクチャ図
```
[ユーザー] 
    ↓
[Cloudflare CDN]
    ↓
[Cloudflare Pages（Remix App）]
    ↓
[Cloudflare D1（SQLite Database）]
```

## 技術スタック

### フロントエンド
- **React 18**: UIライブラリ
- **Remix 2.9.2**: フルスタックWebフレームワーク
- **TypeScript**: 型安全な開発
- **Tailwind CSS**: ユーティリティファーストCSS
- **Framer Motion**: アニメーション
- **Swiper**: タッチスライダー

### バックエンド
- **Cloudflare Workers**: サーバーサイドランタイム
- **Cloudflare D1**: SQLiteベースのマネージドデータベース
- **Prisma**: ORM（Object-Relational Mapping）

### インフラ
- **Cloudflare Pages**: 静的サイトホスティング
- **Cloudflare CDN**: グローバルコンテンツ配信
- **Wrangler**: Cloudflare開発ツール

### 監視・分析
- **Sentry**: エラー監視・パフォーマンス監視
- **Google Tag Manager**: トラッキング（本番環境のみ）
- **L Step**: コンバージョントラッキング

## データベース設計

### 主要テーブル
- `jobs`: 求人情報
- `search_areas`: 検索エリア
- `search_area_categories`: エリアカテゴリ
- `service_types`: サービス種別
- `service_type_categories`: サービスカテゴリ
- `occupation_types`: 職種
- `occupation_type_categories`: 職種カテゴリ
- `prefectures`: 都道府県

### リレーション
- 求人は複数のサービス種別を持つ（多対多）
- 求人は1つの職種を持つ（一対多）
- 求人は1つの都道府県を持つ（一対多）

## セキュリティ

### 認証・認可
- Basic認証によるアクセス制限
- 本番環境では特定パス（/upload/job-listings）のみ認証必須
- 開発・ステージング環境では全体認証

### データ保護
- 環境変数による機密情報管理
- CSVアップロード時のデータ検証
- XSS対策（React標準）

## パフォーマンス最適化

### フロントエンド
- Server Side Rendering（SSR）
- 静的アセットのCDN配信
- 画像最適化（WebP形式）
- Code Splitting
- バンドルサイズ最適化

### バックエンド
- Edge Computing（Cloudflare Workers）
- データベースクエリ最適化
- キャッシュ戦略

## 環境構成

### 開発環境（Local）
- ローカルD1データベース
- Vite開発サーバー
- Hot Module Replacement

### ステージング環境（Preview）
- Cloudflare Pages Preview
- プレビュー用D1データベース
- 本番同等の設定でテスト

### 本番環境（Production）
- Cloudflare Pages本番デプロイ
- 本番用D1データベース
- Analytics・監視ツール有効

## スケーラビリティ

### 水平スケーリング
- Cloudflare Workersの自動スケーリング
- CDNによる地理的分散
- データベース読み込みの最適化

### 垂直スケーリング
- Cloudflare D1の容量拡張
- Workers CPU時間の調整

## 災害対策・可用性

### バックアップ
- D1データベースの自動バックアップ
- ソースコードのGit管理
- 静的アセットのバージョン管理

### 冗長性
- Cloudflare CDNの多重化
- エラーハンドリング
- フォールバック機能

## 監視・ログ

### エラー監視
- Sentry統合
- Cloudflare Analytics
- カスタムエラーページ

### パフォーマンス監視
- Core Web Vitals
- Response Time
- Database Query Performance