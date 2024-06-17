import React from "react";
import { useInView } from "react-intersection-observer";
import MediumButton from "./MediumButton";
import SearchModal from "./search/SearchModal";
import { HideSticky } from "./HideSticky";

type Props = {
  page?: string;
};

const Header: React.FC<Props> = (props) => {
  const [open, setOpen] = React.useState(false);
  const { ref, inView } = useInView();
  const stateToggle = () => {
    setOpen(!open);
  };

  //検索ボタン関連
  const [visible, setVisible] = React.useState(false);
  const [number, setNumber] = React.useState(0);
  const searchStateToggle = () => {
    setVisible(!visible);
    setNumber(0);
  };

  return (
    <>
      <HideSticky placement="top">
        <header
          className={`group sticky top-0 bg-white z-30 ${
            props.page
          } [&.top]:bg-transparent [.top]:transition-[background-color] duration-500 ${
            inView ? "" : "scrolled"
          } [&.top.scrolled]:bg-white`}
        >
          <div className="flex items-center h-[88px] pl-4 md:h-[112px] md:pl-14">
            <h1>
              <a href="/" className="block">
                <span className="block w-[158px] md:w-[220px]">
                  <img
                    src="/logo-orange.webp"
                    width="360"
                    height="65"
                    alt="エフジョブ"
                    className="group-[.top]:hidden group-[.scrolled]:!block"
                  />
                  <img
                    src="/logo-white.webp"
                    width="360"
                    height="65"
                    alt=""
                    className="hidden group-[.top]:block group-[.scrolled]:!hidden"
                  />
                </span>
              </a>
            </h1>
          </div>
        </header>
      </HideSticky>
      <div ref={ref} className="absolute top-[500px]"></div>
      <button
        onClick={stateToggle}
        className="fixed top-2 right-2 z-30 md:top-4 md:right-14"
      >
        <span className="flex items-center justify-center rounded-full bg-primary w-[72px] aspect-square md:w-20">
          <span className="block">
            <svg className="block w-7 h-7 mx-auto fill-white">
              <use xlinkHref="/symbol-defs.svg#icon-menu"></use>
            </svg>
            <span className="block text-white text-[10px] font-bold tracking-none leading-none">
              メニュー
            </span>
          </span>
        </span>
      </button>
      <div
        className={`${
          open ? "open" : ""
        } fixed w-full bg-white z-40 overflow-auto hidden sp:inset-0 md:top-0 md:right-0 md:bottom-0 md:w-[518px] animate-fadeOut [&.open]:block [&.open]:animate-fadeIn`}
      >
        <div className="pt-[88px] md:pt-[128px]">
          <nav className="py-8 sp:max-w-[280px] sp:mx-auto md:px-14">
            <div className="mb-4 [&_button]:w-full md:[&_button]:w-[280px] md:text-center">
              <MediumButton
                handler={searchStateToggle}
                text="求人検索"
                icon="search"
              ></MediumButton>
            </div>
            <ul className="text-sm leading-normal font-medium md:text-base md:leading-normal [&_li]:bg-[linear-gradient(to_right,#F08300_2px,transparent_2px)] [&_li]:bg-[length:8px_2px] [&_li]:bg-repeat-x [&_li]:bg-left-bottom [&_a]:flex [&_a]:items-center [&_a]:py-4 [&_a]:pr-2 [&_span]:flex-1 [&_svg]:flex-shrink-0 [&_svg]:block [&_svg]:aspect-square [&_svg]:ml-2 [&_svg]:fill-default [&_a:hover]:text-primary [&_a:hover_svg]:fill-primary">
              <li>
                <a href="/" onClick={stateToggle}>
                  <span>TOP</span>
                  <svg className="w-2.5 md:w-[13px] md:mr-1">
                    <use xlinkHref="/symbol-defs.svg#icon-chevron-right"></use>
                  </svg>
                </a>
              </li>
              <li>
                <a href="/#sect-about" onClick={stateToggle}>
                  <span>エフジョブ求人とは</span>
                  <svg className="w-2.5 md:w-[13px] md:mr-1">
                    <use xlinkHref="/symbol-defs.svg#icon-chevron-right"></use>
                  </svg>
                </a>
              </li>
              <li>
                <a href="https://fs-job.net/" target="_blank" rel="noreferrer">
                  <span>エフジョブ（別サイト）</span>
                  <svg className="w-4 md:w-[18px]">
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
                  <span>求人掲載・採用をお考えの方はこちら</span>
                  <svg className="w-4 md:w-[18px]">
                    <use xlinkHref="/symbol-defs.svg#icon-exlink2"></use>
                  </svg>
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <button
          onClick={stateToggle}
          className="fixed top-2 right-2 z-30 md:top-4 md:right-14"
        >
          <span className="flex items-center justify-center rounded-full bg-primary w-[72px] aspect-square md:w-20">
            <span className="block">
              <svg className="block w-4 h-4 mx-auto fill-white">
                <use xlinkHref="/symbol-defs.svg#icon-delete"></use>
              </svg>
              <span className="block mt-2 text-white text-[10px] font-bold tracking-none leading-none">
                閉じる
              </span>
            </span>
          </span>
        </button>
      </div>
      {visible && (
        <SearchModal setVisible={setVisible} activeTab={number}></SearchModal>
      )}
    </>
  );
};

export default Header;
