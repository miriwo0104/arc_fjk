import React from "react";
import { useInView } from "react-intersection-observer";

const Header = () => {
  const [open, setOpen] = React.useState(false);
  const { ref, inView } = useInView();
  const stateToggle = () => {
    setOpen(!open);
  };

  return (
    <>
      <header
        className={`px-4 py-7 md:px-7 transition-[background] duration-500 z-30 group-[.page-top]:fixed group-[.page-top]:top-0 group-[.page-top]:left-0 group-[.page-top]:w-full group-[.page-top]:bg-transparent ${
          inView ? "" : "scrolled"
        } group-[.page-top]:[&.scrolled]:bg-white`}
      >
        <div className="flex justify-between">
          <h1>
            <a href="/">ヘッダーロゴ</a>
          </h1>
          <button onClick={stateToggle}>メニュー</button>
        </div>
      </header>
      <div ref={ref}></div>
      <div
        className={`${
          open ? "open" : ""
        } fixed top-0 right-0 w-[200px] h-[200px] bg-white border border-gray-200 hidden z-40 animate-fadeOut [&.open]:block [&.open]:animate-fadeIn`}
      >
        メニュー本体
        <button onClick={stateToggle}>閉じる</button>
      </div>
    </>
  );
};

export default Header;
