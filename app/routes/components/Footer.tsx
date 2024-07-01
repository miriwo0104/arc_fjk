import React from "react";
import SmallButton from "./SmallButton";
import SearchModal from "./search/SearchModal";

const Footer = () => {
  const [visible, setVisible] = React.useState(false);
  const [number, setNumber] = React.useState(0);

  const stateToggle0 = () => {
    setVisible(!visible);
    setNumber(0);
  };

  const stateToggle1 = () => {
    setVisible(!visible);
    setNumber(1);
  };

  const stateToggle2 = () => {
    setVisible(!visible);
    setNumber(2);
  };
  return (
    <>
      <footer className="pt-20 px-6 pb-6 bg-white md:px-[clamp(28px,5vw,80px)] md:pb-10">
        <div className="lg:flex lg:justify-between">
          <div>
            <a
              href="/"
              className="block w-full mb-16 sp:max-w-[309px] sp:mx-auto lg:w-[272px] xl:w-[359px] md:mb-10"
            >
              <img src="/logo-orange.webp" width="360" height="65" alt="" />
            </a>
            <dl className="sp:mb-12 md:flex md:items-center md:text-base md:font-medium">
              <dt className="sp:hidden md:mr-6">公式SNS</dt>
              <dd className="flex gap-10 justify-center md:gap-6 [&_a]:block [&_a]:h-8 [&_a:hover]:opacity-70 [&_a_img]:w-auto [&_a_img]:h-full">
                <a
                  href="https://www.instagram.com/fjob_agent/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <img
                    src="/logo-instagram.webp"
                    width="32"
                    height="32"
                    alt=""
                  />
                </a>
                <a
                  href="https://liff.line.me/2001887498-qlJngzxn/landing?follow=%40qyf0197v&lp=M3Sz1b&liff_id=2001887498-qlJngzxn"
                  target="_blank"
                  rel="noreferrer"
                >
                  <img src="/logo-line.webp" width="32" height="32" alt="" />
                </a>
                <a
                  href="https://www.tiktok.com/@fjob_agent?_t=8n6ItL5AuT1&_r=1"
                  target="_blank"
                  rel="noreferrer"
                >
                  <img src="/logo-tiktok.webp" width="69" height="32" alt="" />
                </a>
              </dd>
            </dl>
          </div>
          <div className="md:mt-10 lg:mt-0">
            <dl>
              <dt className="sp:hidden md:text-base md:font-bold md:leading-normal md:mb-2">
                求人検索
              </dt>
              <dd className="sp:grid sp:grid-cols-1 sp:gap-3 sp:max-w-[280px] sp:mx-auto md:flex md:max-w-[648px] md:gap-3 xl:gap-6 md:[&_button]:w-[200px]">
                <SmallButton
                  handler={stateToggle0}
                  text="業種から探す"
                  icon="bowl"
                  btnColor="secondary"
                ></SmallButton>
                <SmallButton
                  handler={stateToggle1}
                  text="職種から探す"
                  icon="shirt"
                  btnColor="primary"
                ></SmallButton>
                <SmallButton
                  handler={stateToggle2}
                  text="業種から探す"
                  icon="pin"
                  btnColor="tertiary"
                ></SmallButton>
              </dd>
            </dl>
            <ul className="mt-10 grid grid-cols-1 gap-8 text-[15px] font-bold leading-normal md:font-medium md:text-base md:leading-normal [&_a:hover]:text-primary [&_a:hover_svg]:fill-primary">
              <li>
                <a href="/#sect-flow">エフジョブ求人の使い方</a>
              </li>
              <li>
                <a
                  href="https://www.fs-job.net/"
                  target="_blank"
                  rel="noreferrer"
                >
                  エフジョブ（別サイト）
                  <svg className="inline-block w-4 h-4 ml-1 fill-default">
                    <use xlinkHref="/symbol-defs.svg#icon-exlink2"></use>
                  </svg>
                </a>
              </li>
              <li>
                <a
                  href="https://www.fs-job.net/contact_corporate/"
                  target="_blank"
                  rel="noreferrer"
                >
                  求人掲載・採用をお考えの方はこちら
                  <svg className="inline-block w-4 h-4 ml-1 fill-default">
                    <use xlinkHref="/symbol-defs.svg#icon-exlink2"></use>
                  </svg>
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-10 pt-8 border-t border-primary md:flex md:flex-wrap md:justify-between md:items-end md:mt-16">
          <ul className="text-xs font-medium leading-normal sp:grid sp:grid-cols-1 sp:gap-6 md:flex md:items-end md:gap-10 md:mr-4 md:text-sm md:leading-normal [&_a:hover]:text-primary">
            <li>
              <a
                href="https://www.maproperties.co.jp/about?_gl=1*y6ys71*_ga*MzA5MzgzODMxLjE3MTE2ODIxODI.*_ga_KHB19H4MY5*MTcxODI2NDA4Ni41My4xLjE3MTgyNjQyNDUuNjAuMC4w"
                target="_blank"
                rel="noreferrer"
                className="block w-[211px]"
              >
                <img src="/logo-map.webp" width="211" height="40" alt="" />
              </a>
            </li>
            <li>
              <a
                href="https://www.maproperties.co.jp/about?_gl=1*y6ys71*_ga*MzA5MzgzODMxLjE3MTE2ODIxODI.*_ga_KHB19H4MY5*MTcxODI2NDA4Ni41My4xLjE3MTgyNjQyNDUuNjAuMC4w"
                target="_blank"
                rel="noreferrer"
              >
                運営会社
              </a>
            </li>
            <li>
              <a
                href="https://www.fs-job.net/terms/"
                target="_blank"
                rel="noreferrer"
              >
                利用規約
              </a>
            </li>
            <li>
              <a
                href="https://www.maproperties.co.jp/privacy-policy?_gl=1*pjpx8n*_ga*MzA5MzgzODMxLjE3MTE2ODIxODI.*_ga_KHB19H4MY5*MTcxODI1MTM0MS41Mi4xLjE3MTgyNTEzNDQuNTcuMC4w"
                target="_blank"
                rel="noreferrer"
              >
                プライバシーポリシー
              </a>
            </li>
          </ul>
          <small className="block text-xs leading-normal text-[#707070] font-medium sp:mt-8 md:mt-4">
            © ️2024 エフジョブ求人 All rights reserved.
          </small>
        </div>
      </footer>
      {visible && (
        <SearchModal setVisible={setVisible} activeTab={number}></SearchModal>
      )}
    </>
  );
};

export default Footer;
