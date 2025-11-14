# デプロイメント仕様書

## 概要
FJOB求人サイトのデプロイメント環境とCI/CDパイプラインの仕様書です。

## 環境構成

### 1. ローカル環境（Development）
**用途**: 開発・デバッグ

**インフラ構成**:
- Vite開発サーバー（localhost:3000）
- ローカルD1データベース
- Hot Module Replacement有効

**データベース**:
- `job_listings` (local)
- SQLiteファイルベース

**認証設定**:
- Basic認証: 全体認証
- Username: fjob
- Password: arcana

### 2. プレビュー環境（Staging）
**用途**: ステージング・動作確認

**インフラ構成**:
- Cloudflare Pages (Preview Branch)
- プレビュー用D1データベース
- Cloudflare Workers

**URL形式**:
- `https://[commit-hash].job-listings-remix.pages.dev`
- プルリクエスト毎に自動生成

**データベース**:
- `job_listings` (preview)
- 本番同等のD1インスタンス

**認証設定**:
- Basic認証: 全体認証
- Username: fjob
- Password: arcana

### 3. 本番環境（Production）
**用途**: 本番サービス

**インフラ構成**:
- Cloudflare Pages (Production)
- 本番用D1データベース
- Cloudflare CDN
- Google Tag Manager有効

**URL**:
- メインドメイン（設定に応じて）

**データベース**:
- `job_listings` (production)
- 本番用D1インスタンス

**認証設定**:
- Basic認証: `/upload/job-listings`のみ
- Username: fjob
- Password: arcana

## デプロイフロー

### 自動デプロイ

#### プレビューデプロイ
**トリガー**: プルリクエスト作成・更新
```bash
# Cloudflare Pages自動実行
git push origin feature/branch-name
# → プレビューURLが自動生成
```

#### 本番デプロイ
**トリガー**: mainブランチへのマージ
```bash
git push origin main
# → 本番環境に自動デプロイ
```

### 手動デプロイ

#### ローカルから本番デプロイ
```bash
npm run deploy
```
**実行内容**:
1. `npm run build`
2. `wrangler pages deploy`

#### プレビューデプロイ
```bash
npm run preview
```
**実行内容**:
1. `npm run build`
2. `wrangler pages deploy --branch preview`

## ビルドプロセス

### ビルド設定
**ファイル**: `vite.config.ts`

```typescript
export default defineConfig({
  plugins: [
    remix({
      ignoredRouteFiles: ["**/.*"],
    }),
    vitePlugin.react(),
  ],
  build: {
    target: "esnext",
    minify: true,
  },
});
```

### ビルドステップ
1. **型チェック**: TypeScriptコンパイル
2. **リント**: ESLintチェック
3. **バンドル**: Viteによるビルド
4. **最適化**: コード圧縮・最適化
5. **アセット処理**: 静的ファイルの最適化

### 出力ディレクトリ
```
build/
├── client/          # クライアントサイドアセット
│   ├── assets/     # CSS, JS, 画像ファイル
│   └── index.html  # エントリーポイント
└── server/         # サーバーサイドコード
```

## 環境変数管理

### 環境変数設定

#### ローカル環境
**ファイル**: `.env`
```bash
ENVIRONMENT=local
BASIC_AUTH_ID=fjob
BASIC_AUTH_PASS=arcana
```

#### プレビュー環境
**設定場所**: Cloudflare Pages設定
- `ENVIRONMENT=preview`
- `BASIC_AUTH_ID=fjob`
- `BASIC_AUTH_PASS=arcana`

#### 本番環境
**設定場所**: Cloudflare Pages設定
- `ENVIRONMENT=production`
- `BASIC_AUTH_ID=fjob`
- `BASIC_AUTH_PASS=arcana`

### 機密情報管理
- 認証情報は環境変数で管理
- Cloudflare Dashboard経由で設定
- ローカル環境は`.env`ファイル（.gitignore対象）

## データベースデプロイ

### マイグレーション

#### ローカル環境
```bash
npm run local-migrate
npm run local-seed
```

#### プレビュー環境
```bash
npm run preview-migrate
npm run preview-seed
```

#### 本番環境
```bash
npm run remote-migrate
npm run remote-seed
```

### マイグレーション戦略
1. **バックアップ**: 既存データの保護
2. **マイグレーション実行**: スキーマ変更適用
3. **データ検証**: 整合性確認
4. **ロールバック計画**: 問題時の復旧手順

## 監視・ログ

### Cloudflare Analytics
- リクエスト数
- レスポンス時間
- エラー率
- 地域別アクセス状況

### Sentry統合
**設定**: `app/entry.server.tsx`, `app/entry.client.tsx`
- エラートラッキング
- パフォーマンス監視
- リアルタイムアラート

### ログ管理
- Cloudflare Workers ログ
- Wranglerによるログ取得
- エラー詳細の追跡

## パフォーマンス最適化

### CDN活用
- 静的アセットのキャッシュ
- 地理的分散配信
- HTTP/2対応

### キャッシュ戦略
**ヘッダー設定**: `public/_headers`
```
/assets/*
  Cache-Control: public, max-age=31536000, immutable

/*.css
  Cache-Control: public, max-age=31536000, immutable

/*.js
  Cache-Control: public, max-age=31536000, immutable
```

### バンドル最適化
- Code Splitting
- Tree Shaking
- 圧縮・最小化

## セキュリティ

### HTTPS強制
- Cloudflare SSL/TLS設定
- HTTP→HTTPSリダイレクト

### セキュリティヘッダー
**設定**: `public/_headers`
```
/*
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  X-XSS-Protection: 1; mode=block
  Referrer-Policy: strict-origin-when-cross-origin
```

### 認証セキュリティ
- Basic認証の適切な実装
- パスワード管理
- セッション管理

## 災害対策

### バックアップ戦略
- Cloudflare D1自動バックアップ
- Gitによるソースコード管理
- 定期的なデータエクスポート

### 復旧手順
1. **インシデント検知**
2. **影響範囲調査**
3. **バックアップからの復旧**
4. **サービス復旧確認**
5. **ポストモーテム実施**

## トラブルシューティング

### よくある問題

#### ビルドエラー
```bash
# 依存関係の再インストール
rm -rf node_modules package-lock.json
npm install

# 型チェックエラー
npm run typecheck
```

#### デプロイエラー
```bash
# Wranglerログ確認
wrangler pages deployment list

# ローカルビルド確認
npm run build
```

#### データベース接続エラー
```bash
# D1データベース状態確認
wrangler d1 list

# マイグレーション状態確認
wrangler d1 migrations list job_listings --remote
```

### ログ確認方法
```bash
# Cloudflare Workers ログ
wrangler tail

# Pages デプロイメントログ
wrangler pages deployment tail [deployment-id]
```

## CI/CD改善計画

### 自動化拡張
- 自動テスト実行
- コードカバレッジ測定
- セキュリティスキャン
- パフォーマンステスト

### 品質ゲート
- テスト成功率: 100%
- コードカバレッジ: 80%以上
- ビルド時間: 5分以内
- セキュリティスキャン: 脆弱性なし