# テスト仕様書

## 概要
FJOB求人サイトのテスト戦略とテスト実装の仕様書です。

## テスト戦略

### テストピラミッド
```
    E2E Tests
       |
  Integration Tests
       |
    Unit Tests
```

### テストレベル
1. **単体テスト（Unit Tests）**: 個別のコンポーネント・関数
2. **統合テスト（Integration Tests）**: コンポーネント間の連携
3. **E2Eテスト（End-to-End Tests）**: ユーザーシナリオ全体

## 技術スタック

### テストフレームワーク
- **Vitest**: メインテストランナー
- **@testing-library/react**: Reactコンポーネントテスト
- **@testing-library/jest-dom**: DOM要素のアサーション
- **@testing-library/user-event**: ユーザー操作シミュレーション
- **Happy DOM**: 軽量なDOM環境

### カバレッジ
- **@vitest/coverage-v8**: コードカバレッジ測定

### テスト設定
**ファイル**: `vitest.config.ts`
```typescript
export default defineConfig({
  test: {
    globals: true,
    environment: "happy-dom",
    setupFiles: ["./test/setup.ts"],
    coverage: {
      reporter: ["text", "json", "html"],
      exclude: [
        "node_modules/",
        "test/",
        "build/",
      ],
    },
  },
});
```

## テストディレクトリ構成

```
test/
├── setup.ts                # テスト環境設定
├── test-utils.tsx          # テストユーティリティ
├── test-type.ts            # テスト用型定義
├── unit/                   # 単体テスト
│   ├── components/         # コンポーネントテスト
│   ├── hooks/             # フックテスト
│   ├── converters.test.ts # コンバーター関数テスト
│   ├── database.test.ts   # データベース関数テスト
│   ├── formatSalary.test.ts # ユーティリティ関数テスト
│   ├── jobSorting.test.ts # ソート関数テスト
│   ├── parser.test.ts     # パーサーテスト
│   └── validation.test.ts # バリデーションテスト
├── integration/           # 統合テスト
│   ├── csv-import.test.tsx # CSVインポート機能
│   └── list-loader.test.tsx # 求人一覧ローダー
└── App.test.tsx           # アプリケーションテスト
```

## 単体テスト

### コンポーネントテスト

#### Badge.test.tsx
```typescript
describe('Badge', () => {
  test('正しいラベルを表示する', () => {
    render(<Badge label="テストバッジ" />);
    expect(screen.getByText('テストバッジ')).toBeInTheDocument();
  });

  test('クリックイベントが発火する', async () => {
    const handleClick = vi.fn();
    render(<Badge label="クリック" onClick={handleClick} />);
    
    await userEvent.click(screen.getByText('クリック'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
```

### フックテスト

#### useSelectionCount.test.ts
```typescript
describe('useSelectionCount', () => {
  test('初期状態では0を返す', () => {
    const { result } = renderHook(() => useSelectionCount([]));
    expect(result.current.count).toBe(0);
  });

  test('選択項目数を正しく計算する', () => {
    const items = ['item1', 'item2', 'item3'];
    const { result } = renderHook(() => useSelectionCount(items));
    expect(result.current.count).toBe(3);
  });
});
```

### ユーティリティ関数テスト

#### formatSalary.test.ts
```typescript
describe('formatSalary', () => {
  test('月給を正しくフォーマットする', () => {
    expect(formatSalary(250000, 300000, '月給')).toBe('月給25万円〜30万円');
  });

  test('年収を正しくフォーマットする', () => {
    expect(formatSalary(3000000, 4000000, '年収')).toBe('年収300万円〜400万円');
  });

  test('範囲なしの場合', () => {
    expect(formatSalary(250000, null, '月給')).toBe('月給25万円〜');
  });
});
```

#### validation.test.ts
```typescript
describe('CSV Validation', () => {
  test('有効なメールアドレスを検証', () => {
    expect(isValidEmail('test@example.com')).toBe(true);
    expect(isValidEmail('invalid-email')).toBe(false);
  });

  test('必須フィールドの検証', () => {
    const validRow = {
      title: '求人タイトル',
      company_name: '株式会社テスト',
      prefecture_code: '13',
    };
    expect(validateRequiredFields(validRow)).toHaveLength(0);

    const invalidRow = {
      title: '',
      company_name: '株式会社テスト',
    };
    expect(validateRequiredFields(invalidRow)).toContain('title');
  });
});
```

## 統合テスト

### CSV インポート機能テスト

#### csv-import.test.tsx
```typescript
describe('CSV Import Integration', () => {
  test('有効なCSVファイルをインポート', async () => {
    const csvContent = `title,company_name,prefecture_code
