import React from "react";
import SmallButton from "../SmallButton";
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
      <div className="md:hidden fixed bottom-0 left-0 w-full p-2">
        <SmallButton
          handler={stateToggle}
          text="検索条件を選ぶ"
          icon="search"
        ></SmallButton>
      </div>
      {visible && (
        <SearchModal setVisible={setVisible} activeTab={number}></SearchModal>
      )}
    </>
  );
};

export default SpFixedArea;
