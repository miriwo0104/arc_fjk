import React from "react";
import TopSearchButton from "./TopSearchButton";
import MediumButton from "../MediumButton";
import LabelDeletable from "../LabelDeletable";
import SearchModal from "../search/SearchModal";

const TopSearch = () => {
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
    <section className="my-1 px-4 py-20 md:px-7">
      <div className="max-w-[880px] mx-auto px-2 py-7 border border-gray-200">
        <p className="mb-2 text-center">希望する条件から求人を探せます</p>
        <h3 className="mb-6 text-2xl text-center font-bold">求人情報検索</h3>
        <div className="grid grid-cols-3 gap-4">
          <TopSearchButton
            text="業態"
            color="secondary"
            icon="bowl"
            handler={stateToggle0}
          ></TopSearchButton>
          <TopSearchButton
            text="職種"
            color="primary"
            icon="shirt"
            handler={stateToggle1}
          ></TopSearchButton>
          <TopSearchButton
            text="エリア"
            color="tertiary"
            icon="pin"
            handler={stateToggle2}
          ></TopSearchButton>
        </div>
        <dl className="mt-8 text-center">
          <dt className="mb-2 font-bold">選択した条件</dt>
          <dd className="[&>div]:m-1">
            <LabelDeletable
              text="業態ラベル"
              labelColor="secondary"
            ></LabelDeletable>
            <LabelDeletable
              text="業態ラベル"
              labelColor="secondary"
            ></LabelDeletable>
            <LabelDeletable
              text="職種ラベル"
              labelColor="primary"
            ></LabelDeletable>
            <LabelDeletable
              text="職種ラベル"
              labelColor="primary"
            ></LabelDeletable>
            <LabelDeletable
              text="エリアラベル"
              labelColor="tertiary"
            ></LabelDeletable>
            <LabelDeletable
              text="エリアラベル"
              labelColor="tertiary"
            ></LabelDeletable>
          </dd>
        </dl>
        <div className="mt-8 text-center">
          <MediumButton text="この条件で検索する"></MediumButton>
        </div>
      </div>
      {visible && (
        <SearchModal setVisible={setVisible} activeTab={number}></SearchModal>
      )}
    </section>
  );
};

export default TopSearch;
