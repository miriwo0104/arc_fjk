import { createRemixStub } from "@remix-run/testing";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, vi } from "vitest";
import { csvFieldDefinitions } from "~/lib/csv/fieldDefinitions";
import Upload, { action } from "~/routes/upload.job-listings";

describe("CSV Import Feature", () => {
  // Generate CSV headers from csvFieldDefinitions
  const csvHeaders = Object.keys(csvFieldDefinitions).concat([
    "エフジョブ求人に登録",
  ]);

  // Simple valid CSV string
  const validCSVContent = `${csvHeaders.join(
    ","
  )}\nJOB001,KEY001,募集中,false,true,テストエンジニア,テスト株式会社,エンジニア,300000,範囲表示,13,渋谷区,true`;

  // Invalid CSV with missing fields
  const invalidCSVContent = `求人ID,求人キー,エフジョブ求人に登録\nJOB001,KEY001,true`;

  // mock context
  const mockContext = {
    cloudflare: {
      env: {
        BUCKET: {
          put: vi.fn(),
          get: vi.fn(),
        },
      },
    },
    db: {
      jobs: {
        findFirst: vi.fn(),
        createMany: vi.fn(),
      },
      job_service_types: {
        createMany: vi.fn(),
      },
      service_types: {
        findMany: vi.fn(),
      },
      occupation_types: {
        findMany: vi.fn(),
      },
      search_areas: {
        findMany: vi.fn(),
      },
      prefectures: {
        findMany: vi.fn(),
      },
    },
  };

  // mock action wrapper include context
  const mockActionWithContext = async ({
    request,
    params,
  }: {
    request: Request;
    params: any;
  }) => {
    return action({
      request,
      params,
      context: mockContext as any,
    });
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders the upload form with all elements", () => {
    const RemixStub = createRemixStub([
      {
        path: "/",
        Component: Upload,
        action: mockActionWithContext,
      },
    ]);

    render(<RemixStub />);

    // Check for main elements
    expect(screen.getByText("エフジョブ")).toBeInTheDocument();
    expect(screen.getByLabelText(/ファイルを選択/)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "アップロード" })
    ).toBeInTheDocument();
    expect(screen.getByRole("checkbox")).toBeInTheDocument();
    expect(screen.getByText(/求人リストを空にしてから/)).toBeInTheDocument();
  });

  it("handles file selection", async () => {
    const RemixStub = createRemixStub([
      {
        path: "/",
        Component: Upload,
      },
    ]);

    render(<RemixStub />);

    const file = new File([validCSVContent], "test.csv", { type: "text/csv" });
    const input = screen.getByLabelText(/ファイルを選択/) as HTMLInputElement;

    await userEvent.upload(input, file);

    expect(input.files?.[0]).toBeTruthy();
    expect(input.files?.[0].name).toBe("test.csv");
    expect(screen.getByText("test.csv")).toBeInTheDocument();
  });

  it("handles successful CSV upload", async () => {
    const mockAction = vi.fn().mockResolvedValue({
      success: true,
      data: {
        parsedData: [{ job_id: "JOB001" }],
        skipped: [],
        validationErrors: [],
      },
    });

    const RemixStub = createRemixStub([
      {
        path: "/",
        Component: Upload,
        action: mockAction,
      },
    ]);

    render(<RemixStub />);

    const file = new File([validCSVContent], "test.csv", { type: "text/csv" });
    const input = screen.getByLabelText(/ファイルを選択/);
    await userEvent.upload(input, file);

    const submitButton = screen.getByRole("button", { name: "アップロード" });
    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(
        screen.getByText(/1件のデータが保存されました/)
      ).toBeInTheDocument();
    });
  });

  it("shows loading state during upload", async () => {
    const mockAction = vi.fn().mockImplementation(() => {
      return new Promise((resolve) => setTimeout(resolve, 100));
    });

    const RemixStub = createRemixStub([
      {
        path: "/",
        Component: Upload,
        action: mockAction,
      },
    ]);

    render(<RemixStub />);

    const file = new File([validCSVContent], "test.csv", { type: "text/csv" });
    const input = screen.getByLabelText(/ファイルを選択/);
    await userEvent.upload(input, file);

    const submitButton = screen.getByRole("button", { name: "アップロード" });
    await userEvent.click(submitButton);

    expect(screen.getByText(/アップロード中です/)).toBeInTheDocument();
  });

  it("displays validation errors for invalid CSV", async () => {
    const mockAction = vi.fn().mockResolvedValue({
      success: false,
      data: [
        {
          rowNumber: 1,
          jobId: "JOB001",
          message: "必須フィールドが不足しています",
        },
      ],
      isValidationError: true,
    });

    const RemixStub = createRemixStub([
      {
        path: "/",
        Component: Upload,
        action: mockAction,
      },
    ]);

    render(<RemixStub />);

    const file = new File([invalidCSVContent], "test.csv", {
      type: "text/csv",
    });
    const input = screen.getByLabelText(/ファイルを選択/);
    await userEvent.upload(input, file);

    const submitButton = screen.getByRole("button", { name: "アップロード" });
    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText("検証エラー:")).toBeInTheDocument();
      expect(
        screen.getByText("必須フィールドが不足しています")
      ).toBeInTheDocument();
    });
  });
});
