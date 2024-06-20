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
      <div className="py-6 text-center">
        <h4 className="mb-2 text-lg font-bold md:text-2xl">
          この条件に該当する求人はありません。
        </h4>
        <p className="mb-6 text-sm md:text-base">
          他の条件で検索してみましょう。
        </p>
        <div className="[&_button]:w-[280px]">
          <MediumButton
            handler={stateToggle}
            text="検索条件を変更する"
            color="white"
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
