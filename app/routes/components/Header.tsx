import React from "react";
import { useInView } from "react-intersection-observer";
import SmallButton from "./SmallButton";
import SearchModal from "./search/SearchModal";

const Header = () => {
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
        } fixed top-0 right-0 w-[200px] h-[200px] p-4 bg-white border border-gray-200 hidden z-40 animate-fadeOut [&.open]:block [&.open]:animate-fadeIn`}
      >
        メニュー本体
        <div>
          <SmallButton
            handler={searchStateToggle}
            text="求人検索"
            icon="search"
          ></SmallButton>
        </div>
        <button onClick={stateToggle}>閉じる</button>
      </div>
      {visible && (
        <SearchModal setVisible={setVisible} activeTab={number}></SearchModal>
      )}
    </>
  );
};

export default Header;
