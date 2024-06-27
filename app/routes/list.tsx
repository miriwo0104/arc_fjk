import type { MetaFunction, LoaderFunctionArgs } from "@remix-run/cloudflare";
import { useEffect } from "react";
import { useScrollToAnchor } from "./components/useScrollToAnchor";
import { useInView } from "react-intersection-observer";
import Header from "./components/Header";
import Footer from "./components/Footer";
import TopicPath from "./components/TopicPath";
import Sidebar from "./components/list/Sidebar";
import SelectedArea from "./components/list/SelectedArea";
import ResultItem from "./components/list/ResultItem";
import Pagination from "./components/list/Pagination";
import ZeroFound from "./components/list/ZeroFound";
import SpFixedArea from "./components/list/SpFixedArea";
import Contact2 from "./components/top/Contact2";
import SpSearchButton from "./components/list/SpSearchButton";

import { useLoaderData } from "@remix-run/react";
import type { Masters } from "~/types";

export const meta: MetaFunction = () => {
  return [
    { title: "求人一覧 | エフジョブ求人" },
    {
      name: "description",
      content: "理想の転職を飲食業界のプロと一緒に実現するエフジョブ求人",
    },
    {
      property: "og:title",
      content: "求人一覧 | エフジョブ求人",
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
      content: "/ogimage.png",
    },
    {
      property: "og:url",
      content: "https://jobsearch.fs-job.net",
    },
    {
      name: "twitter:card",
      content: "summary_large_image",
    },
  ];
};

export const loader = async ({ context }: LoaderFunctionArgs) => {
  try {
    const [
      searchAreaCategories,
      searchAreas,
      serviceTypeCategories,
      serviceTypes,
      occupationTypeCategories,
      occupationTypes
    ] = await Promise.all([
      context.db.search_area_categories.findMany(),
      context.db.search_areas.findMany({
        orderBy: [
          { search_area_category_id: 'asc' },
          { display_order: 'asc' }
        ]
      }),
      context.db.service_type_categories.findMany(),
      context.db.service_types.findMany({
        orderBy: [
          { service_type_category_id: 'asc' },
          { display_order: 'asc' }
        ]
      }),
      context.db.occupation_type_categories.findMany(),
      context.db.occupation_types.findMany({
        orderBy: [
          { occupation_type_category_id: 'asc' },
          { display_order: 'asc' }
        ]
      }),
    ]);
    return {
      searchAreaCategories,
      searchAreas,
      serviceTypeCategories,
      serviceTypes,
      occupationTypeCategories,
      occupationTypes,
    };
  } catch (error) {
    console.error("Failed to load masters:", error);
    throw new Response("Internal Server Error", { status: 500 });
  }
}

