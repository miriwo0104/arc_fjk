import type { MetaFunction } from "@remix-run/cloudflare";
import { useEffect } from "react";
import { useScrollToAnchor } from "./components/useScrollToAnchor";
import Header from "./components/Header";
import Footer from "./components/Footer";
import TopicPath from "./components/TopicPath";
import Anchors from "./components/detail/Anchors";
import DetailTitle from "./components/detail/DetailTitle";
import Pickup from "./components/detail/Pickup";
import Introduction from "./components/detail/Introduction";
import Personality from "./components/detail/Personality";
import WorkOverview from "./components/detail/WorkOverview";
import Conditions from "./components/detail/Conditions";
import Target from "./components/detail/Target";
import Profile from "./components/detail/Profile";
import Treatment from "./components/detail/Treatment";
import Selection from "./components/detail/Selection";
import Remarks from "./components/detail/Remarks";
import MediumButton from "./components/MediumButton";
import DetailInquiry from "./components/detail/DetailInquiry";

export const meta: MetaFunction = () => {
  return [
    {
      title:
        "【賞与年2回】海外リゾートをイメージしたレストランでキッチンスタッフを募集 | エフジョブ求人",
    },
    {
      name: "description",
      content: "理想の転職を飲食業界のプロと一緒に実現するエフジョブ求人",
    },
    {
      property: "og:title",
      content:
        "【賞与年2回】海外リゾートをイメージしたレストランでキッチンスタッフを募集 | エフジョブ求人",
    },
    {
      property: "og:description",
      content: "理想の転職を飲食業界のプロと一緒に実現するエフジョブ求人",
    },
    {
      property: "og:type",
      content: "article",
    },
    // {
    //   property: "og:image",
    //   content: "/ogimage.png"
    // },
    // {
    //   property: "og:url",
    //   content: "urlが入る"
    // },
    {
      name: "twitter:card",
      content: "summary_large_image",
    },
  ];
};

export default function Result() {
  const { scrollToAnchor } = useScrollToAnchor({ smooth: true });
  useEffect(() => {
    scrollToAnchor();
  }, [scrollToAnchor]);
  const linkToInquiry = () => {
    location.href = "/inquiry";
  };

  return (
    <div>
      <Header></Header>
      <TopicPath>
        <li>
          <a href="/">TOP</a>
        </li>
        <li>
          【賞与年2回】海外リゾートをイメージしたレストランでキッチンスタッフを募集
        </li>
      </TopicPath>
      <main className="px-4 py-20 md:px-7">
        <div className="md:grid md:grid-cols-[1fr_240px] md:gap-12 md:max-w-[1040px] md:mx-auto">
          <section>
            <DetailTitle
              company="株式会社サンプル屋"
              title="【賞与年2回】海外リゾートをイメージしたレストランでキッチンスタッフを募集"
              position="店長候補"
              genre="ラーメン/つけ麺"
            ></DetailTitle>
            <div className="my-10 text-right">
              <MediumButton
                handler={linkToInquiry}
                text="この求人に問い合わせする"
              ></MediumButton>
            </div>
            <Pickup
              payment="24.0万円～40.0万円"
              holiday="月9回公休（2月のみ8回）、有給休暇：10日、その他休暇制度..."
              location="東京都世田谷区"
            ></Pickup>
            <Introduction imgUrl="https://t18.pimg.jp/090/673/888/1/90673888.jpg">
              外食事業（サンプルラーメン三軒茶屋店、池尻大橋店、中野店、吉祥寺店、三鷹店、国分寺店、都立大学店、自由が丘店
              <br />
              焼肉のサンプル
              巣鴨店、大塚店、日吉店、和光店、板橋店、成増店、練馬店）
            </Introduction>
            <Personality imgUrl="https://t18.pimg.jp/090/673/888/1/90673888.jpg">
              ・改善案やアイデアを考えるのが好きな方
              <br />
              ・マネジメントスキルを高めたい方
              <br />
              ・企画やマーケティングに興味がある方
              <br />
              ・実力で評価される環境で働きたい方
              <br />
              ・仲間とのつながりを大切にしたい方
              <br />
              ・家族や自分の時間をきちんと持ちたい方
            </Personality>
            <WorkOverview imgUrl="https://t18.pimg.jp/090/673/888/1/90673888.jpg">
              ラーメンメニューを中心に餃子、炒め物等の調理をお任せします。本格的な調理技術を身に付けることができます。※餃子などはセントラルキッチンから出来合いのも...が届きます。
              <br />
              <br />
              10:00出勤
              <br />
              ～11:00開店準備（POSレジ設定、仕込み補助、床掃除、座敷の掃除、トイレ掃除、テーブル周りの拭きあげ・セッティング、薬味類の補充、お茶作り、キッチンに配るダスター等の準備、ごはん炊き等）
              <br />
              ～14:00昼営業（遅番スタッフが出勤）
              <br />
              ～17:00（食事含む1時間の休憩、夜営業の準備（オープン準備とほぼ同様））
              <br />
              ～22:00閉店（早番は19:00頃退勤）
              <br />
              ～22:30閉店準備（売上金の確認、皿やグラス清掃等）
              <br />
              <br />
              グランドメニューはベースとしてあるものの、客層によって店舗オリジナルメニューを展開。店舗オリジナルメニューは現場で考案可能。
            </WorkOverview>
            <Profile></Profile>
            <Target></Target>
            <Conditions></Conditions>
            <Treatment></Treatment>
            <Selection></Selection>
            <Remarks></Remarks>
          </section>
          <aside>
            <Anchors></Anchors>
          </aside>
        </div>
      </main>
      <Footer></Footer>
      <DetailInquiry
        company="株式会社サンプル屋"
        title="【賞与年2回】海外リゾートをイメージしたレストランでキッチンスタッフを募集"
      ></DetailInquiry>
    </div>
  );
}
