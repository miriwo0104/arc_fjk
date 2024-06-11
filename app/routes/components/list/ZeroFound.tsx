import React from "react";
import MediumButton from "../MediumButton";
import SearchModal from "../search/SearchModal";

const ZeroFound = () => {
  const [visible, setVisible] = React.useState(false);
  const [number, setNumber] = React.useState(0);

  const stateToggle = () => {
    setVisible(!visible);
    setNumber(0);
  };

  return (
    <>
      <div className="p-7 text-center">
        <h4 className="mb-3 text-2xl font-bold">
          この条件に該当する求人はありません。
        </h4>
        <p className="mb-3">他の条件で検索してみましょう。</p>
        <div>
          <MediumButton
            handler={stateToggle}
            text="検索条件を変更する"
          ></MediumButton>
        </div>
      </div>
      {visible && (
        <SearchModal setVisible={setVisible} activeTab={number}></SearchModal>
      )}
    </>
  );
};

export default ZeroFound;
