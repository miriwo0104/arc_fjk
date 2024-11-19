import type { MetaFunction } from "@remix-run/cloudflare";

export const meta: MetaFunction = () => {
  return [
    { title: "求人一覧 | 飲食店の正社員求人・転職はエフジョブ求人" },
    {
      name: "description",
      content: "理想の転職を飲食業界のプロと一緒に実現するエフジョブ求人",
    },
    {
      property: "og:title",
      content: "求人一覧 | 飲食店の正社員求人・転職はエフジョブ求人",
    },
    {
      property: "og:description",
      content: "理想の転職を飲食業界のプロと一緒に実現するエフジョブ求人",
    },
    {
      property: "og:type",
      content: "article",
    },
    {
      property: "og:image",
      // NOTE: 関数外で現環境を特定する方法がぱっとわからなかったので、ハードコーディング使用
      // NOTE: 環境関係なく本番のR2を見に行くようにしている
      content: "https://public.fjob-kyujin.com/public/ogimage.png",
    },
    {
      property: "og:url",
      content: "https://fjob-kyujin.com/",
    },
    {
      name: "twitter:card",
      content: "summary_large_image",
    },
  ];
};
