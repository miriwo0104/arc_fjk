# セキュリティ仕様書

## 概要
FJOB求人サイトのセキュリティ対策とセキュリティ要件の仕様書です。

## セキュリティ要件

### 基本方針
1. **機密性（Confidentiality）**: 権限のないアクセスからの保護
2. **完全性（Integrity）**: データの改ざん防止
3. **可用性（Availability）**: サービスの継続的な提供

### コンプライアンス
- 個人情報保護法
- GDPR（該当する場合）
- 業界標準セキュリティガイドライン

## 認証・認可

### Basic認証
**実装場所**: `app/root.tsx:31-47`

**設定**:
- Username: `fjob`
- Password: `arcana`
- エンコーディング: Base64

**適用範囲**:
- **本番環境**: `/upload/job-listings`パスのみ
- **開発・ステージング環境**: 全体

```typescript
const isAuthorized = (request: Request, context: { cloudflare: { env: Env } }) => {
  const header = request.headers.get("Authorization");
  if (!header) return false;
  
  const base64 = header.replace("Basic ", "");
  const decoded = atob(base64);
  const [username, password] = decoded.split(":");
  
  return (
    username === context.cloudflare.env.BASIC_AUTH_ID &&
    password === context.cloudflare.env.BASIC_AUTH_PASS
  );
};
```

### 環境変数による認証管理
```bash
BASIC_AUTH_ID=fjob
BASIC_AUTH_PASS=arcana
ENVIRONMENT=production|preview|local
```

## データセキュリティ

### データベースセキュリティ

#### アクセス制御
- Cloudflare D1の内蔵セキュリティ機能
- Workers環境での実行に限定
- API キーベースの認証

#### データ暗号化
- 保存時暗号化: Cloudflare D1標準機能
- 転送時暗号化: HTTPS/TLS 1.2+

#### SQLインジェクション対策
- Prisma ORMによるパラメータ化クエリ
- 生SQLの使用禁止
- 入力値の検証・サニタイズ

```typescript
// 安全なクエリ実装例
const jobs = await db.job.findMany({
  where: {
    title: {
      contains: searchQuery, // Prismaが自動的にエスケープ
    },
  },
});
```

### 入力データ検証

#### CSVアップロード検証
**実装場所**: `app/lib/csv/validation.ts`

```typescript
// バリデーション項目
- 必須フィールドチェック
- データ型検証
- 文字数制限
- メールアドレス形式検証
- 外部キー参照検証
```

#### XSS対策
- React標準のエスケープ機能
- `dangerouslySetInnerHTML`の使用禁止
- Content Security Policy設定

#### ファイルアップロードセキュリティ
```typescript
// ファイル検証
const allowedTypes = ['text/csv', 'application/csv'];
const maxFileSize = 10 * 1024 * 1024; // 10MB

if (!allowedTypes.includes(file.type)) {
  throw new Error('許可されていないファイル形式です');
}

if (file.size > maxFileSize) {
  throw new Error('ファイルサイズが上限を超えています');
}
```

## ネットワークセキュリティ

### HTTPS/TLS設定
- TLS 1.2以上の強制
- HSTS（HTTP Strict Transport Security）
- 証明書の自動更新

### セキュリティヘッダー
**設定場所**: `public/_headers`

```
/*
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  X-XSS-Protection: 1; mode=block
  Referrer-Policy: strict-origin-when-cross-origin
  Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' *.googletagmanager.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: *.cloudflare.com; connect-src 'self' *.sentry.io
  Permissions-Policy: geolocation=(), microphone=(), camera=()
```

### CORS設定
- 明示的なオリジン許可
- プリフライトリクエスト対応
- 認証情報の適切な処理

## アプリケーションセキュリティ

### エラーハンドリング
**実装場所**: `app/components/root/RootErrorBoundary.tsx`

```typescript
// 本番環境では詳細なエラー情報を隠蔽
const showTechnicalDetails = !isProduction;

if (showTechnicalDetails) {
  // 開発環境: 詳細なエラー情報を表示
  return <DetailedErrorPage error={error} />;
} else {
  // 本番環境: 一般的なエラーメッセージのみ
  return <GenericErrorPage />;
}
```

