import type { MetaFunction } from "@remix-run/cloudflare";
import Header from "./components/Header";
import Footer from "./components/Footer";
import TopicPath from "./components/TopicPath";
import Sidebar from "./components/list/Sidebar";
import SelectedArea from "./components/list/SelectedArea";
import ResultItem from "./components/list/ResultItem";
import Pagination from "./components/list/Pagination";
import ZeroFound from "./components/list/ZeroFound";
import SpFixedArea from "./components/list/SpFixedArea";

export const meta: MetaFunction = () => {
  return [
    { title: "求人一覧 | エフジョブ求人" },
    {
      name: "description",
      content: "理想の転職を飲食業界のプロと一緒に実現するエフジョブ求人",
    },
  ];
};

export default function Result() {
  return (
    <div>
      <Header></Header>
      <TopicPath text="求人一覧"></TopicPath>
      <main className="px-4 py-20 md:px-7">
        <div className="md:grid md:grid-cols-[1fr_240px] md:gap-12 md:max-w-[1040px] md:mx-auto">
          <section>
            <h2 className="mb-6 text-center text-2xl font-bold">求人一覧</h2>
            <div className="my-10">
              <SelectedArea></SelectedArea>
            </div>
            <div className="flex items-center justify-between my-4">
              <p>
                <strong>1,000</strong>件中 <strong>1〜20</strong>件表示
              </p>
              <select name="" id="">
                <option value="">並び順</option>
              </select>
            </div>
            <div className="[&>article~article]:mt-5">
              <ResultItem
                imageUrl="https://t18.pimg.jp/090/673/888/1/90673888.jpg"
                company="株式会社サンプル屋"
                title="【急募！経験者優遇】人気のラーメン店で店長候補を募集"
                position="店長候補"
                genre="ラーメン/つけ麺"
                payment="24.0万〜40.0万"
                location="東京都世田谷区"
                detail="ラーメンメニューを中心に餃子、炒め物等の調理をお任せします。本格的な調理技術を身に付けることができます。※餃子などはセントラルキッチンから出来合いのものが届きます。テキストテキストテキスト..."
                linkUrl="/detail"
              ></ResultItem>
              <ResultItem
                imageUrl="https://t18.pimg.jp/090/673/888/1/90673888.jpg"
                company="株式会社サンプル屋"
                title="【急募！経験者優遇】人気のラーメン店で店長候補を募集"
                position="店長候補"
                genre="ラーメン/つけ麺"
                payment="24.0万〜40.0万"
                location="東京都世田谷区"
                detail="ラーメンメニューを中心に餃子、炒め物等の調理をお任せします。本格的な調理技術を身に付けることができます。※餃子などはセントラルキッチンから出来合いのものが届きます。テキストテキストテキスト..."
                linkUrl="/detail"
              ></ResultItem>
              {/* 検索結果0件の時 */}
              <ZeroFound></ZeroFound>
            </div>
            <Pagination></Pagination>
          </section>
          <aside>
            <Sidebar></Sidebar>
          </aside>
        </div>
      </main>
      <Footer></Footer>
      <SpFixedArea></SpFixedArea>
    </div>
  );
}
