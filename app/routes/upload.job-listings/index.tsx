import { useActionData, useNavigation, Form } from "@remix-run/react";
import { useState } from "react";
import DotFlashing from "~/components/DotFlashing";
import { ActionData } from "~/lib/csv/types";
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

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-3xl font-bold mb-4 text-center">
        <span className="pb-1">エフジョブ</span>
        <br />
        <span className="">求人リストのCSVアップロード</span>
      </h1>
      <Form
        method="post"
        encType="multipart/form-data"
        className="flex flex-col items-center space-y-4 w-full md:w-1/2"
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
          <input type="checkbox" name="truncate" className="form-checkbox" />
          <span>求人リストを空にしてから、データを入れる</span>
        </label>
        <p className="flex items-center space-x-2">
          ※エフジョブ求人に登録にtrueが入っていない行はインポートされません
        </p>
      </Form>
      <div className="relative mt-4 w-full md:w-1/2">
        <div className="h-16 flex items-center justify-center">
          {file && (
            <div className="text-center">
              <h2 className="text-xl font-bold">選択されたファイル:</h2>
              <p>{file.name}</p>
            </div>
          )}
        </div>
        <div className="h-16 flex items-center justify-center">
          {isSubmitting && (
            <div className="text-center">
              <p>
                アップロード中です。少々時間がかかることがあります
                <DotFlashing />
              </p>
            </div>
          )}
          {actionData && !isSubmitting && (
            <div className="text-center w-full">
              {actionData.success && actionData.data.parsedData && (
                <p className="text-green text-center font-bold">
                  {actionData.data.parsedData.length}
                  件のデータが保存されました。
                </p>
              )}
              {actionData.success && actionData.data.skipped.length > 0 && (
                <p className="text-yellow-400 text-center font-bold">
                  {actionData.data.skipped.length}
                  件のデータがスキップされました。
                </p>
              )}
              {!actionData.success && actionData.data && (
                <div className="text-red-500 text-center font-bold">
                  <div className="overflow-auto mt-14 max-h-32 p-4 bg-white shadow-lg">
                    <p>{actionData.data}</p>
                    {actionData.stack && (
                      <pre className="text-xs text-left whitespace-pre-wrap">
                        {actionData.stack}
                      </pre>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
