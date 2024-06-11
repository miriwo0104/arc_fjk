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
        className={`px-4 py-7 md:px-7 z-30 peer-[.marker-top]:fixed peer-[.marker-top]:top-0 peer-[.marker-top]:left-0 peer-[.marker-top]:w-full peer-[.marker-top]:transition-[background] peer-[.marker-top]:duration-500 ${
          inView ? "" : "scrolled"
        } peer-[.marker-top]:[&.scrolled]:bg-white`}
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
