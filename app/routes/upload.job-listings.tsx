import { Form, useActionData, json } from "@remix-run/react";
import { useState } from "react";
import { parse } from "csv-parse/sync";
import type { ActionFunctionArgs } from "@remix-run/node";


type ActionData = {
  success?: boolean;
  data?: [];
  error?: string;
};

export default function Upload() {
  const [file, setFile] = useState<File | null>(null);
  const actionData = useActionData<ActionData>();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen"> {/* 中央揃えとレスポンシブ対応 */}
      <h1 className="text-3xl font-bold mb-4 text-center"><span className="pb-1">エフジョブ</span><br/><span className="">求人リストのCSVアップロード</span></h1>
      <Form method="post" encType="multipart/form-data" className="flex flex-col items-center space-y-4 w-full md:w-1/2">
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
          className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded w-40"
        >
          アップロード
        </button>
      </Form>
      {file && (
        <div className="mt-4 text-center"> {/* 中央揃え */}
          <h2 className="text-xl font-bold">選択されたファイル:</h2>
          <p>{file.name}</p>
        </div>
      )}
      {actionData && (
        <pre className="mt-4 w-full md:w-1/2"> {/* フォームの幅を調整 */}
          {JSON.stringify(actionData, null, 2)}
        </pre>
      )}
    </div>
  );
}

export const action = async ({ request, context }: ActionFunctionArgs & { context })  => {
  const formData = await request.formData();
  const file = formData.get("file") as File; // File型にキャスト

  if (!file) {
    return json({ error: "Invalid file" }, { status: 400 });
  }

  const buffer = await file.arrayBuffer();

  // R2 にファイルを保存 (Workers API)
  await context.cloudflare.env.BUCKET.put(file.name, buffer, {
    httpMetadata: {
      contentType: file.type,
    },
  });

  // R2 からファイルを取得するための署名付き URL を生成
  const object = await context.cloudflare.env.BUCKET.get(file.name);

  const text = await object.text();
  // const result = Papa.parse(text, { header: true });
  const parsedData = parse(text, { columns: true });

  return json(parsedData);
};