### ログセキュリティ
- 機密情報のログ出力禁止
- パスワード・トークンのマスキング
- 適切なログレベル設定

### セッション管理
- セッション固定攻撃対策
- セッションタイムアウト設定
- セキュアなクッキー設定

## インフラセキュリティ

### Cloudflare セキュリティ機能

#### DDoS Protection
- 自動DDoS攻撃防御
- レート制限設定
- 異常トラフィック検出

#### Web Application Firewall (WAF)
- SQLインジェクション防御
- XSS攻撃防御
- OWASP Top 10対策

#### Bot Management
- 悪意のあるボット検出
- 自動化攻撃防御
- CAPTCHAチャレンジ

### 環境分離
```
本番環境 ← 完全分離 → ステージング環境 ← 分離 → 開発環境
```

- 各環境で独立したリソース
- アクセス権限の適切な設定
- データの環境間移行禁止

## 監視・ログ

### セキュリティ監視

#### Sentry統合
**設定**: `app/entry.server.tsx`, `app/entry.client.tsx`

```typescript
Sentry.init({
  dsn: SENTRY_DSN,
  environment: process.env.NODE_ENV,
  beforeSend(event) {
    // 機密情報のフィルタリング
    if (event.exception) {
      // パスワードやAPIキーを除去
      filterSensitiveData(event);
    }
    return event;
  },
});
```

#### ログ監視項目
- 認証失敗
- 異常なアクセスパターン
- ファイルアップロード失敗
- データベースエラー
- パフォーマンス異常

### アラート設定
- 連続認証失敗
- 大量リクエスト
- エラー率閾値超過
- システムリソース不足

## 脆弱性管理

### 依存関係管理
```bash
# セキュリティ監査実行
npm audit

# 脆弱性修正
npm audit fix

# 高リスク脆弱性確認
npm audit --audit-level high
```

### 定期的なセキュリティチェック
- 月次依存関係更新
- 四半期セキュリティ監査
- 年次ペネトレーションテスト

### 脆弱性対応プロセス
1. **発見**: 監査・レポート
2. **評価**: リスクアセスメント
3. **対応**: パッチ適用・回避策
4. **検証**: 修正確認
5. **報告**: ステークホルダー通知

## データプライバシー

### 個人情報保護
- 最小限のデータ収集
- 目的外利用の禁止
- データ保持期間の制限

### GDPR対応（該当時）
- データ処理の合法性確保
- データ主体の権利保護
- プライバシーバイデザイン

### データ削除
```sql
-- 個人情報を含む求人データの論理削除
UPDATE jobs 
SET is_active = false, 
    contact_email = NULL, 
    contact_phone = NULL 
WHERE id = ?;
```

## インシデント対応

### セキュリティインシデント対応手順
1. **検知・報告**
2. **初期対応**: サービス停止判断
3. **影響調査**: 被害範囲特定
4. **封じ込め**: 攻撃の無力化
5. **復旧**: サービス正常化
6. **事後分析**: 再発防止策

### エスカレーション
- 軽微: 開発チーム対応
- 中程度: 管理者・セキュリティ担当者
- 重大: 経営層・外部専門家

## セキュリティテスト

### 定期テスト項目
- 認証バイパステスト
- SQLインジェクションテスト
- XSSテスト
- ファイルアップロード脆弱性テスト
- セッション管理テスト

### 自動化テスト
```typescript
// セキュリティテスト例
describe('Security Tests', () => {
  test('未認証アクセスをブロック', async () => {
    const response = await request('/upload/job-listings');
    expect(response.status).toBe(401);
  });

  test('SQLインジェクション耐性', async () => {
    const maliciousInput = "'; DROP TABLE jobs; --";
    const response = await searchJobs(maliciousInput);
    expect(response.jobs).toBeDefined();
  });
});
```

## コンプライアンス

### 監査対応
- セキュリティ設定の文書化
- アクセスログの保持
- 変更履歴の記録

### 報告義務
- セキュリティインシデント報告
- データ侵害通知
- 法的要件への対応

## セキュリティトレーニング

### 開発者教育
- セキュアコーディング研修
- 脆弱性事例学習
- セキュリティツール使用方法

### 定期的な意識向上
- セキュリティニュースの共有
- 攻撃手法の学習
- ベストプラクティスの更新