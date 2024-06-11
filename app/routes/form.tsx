import type { MetaFunction } from "@remix-run/cloudflare";
import Header from "./components/Header";
import Footer from "./components/Footer";
import PageTitle from "./components/PageTitle";
import InquiryHeading from "./components/inquiry/InquiryHeading";
import InquiryCaseForm from "./components/inquiry/InquiryCaseForm";

export const meta: MetaFunction = () => {
  return [
    { title: "求人に関するご相談・お問い合わせ | エフジョブ求人" },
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
      <main>
        <PageTitle>
          求人に関する
          <br />
          ご相談・お問い合わせ
        </PageTitle>
        <div className="px-4 md:px-7">
          <div className="md:max-w-[1040px] md:mx-auto">
            <section className="my-20">
              <p className="mb-6">
                メールでのお問い合わせはこちらのフォームからお願いいたします。
                <br />
                下記項目をご入力の上、「送信する」ボタンを押してください。
              </p>
              <InquiryHeading>この求人に問い合わせする</InquiryHeading>
              <InquiryCaseForm
                company="株式会社サンプル屋"
                caseTitle="【賞与年2回】海外リゾートをイメージしたレストランでキッチンスタッフを募集"
                caseId="123456"
              ></InquiryCaseForm>

              <div className="mt-10 bg-gray-100 p-7 h-[500px]">
                パードットのフォームが入ります
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer></Footer>
    </div>
  );
}
