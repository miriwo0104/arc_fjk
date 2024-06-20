import type { MetaFunction } from "@remix-run/cloudflare";
import { useEffect } from "react";
import { useScrollToAnchor } from "./components/useScrollToAnchor";
import Header from "./components/Header";
import Footer from "./components/Footer";
import PageTitle from "./components/PageTitle";
import TopicPath from "./components/TopicPath";
import InquiryHeading from "./components/inquiry/InquiryHeading";
import InquiryCase from "./components/inquiry/InquiryCase";
import LargeButton from "./components/LargeButton";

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

  const linkToForm = () => {
    location.href = "/form";
  };

  return (
    <div>
      <Header></Header>
      <TopicPath text="求人に関するご相談・お問い合わせ"></TopicPath>
      <main>
        <PageTitle>
          求人に関する
          <br />
          ご相談・お問い合わせ
        </PageTitle>
        <div className="px-4 md:px-7">
          <div className="md:max-w-[1040px] md:mx-auto">
            <section className="my-20">
              <InquiryHeading>この求人に問い合わせする</InquiryHeading>
              <InquiryCase
                company="株式会社サンプル屋"
                caseTitle="【賞与年2回】海外リゾートをイメージしたレストランでキッチンスタッフを募集"
                caseId="123456"
              ></InquiryCase>
            </section>
            <section className="my-20">
              <InquiryHeading>メールでのお問い合わせ</InquiryHeading>
              <div className="max-w-[300px] mb-2">
                <LargeButton
                  handler={linkToForm}
                  text="メールで連絡"
                  icon="mail"
                ></LargeButton>
              </div>
              <p>
                担当のキャリアアドバイザーが内容を確認後、ご指定のメールアドレスまたは電話番号へ折り返しご連絡いたします。お問い合わせ頂いた求人情報に関しての詳しいご説明・類似の求人情報などをご案内をさせていただきます。お気軽にご相談ください。
                <br />
                ※返信までに数時間～数日かかる場合がございます。予めご了承ください。
              </p>
            </section>
            <section className="my-20">
              <InquiryHeading>お電話でのお問い合わせ</InquiryHeading>
              <p>求人情報へのお問い合わせはお電話でも承っております。</p>
              <dl className="my-2 p-4 bg-gray-100">
                <dt className="mb-2 font-bold">
                  『エフジョブ求人』転職サポート事務局
                </dt>
                <dd>
                  <strong className="font-bold text-2xl">03-6825-7351</strong>
                  <p>
                    <small>
                      平日 9：00～17：10 土日
                      9：00～17：00（祝日・年末年始を除く）
                    </small>
                  </p>
                </dd>
              </dl>
              <ul>
                <li>
                  ※土日は、お問い合わせ内容によっては一部お答えできない場合があります。
                </li>
                <li>
                  ※ご利用の際には、電話番号をお間違えのないようご注意ください。
                </li>
                <li>※通話料はお客様負担となります。</li>
              </ul>
            </section>
          </div>
        </div>
      </main>
      <Footer></Footer>
    </div>
  );
}