export default function Result() {
  const { scrollToAnchor } = useScrollToAnchor({ smooth: true });
  useEffect(() => {
    scrollToAnchor();
  }, [scrollToAnchor]);

  const { ref, inView } = useInView({
    root: null,
    rootMargin: "-1% 0% -99% 0%",
    threshold: 0,
  });

  const masters = useLoaderData<Masters>();

  return (
    <div>
      <Header></Header>
      <TopicPath>
        <li>
          <a href="/">TOP</a>
        </li>
        <li>求人一覧</li>
      </TopicPath>
      <main ref={ref}>
        <div className="px-4 mt-14 pb-20 md:px-7 md:pb-[104px]">
          <div className="md:grid md:grid-cols-[1fr_238px] md:gap-10 md:max-w-[1040px] md:mx-auto">
            <section>
              <h2 className="mb-8 text-center text-[32px] leading-normal font-black md:text-5xl md:leading-normal">
                求人一覧
              </h2>
              <div className="my-8">
                <SelectedArea></SelectedArea>
              </div>
              <div className="md:hidden flex justify-center mt-8 mb-14 [&>button]:w-[280px]">
                <SpSearchButton></SpSearchButton>
              </div>
              <div className="flex items-center justify-between mt-8 mb-6">
                <p className="text-sm font-bold leading-normal">
                  <strong className="mr-1 text-2xl text-primary font-bold">
                    1,000
                  </strong>
                  件中 <strong className="mx-1 text-lg font-bold">1〜20</strong>
                  件表示
                </p>
                <div className="relative text-sm leading-tight font-bold rounded border-[1.5px] border-default bg-gray-light">
                  <select
                    name=""
                    id=""
                    className="relative bg-transparent z-10 py-2 pl-5 pr-10"
                  >
                    <option value="">並び順</option>
                    <option value="">新着順</option>
                    <option value="">更新順</option>
                  </select>
                  <svg className="absolute right-4 top-[50%] translate-y-[-50%] block w-3 h-3 mx-auto fill-default">
                    <use xlinkHref="/symbol-defs.svg#icon-chevron-bottom"></use>
                  </svg>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-6">
                <ResultItem
                  company="株式会社サンプル屋"
                  title="【急募！経験者優遇】人気のラーメン店で店長候補を募集"
                  payment="24.0万〜40.0万"
                  location="東京都世田谷区"
                  holiday="月9回公休（2月のみ8回）　有給休暇はテキストテキストテキストテキストテキスト"
                  linkUrl="/detail"
                >
                  <li>店長候補</li>
                  <li>ラーメン / つけ麺</li>
                </ResultItem>
                <ResultItem
                  company="株式会社サンプル屋"
                  title="【急募！経験者優遇】人気のラーメン店で店長候補を募集"
                  payment="24.0万〜40.0万"
                  location="東京都世田谷区"
                  holiday="月9回公休（2月のみ8回）　有給休暇はテキストテキストテキストテキストテキスト"
                  linkUrl="/detail"
                >
                  <li>店長候補</li>
                  <li>ラーメン / つけ麺</li>
                  <li>このタグは</li>
                  <li>増えても</li>
                  <li>大丈夫</li>
                </ResultItem>
                <ResultItem
                  company="株式会社サンプル屋"
                  title="【急募！経験者優遇】人気のラーメン店で店長候補を募集"
                  payment="24.0万〜40.0万"
                  location="東京都世田谷区"
                  holiday="月9回公休（2月のみ8回）　有給休暇はテキストテキストテキストテキストテキスト"
                  linkUrl="/detail"
                >
                  <li>店長候補</li>
                  <li>ラーメン / つけ麺</li>
                </ResultItem>
                <ResultItem
                  company="株式会社サンプル屋"
                  title="【急募！経験者優遇】人気のラーメン店で店長候補を募集"
                  payment="24.0万〜40.0万"
                  location="東京都世田谷区"
                  holiday="月9回公休（2月のみ8回）　有給休暇はテキストテキストテキストテキストテキスト"
                  linkUrl="/detail"
                >
                  <li>店長候補</li>
                  <li>ラーメン / つけ麺</li>
                  <li>このタグは</li>
                  <li>増えても</li>
                  <li>大丈夫</li>
                </ResultItem>
                <ResultItem
                  company="株式会社サンプル屋"
                  title="【急募！経験者優遇】人気のラーメン店で店長候補を募集"
                  payment="24.0万〜40.0万"
                  location="東京都世田谷区"
                  holiday="月9回公休（2月のみ8回）　有給休暇はテキストテキストテキストテキストテキスト"
                  linkUrl="/detail"
                >
                  <li>店長候補</li>
                  <li>ラーメン / つけ麺</li>
                </ResultItem>
                <ResultItem
                  company="株式会社サンプル屋"
                  title="【急募！経験者優遇】人気のラーメン店で店長候補を募集"
                  payment="24.0万〜40.0万"
                  location="東京都世田谷区"
                  holiday="月9回公休（2月のみ8回）　有給休暇はテキストテキストテキストテキストテキスト"
                  linkUrl="/detail"
                >
                  <li>店長候補</li>
                  <li>ラーメン / つけ麺</li>
                  <li>このタグは</li>
                  <li>増えても</li>
                  <li>大丈夫</li>
                </ResultItem>
                <ResultItem
                  company="株式会社サンプル屋"
                  title="【急募！経験者優遇】人気のラーメン店で店長候補を募集"
                  payment="24.0万〜40.0万"
                  location="東京都世田谷区"
                  holiday="月9回公休（2月のみ8回）　有給休暇はテキストテキストテキストテキストテキスト"
                  linkUrl="/detail"
                >
                  <li>店長候補</li>
                  <li>ラーメン / つけ麺</li>
                </ResultItem>
                <ResultItem
                  company="株式会社サンプル屋"
                  title="【急募！経験者優遇】人気のラーメン店で店長候補を募集"
                  payment="24.0万〜40.0万"
                  location="東京都世田谷区"
                  holiday="月9回公休（2月のみ8回）　有給休暇はテキストテキストテキストテキストテキスト"
                  linkUrl="/detail"
                >
                  <li>店長候補</li>
                  <li>ラーメン / つけ麺</li>
                  <li>このタグは</li>
                  <li>増えても</li>
                  <li>大丈夫</li>
                </ResultItem>
                <ResultItem
                  company="株式会社サンプル屋"
                  title="【急募！経験者優遇】人気のラーメン店で店長候補を募集"
                  payment="24.0万〜40.0万"
                  location="東京都世田谷区"
                  holiday="月9回公休（2月のみ8回）　有給休暇はテキストテキストテキストテキストテキスト"
                  linkUrl="/detail"
                >
                  <li>店長候補</li>
                  <li>ラーメン / つけ麺</li>
                </ResultItem>
                <ResultItem
                  company="株式会社サンプル屋"
                  title="【急募！経験者優遇】人気のラーメン店で店長候補を募集"
                  payment="24.0万〜40.0万"
                  location="東京都世田谷区"
                  holiday="月9回公休（2月のみ8回）　有給休暇はテキストテキストテキストテキストテキスト"
                  linkUrl="/detail"
                >
                  <li>店長候補</li>
                  <li>ラーメン / つけ麺</li>
                  <li>このタグは</li>
                  <li>増えても</li>
                  <li>大丈夫</li>
                </ResultItem>
                <ResultItem
                  company="株式会社サンプル屋"
                  title="【急募！経験者優遇】人気のラーメン店で店長候補を募集"
                  payment="24.0万〜40.0万"
                  location="東京都世田谷区"
                  holiday="月9回公休（2月のみ8回）　有給休暇はテキストテキストテキストテキストテキスト"
                  linkUrl="/detail"
                >
                  <li>店長候補</li>
                  <li>ラーメン / つけ麺</li>
                </ResultItem>
                <ResultItem
                  company="株式会社サンプル屋"
                  title="【急募！経験者優遇】人気のラーメン店で店長候補を募集"
                  payment="24.0万〜40.0万"
                  location="東京都世田谷区"
                  holiday="月9回公休（2月のみ8回）　有給休暇はテキストテキストテキストテキストテキスト"
                  linkUrl="/detail"
                >
                  <li>店長候補</li>
                  <li>ラーメン / つけ麺</li>
                  <li>このタグは</li>
                  <li>増えても</li>
                  <li>大丈夫</li>
                </ResultItem>
                <ResultItem
                  company="株式会社サンプル屋"
                  title="【急募！経験者優遇】人気のラーメン店で店長候補を募集"
                  payment="24.0万〜40.0万"
                  location="東京都世田谷区"
                  holiday="月9回公休（2月のみ8回）　有給休暇はテキストテキストテキストテキストテキスト"
                  linkUrl="/detail"
                >
                  <li>店長候補</li>
                  <li>ラーメン / つけ麺</li>
                </ResultItem>
                <ResultItem
                  company="株式会社サンプル屋"
                  title="【急募！経験者優遇】人気のラーメン店で店長候補を募集"
                  payment="24.0万〜40.0万"
                  location="東京都世田谷区"
                  holiday="月9回公休（2月のみ8回）　有給休暇はテキストテキストテキストテキストテキスト"
                  linkUrl="/detail"
                >
                  <li>店長候補</li>
                  <li>ラーメン / つけ麺</li>
                  <li>このタグは</li>
                  <li>増えても</li>
                  <li>大丈夫</li>
                </ResultItem>
                <ResultItem
                  company="株式会社サンプル屋"
                  title="【急募！経験者優遇】人気のラーメン店で店長候補を募集"
                  payment="24.0万〜40.0万"
                  location="東京都世田谷区"
                  holiday="月9回公休（2月のみ8回）　有給休暇はテキストテキストテキストテキストテキスト"
                  linkUrl="/detail"
                >
                  <li>店長候補</li>
                  <li>ラーメン / つけ麺</li>
                </ResultItem>
                <ResultItem
                  company="株式会社サンプル屋"
                  title="【急募！経験者優遇】人気のラーメン店で店長候補を募集"
                  payment="24.0万〜40.0万"
                  location="東京都世田谷区"
                  holiday="月9回公休（2月のみ8回）　有給休暇はテキストテキストテキストテキストテキスト"
                  linkUrl="/detail"
                >
                  <li>店長候補</li>
                  <li>ラーメン / つけ麺</li>
                  <li>このタグは</li>
                  <li>増えても</li>
                  <li>大丈夫</li>
                </ResultItem>
                <ResultItem
                  company="株式会社サンプル屋"
                  title="【急募！経験者優遇】人気のラーメン店で店長候補を募集"
                  payment="24.0万〜40.0万"
                  location="東京都世田谷区"
                  holiday="月9回公休（2月のみ8回）　有給休暇はテキストテキストテキストテキストテキスト"
                  linkUrl="/detail"
                >
                  <li>店長候補</li>
                  <li>ラーメン / つけ麺</li>
                </ResultItem>
                <ResultItem
                  company="株式会社サンプル屋"
                  title="【急募！経験者優遇】人気のラーメン店で店長候補を募集"
                  payment="24.0万〜40.0万"
                  location="東京都世田谷区"
                  holiday="月9回公休（2月のみ8回）　有給休暇はテキストテキストテキストテキストテキスト"
                  linkUrl="/detail"
                >
                  <li>店長候補</li>
                  <li>ラーメン / つけ麺</li>
                  <li>このタグは</li>
                  <li>増えても</li>
                  <li>大丈夫</li>
                </ResultItem>
                <ResultItem
                  company="株式会社サンプル屋"
                  title="【急募！経験者優遇】人気のラーメン店で店長候補を募集"
                  payment="24.0万〜40.0万"
                  location="東京都世田谷区"
                  holiday="月9回公休（2月のみ8回）　有給休暇はテキストテキストテキストテキストテキスト"
                  linkUrl="/detail"
                >
                  <li>店長候補</li>
                  <li>ラーメン / つけ麺</li>
                </ResultItem>
                <ResultItem
                  company="株式会社サンプル屋"
                  title="【急募！経験者優遇】人気のラーメン店で店長候補を募集"
                  payment="24.0万〜40.0万"
                  location="東京都世田谷区"
                  holiday="月9回公休（2月のみ8回）　有給休暇はテキストテキストテキストテキストテキスト"
                  linkUrl="/detail"
                >
                  <li>店長候補</li>
                  <li>ラーメン / つけ麺</li>
                  <li>このタグは</li>
                  <li>増えても</li>
                  <li>大丈夫</li>
                </ResultItem>
                {/* 検索結果0件の時 */}
                <ZeroFound></ZeroFound>
              </div>
              <Pagination></Pagination>
            </section>
            <aside>
              <Sidebar masters={masters}></Sidebar>
            </aside>
          </div>
        </div>
        <Contact2></Contact2>
      </main>
      <Footer></Footer>
      {inView && <SpFixedArea></SpFixedArea>}
    </div>
  );
}
