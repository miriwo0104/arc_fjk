// index.tsx
import { useActionData, useNavigation, Form } from "@remix-run/react";
import { useState } from "react";
import DotFlashing from "~/components/DotFlashing";
import { ActionData, ValidationError } from "~/lib/csv/types";
import { action } from "./action";

export { action };

export default function Upload() {
  const [file, setFile] = useState<File | null>(null);
  const actionData = useActionData<ActionData>();
  const transition = useNavigation();
  const isSubmitting = transition.state === "submitting";

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const renderValidationErrors = (errors: Array<ValidationError>) => {
    const groupedErrors = errors.reduce(
      (
        acc: Record<
          string,
          {
            rowNumber: number;
            jobId: string;
            messages: string[];
          }
        >,
        error
      ) => {
        const key = `${error.rowNumber}-${error.jobId}`;
        if (!acc[key]) {
          acc[key] = {
            rowNumber: error.rowNumber,
            jobId: error.jobId,
            messages: [],
          };
        }
        acc[key].messages.push(error.message);
        return acc;
      },
      {}
    );
    return (
      <div className="w-full mt-4 p-4 bg-red-50 border border-red-200 rounded">
        <h3 className="text-red-700 font-semibold mb-2 text-left">
          検証エラー:
        </h3>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="bg-red-50">
                <th className="py-2 px-4 border text-center text-sm font-semibold text-red-700 w-24">
                  行数
                </th>
                <th className="py-2 px-4 border text-center text-sm font-semibold text-red-700 w-40">
                  求人ID
                </th>
                <th className="py-2 px-4 border text-left text-sm font-semibold text-red-700">
                  エラーメッセージ
                </th>
              </tr>
            </thead>
            <tbody>
              {Object.values(groupedErrors).map((group, index) => (
                <tr key={index}>
                  <td className="py-2 px-4 border text-center text-sm text-red-600">
                    {group.rowNumber}
                  </td>
                  <td className="py-2 px-4 border text-center text-sm text-red-600">
                    {group.jobId}
                  </td>
                  <td className="py-2 px-4 border text-left text-sm text-red-600">
                    {group.messages.map((message, msgIndex) => (
                      <div key={msgIndex}>{message}</div>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col items-center justify-center py-8 min-h-screen">
      <div className="w-full max-w-2xl px-4">
        <h1 className="text-3xl font-bold mb-8 text-center">
          <span className="block">エフジョブ</span>
          <span className="block mt-2">求人リストのCSVアップロード</span>
        </h1>

        <Form
          method="post"
          encType="multipart/form-data"
          className="flex flex-col items-center space-y-4"
          data-discover="true"
        >
          <label
            htmlFor="file"
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded cursor-pointer w-40 flex items-center justify-center"
          >
            ファイルを選択
            <input
              id="file"
              type="file"
              name="file"
              accept=".csv"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>

          <button
            type="submit"
            className={`bg-orange-500 text-white font-bold py-2 px-4 rounded w-40 h-10 flex items-center justify-center ${
              isSubmitting ? "cursor-not-allowed" : "hover:bg-orange-600"
            }`}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <div className="loader ease-linear rounded-full border-4 border-t-4 border-white h-6 w-6"></div>
            ) : (
              "アップロード"
            )}
          </button>

          <label className="flex items-center space-x-2">
            <input type="checkbox" name="deleteAll" className="form-checkbox" />
            <span>求人リストを空にしてから、データを入れる</span>
          </label>

          <p className="text-sm text-gray-600">
            ※エフジョブ求人に登録にtrueが入っていない行はインポートされません
          </p>
        </Form>

        {/* File selection display */}
        {file && (
          <div className="mt-4 text-center">
            <h2 className="text-xl font-bold">選択されたファイル:</h2>
            <p>{file.name}</p>
          </div>
        )}

        {/* Loading state */}
        {isSubmitting && (
          <div className="mt-4 text-center">
            <p>
              アップロード中です。少々時間がかかることがあります
              <DotFlashing />
            </p>
          </div>
        )}

        {/* Results and Errors */}
        {actionData && !isSubmitting && (
          <div className="text-center w-full mt-4">
            {actionData.success && (
              <div className="space-y-4">
                <div className="p-4 bg-green-50 border border-green-200 rounded">
                  <p className="text-green-700 text-center font-semibold">
                    {actionData.data.parsedData.length}
                    件のデータが保存されました。
                  </p>
                </div>
                {actionData.data.validationErrors &&
                  actionData.data.validationErrors.length > 0 &&
                  renderValidationErrors(actionData.data.validationErrors)}
              </div>
            )}
            {!actionData.success &&
              actionData.isValidationError &&
              renderValidationErrors(actionData.data as ValidationError[])}
          </div>
        )}
      </div>
    </div>
  );
}
