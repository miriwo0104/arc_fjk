# FJOB 求人サイト プロジェクト概要

## プロジェクト概要
- プロジェクト名: FJOB 求人サイト（job-listings-remix）
- フレームワーク: Remix（React）
- デプロイ: Cloudflare Pages
- データベース: Cloudflare D1（SQLite）
- ORM: Prisma
- スタイリング: Tailwind CSS

## 技術スタック詳細

### フロントエンド
- React 18
- Remix 2.9.2
- TypeScript
- Tailwind CSS
- Framer Motion（アニメーション）
- Swiper（スライダー）
- React Tabs

### バックエンド
- Cloudflare Workers
- Cloudflare D1（SQLite）
- Prisma ORM

### 開発環境
- Node.js 20.11.1（Volta管理）
- Vite（ビルドツール）
- ESLint（リント）
- Vitest（テスト）

## 主要機能

### 1. 求人検索・絞り込み機能
- エリア別検索
- 業種別検索
- 職種別検索
- フリーワード検索
- 複合条件検索

### 2. 求人一覧・詳細表示
- ペジネーション
- ソート機能
- 求人詳細ページ

### 3. 管理機能
- CSVファイルによる求人データインポート
- Basic認証によるアクセス制限

## ディレクトリ構成

### アプリケーションコード（app/）
- `components/` - UIコンポーネント（共通、検索、求人一覧、トップページ等）
- `routes/` - ページルーティング
- `constants/` - 定数定義
- `utils/` - ユーティリティ関数
- `context/` - Reactコンテキスト
- `hooks/` - カスタムフック
- `lib/` - ビジネスロジック
- `database/` - データベースクライアント

### データベース
- `migrations/` - DBマイグレーションファイル
- `seeds/` - テストデータ
- `prisma/` - Prismaスキーマ

### テスト
- `test/` - テストファイル
  - `unit/` - 単体テスト
  - `integration/` - 統合テスト

## 開発コマンド

### ローカル開発
```bash
npm run dev                    # 開発サーバー起動
npm run build                  # ビルド
npm run typecheck              # 型チェック
npm run lint                   # リント実行
npm run test                   # テスト実行
npm run test:watch            # テスト監視モード
```

### データベース操作
```bash
npm run local-migrate                    # ローカルマイグレーション
npm run local-seed                       # ローカルシーディング
npm run local-migrate-reset-and-seed     # DB初期化＋シーディング
```

### デプロイ
```bash
npm run deploy                 # プロダクションデプロイ
npm run preview               # プレビューデプロイ
```

## 環境管理
- ローカル環境（開発）
- プレビュー環境（ステージング）
- 本番環境（プロダクション）

各環境でCloudflare D1の異なるデータベースを使用

## 認証情報
### Basic認証（開発・ステージング環境）
- Username: fjob
- Password: arcana

## 重要な設定ファイル
- `package.json` - 依存関係とスクリプト
- `wrangler.toml` - Cloudflare設定
- `tailwind.config.ts` - Tailwind設定
- `vite.config.ts` - Viteビルド設定
- `prisma/schema.prisma` - データベーススキーマ

## 外部サービス連携
- Google Tag Manager（本番環境のみ）
- Sentry（エラー監視）
- L Step（トラッキングピクセル）

## コーディング規約
- TypeScript strict モード使用
- Tailwind CSS使用（カスタムCSS最小限）
- React関数コンポーネント使用
- ESLint設定に準拠
- Prettier使用（自動フォーマット）

## パフォーマンス最適化
- 画像最適化（WebP形式）
- コード分割
- 静的アセットのCloudflare CDN配信

## セキュリティ
- Basic認証によるアクセス制限
- 環境変数による設定管理
- CSVアップロード時のデータバリデーション