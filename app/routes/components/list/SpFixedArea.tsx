import React from "react";
import MediumButton from "../MediumButton";
import SearchModal from "../search/SearchModal";

{
  /* sp時のみ表示 */
}
const SpFixedArea = () => {
  const [visible, setVisible] = React.useState(false);
  const [number, setNumber] = React.useState(0);

  const stateToggle = () => {
    setVisible(!visible);
    setNumber(0);
  };

  return (
    <>
      <div className="md:hidden animate-fadeIn fixed bottom-0 left-0 w-full py-4 bg-white text-center [&_button]:w-[280px]">
        <MediumButton
          handler={stateToggle}
          text="検索条件を変更する"
          color="white"
        ></MediumButton>
      </div>
      {visible && (
        <SearchModal setVisible={setVisible} activeTab={number}></SearchModal>
      )}
    </>
  );
};

export default SpFixedArea;
