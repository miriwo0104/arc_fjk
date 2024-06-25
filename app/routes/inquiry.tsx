import type { MetaFunction } from "@remix-run/cloudflare";
import { useEffect } from "react";
import { useScrollToAnchor } from "./components/useScrollToAnchor";
import Header from "./components/Header";
import Footer from "./components/Footer";
import PageTitle from "./components/PageTitle";
import TopicPath from "./components/TopicPath";
import InquiryCase from "./components/inquiry/InquiryCase";
import Contact2 from "./components/top/Contact2";

export const meta: MetaFunction = () => {
  return [
    { title: "お問い合わせ | エフジョブ求人" },
    {
      name: "description",
      content: "理想の転職を飲食業界のプロと一緒に実現するエフジョブ求人",
    },
    {
      property: "og:title",
      content: "お問い合わせ | エフジョブ求人",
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

export default function Result() {
  const { scrollToAnchor } = useScrollToAnchor({ smooth: true });
  useEffect(() => {
    scrollToAnchor();
  }, [scrollToAnchor]);

  return (
    <div>
      <Header></Header>
      <TopicPath>
        <li>
          <a href="/">TOP</a>
        </li>
        <li>求人に関するご相談・お問い合わせ</li>
      </TopicPath>
      <main>
        <PageTitle>
          求人に関する
          <br />
          ご相談・お問い合わせ
        </PageTitle>
        <div className="px-4 md:px-7">
          <div className="md:max-w-[1040px] md:mx-auto">
            <section className="my-14 md:my-20">
              <InquiryCase
                company="株式会社サンプル屋"
                caseTitle="【賞与年2回】海外リゾートをイメージしたレストランでキッチンスタッフを募集"
                caseId="123456"
              ></InquiryCase>
            </section>
            <section className="my-14 md:mt-20 md:mb-[104px]">
              <div className="bg-primary rounded-lg py-6 px-4 md:flex md:items-center md:justify-between md:py-8 md:px-10">
                <h3 className="sp:mb-4 text-center text-xl text-white font-black leading-normal md:flex-1 md:pr-2 md:text-[32px]">
                  メールでの
                  <br className="md:hidden" />
                  お問い合わせはこちら
                </h3>
                <div className="text-center md:w-[40%] md:max-w-[415px]">
                  <a
                    href="/form"
                    className="inline-block w-full sp:max-w-[280px] py-2 rounded-full border-2 border-white text-base leading-normal text-center font-bold shadow-[4px_4px_0_0_rgba(51,51,51,0.25)] hover:bg-opacity-70 md:px-12 md:text-lg bg-white text-primary hover:bg-primary-light md:text-[22px] md:leading-normal"
                  >
                    <span className="flex items-center justify-center">
                      <span className="flex-shrink-0 inline-block mr-2">
                        <svg className="block w-6 h-6 fill-primary md:w-8 md:h-8">
                          <use xlinkHref="/symbol-defs.svg#icon-mail"></use>
                        </svg>
                      </span>
                      <span className="md:whitespace-nowrap">
                        <strong className="text-[22px] leading-normal md:text-[28px] md:leading-normal">
                          メール
                        </strong>
                        で連絡
                      </span>
                    </span>
                  </a>
                </div>
              </div>
              <p className="mt-6 px-2 text-[15px] leading-[1.8] font-medium md:text-base md:leading-[1.8]">
                担当のキャリアアドバイザーが内容を確認後、ご指定のメールアドレスまたは電話番号へ折り返しご連絡いたします。お問い合わせ頂いた求人情報に関しての詳しいご説明・類似の求人情報などをご案内をさせていただきます。お気軽にご相談ください。
                <br />
                ※返信までに数時間～数日かかる場合がございます。予めご了承ください。
              </p>
            </section>
          </div>
        </div>
        <Contact2></Contact2>
      </main>
      <Footer></Footer>
    </div>
  );
}