求人1,会社A,13
求人2,会社B,27`;

    const file = new File([csvContent], 'jobs.csv', { type: 'text/csv' });
    
    render(<CSVUploadComponent />);
    
    const fileInput = screen.getByLabelText('CSVファイル');
    await userEvent.upload(fileInput, file);
    
    const submitButton = screen.getByRole('button', { name: 'アップロード' });
    await userEvent.click(submitButton);
    
    await waitFor(() => {
      expect(screen.getByText('2件のデータをインポートしました')).toBeInTheDocument();
    });
  });
});
```

### 求人一覧ローダーテスト

#### list-loader.test.tsx
```typescript
describe('List Loader Integration', () => {
  test('検索条件に基づいて求人を取得', async () => {
    const mockJobs = [
      { id: '1', title: '求人1', company_name: '会社A' },
      { id: '2', title: '求人2', company_name: '会社B' },
    ];

    // モックデータの設定
    vi.mocked(getJobs).mockResolvedValue({
      jobs: mockJobs,
      pagination: { totalCount: 2, currentPage: 1 },
    });

    const request = new Request('http://localhost:3000/list?q=テスト');
    const context = { cloudflare: { env: mockEnv } };

    const response = await loader({ request, context });
    const data = await response.json();

    expect(data.jobs).toHaveLength(2);
    expect(data.jobs[0].title).toBe('求人1');
  });
});
```

## E2Eテスト

### ユーザーシナリオテスト
現在E2Eテストは未実装ですが、将来的に以下のシナリオを想定:

```typescript
// 将来的な実装例（Playwright使用を想定）
describe('求人検索フロー', () => {
  test('ユーザーが求人を検索して詳細を閲覧', async ({ page }) => {
    await page.goto('/');
    
    // 検索実行
    await page.fill('[data-testid=search-input]', 'エンジニア');
    await page.click('[data-testid=search-button]');
    
    // 結果確認
    await expect(page).toHaveURL(/\/list\?q=エンジニア/);
    await expect(page.locator('[data-testid=job-item]').first()).toBeVisible();
    
    // 詳細表示
    await page.click('[data-testid=job-item]').first();
    await expect(page.locator('[data-testid=job-detail]')).toBeVisible();
  });
});
```

## テスト実行

### 基本コマンド
```bash
# 全テスト実行
npm run test

# 監視モード
npm run test:watch

# カバレッジ付き実行
npm run test:coverage

# UIモードでテスト実行
npm run test:ui
```

### 特定テストの実行
```bash
# 特定ファイルのテスト
npm run test formatSalary.test.ts

# 特定のテストケース
npm run test -- --testNamePattern="正しくフォーマット"
```

## モック・スタブ

### データベースモック
```typescript
// test/setup.ts
import { vi } from 'vitest';

// データベースクライアントのモック
vi.mock('~/database/client', () => ({
  db: {
    job: {
      findMany: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
    },
  },
}));
```

### API モック
```typescript
// リクエスト・レスポンスのモック
const mockRequest = new Request('http://localhost:3000/test');
const mockContext = {
  cloudflare: {
    env: {
      ENVIRONMENT: 'test',
      DB: mockDB,
    },
  },
};
```

## テストデータ管理

### ファクトリ関数
```typescript
// test/test-utils.tsx
export const createMockJob = (overrides = {}) => ({
  id: 'job-1',
  title: 'テスト求人',
  company_name: 'テスト会社',
  prefecture_id: '13',
  occupation_type_id: 'occ-1',
  ...overrides,
});

export const createMockJobList = (count = 3) => 
  Array.from({ length: count }, (_, i) => createMockJob({ id: `job-${i + 1}` }));
```

### テストユーティリティ
```typescript
// test/test-utils.tsx
import { render } from '@testing-library/react';
import { EnvironmentProvider } from '~/context/EnvironmentContext';

export const renderWithProviders = (ui: React.ReactElement) => {
  return render(
    <EnvironmentProvider staticImageBucketEndpoint="http://localhost">
      {ui}
    </EnvironmentProvider>
  );
};
```

## カバレッジ目標

### 目標値
- **全体カバレッジ**: 80%以上
- **関数カバレッジ**: 85%以上
- **行カバレッジ**: 80%以上
- **分岐カバレッジ**: 75%以上

### 除外対象
- `node_modules/`
- `build/`
- `test/`
- 設定ファイル
- 型定義ファイル

## CI/CD でのテスト実行

### GitHub Actions（将来実装予定）
```yaml
name: Tests
on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '20'
      
      - run: npm ci
      - run: npm run typecheck
      - run: npm run lint
      - run: npm run test:coverage
      
      - name: Upload coverage reports
        uses: codecov/codecov-action@v3
```

## テスト品質管理

### レビュー観点
- テストケースの網羅性
- エッジケースの考慮
- モックの適切な使用
- 可読性・保守性
- パフォーマンス

### 継続的改善
- 定期的なテストレビュー
- カバレッジ改善計画
- テスト実行時間の最適化
- 不安定テストの修正