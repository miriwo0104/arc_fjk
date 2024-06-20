import React from "react";
import MediumButton from "../MediumButton";
import SearchModal from "../search/SearchModal";

{
  /* sp時のみ表示 */
}
const SpSearchButton = () => {
  const [visible, setVisible] = React.useState(false);
  const [number, setNumber] = React.useState(0);

  const stateToggle = () => {
    setVisible(!visible);
    setNumber(0);
  };

  return (
    <>
      <MediumButton
        handler={stateToggle}
        text="検索条件を変更する"
        color="white"
      ></MediumButton>
      {visible && (
        <SearchModal setVisible={setVisible} activeTab={number}></SearchModal>
      )}
    </>
  );
};

export default SpSearchButton;
