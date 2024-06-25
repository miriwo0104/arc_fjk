import type { MetaFunction } from "@remix-run/cloudflare";
import { useEffect } from "react";
import { useScrollToAnchor } from "./components/useScrollToAnchor";
import Header from "./components/Header";
import Footer from "./components/Footer";
import PageTitle from "./components/PageTitle";
import InquiryCase from "./components/inquiry/InquiryCase";
import Contact2 from "./components/top/Contact2";

export const meta: MetaFunction = () => {
  return [
    { title: "お問い合わせフォーム | エフジョブ求人" },
    {
      name: "description",
      content: "理想の転職を飲食業界のプロと一緒に実現するエフジョブ求人",
    },
    {
      property: "og:title",
      content: "お問い合わせフォーム | エフジョブ求人",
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

  if (typeof window !== "undefined") {
    const form = "https://mail2.maproperties.co.jp/l/994742/2024-06-14/v1qcb";
    const params = window.location.search;
    const iframe = document.querySelectorAll("iframe")[0];

    iframe.setAttribute("src", form + params);
    iframe.setAttribute("width", "100%");
    iframe.setAttribute("height", "500");
    iframe.setAttribute("type", "text/html");
    iframe.setAttribute("frameborder", "0");
    iframe.setAttribute("allowTransparency", "true");
    iframe.style.border = "0";

    window.addEventListener(
      "message",
      function (e) {
        const eventName = e.data[0];
        const data = e.data[1];
        switch (eventName) {
          case "setHeight":
            iframe.setAttribute("height", data + 10);
            console.log(data);
            break;
        }
      },
      false
    );
  }

  return (
    <div>
      <Header></Header>
      <main>
        <PageTitle>
          求人に関する
          <br />
          ご相談・お問い合わせ
        </PageTitle>
        <div className="px-4 md:px-7">
          <div className="md:max-w-[1040px] md:mx-auto">
            <section className="mt-10 mb-14 md:mt-20 md:mb-[104px]">
              <p className="mb-10 text-[15px] leading-[1.8] font-medium md:mb-14 md:text-base md:leading-[1.8]">
                メールでのお問い合わせはこちらのフォームからお願いいたします。
                <br />
                下記項目をご入力の上、「送信する」ボタンを押してください。
              </p>
              <InquiryCase
                company="株式会社サンプル屋"
                caseTitle="【賞与年2回】海外リゾートをイメージしたレストランでキッチンスタッフを募集"
                caseId="123456"
              ></InquiryCase>

              <div className="mt-10">
                <iframe title="お問い合わせフォーム"></iframe>
              </div>
            </section>
          </div>
        </div>
        <Contact2></Contact2>
      </main>
      <Footer></Footer>
    </div>
  );
}
