import LabelDeletable from "../LabelDeletable";

const SelectedArea = () => {
  return (
    <div className="bg-white rounded-lg shadow-[1px_1px_6px_0_rgba(51,51,51,0.15)]">
      <h4 className="py-2 px-4 rounded-[8px_8px_0_0] bg-gray-light text-sm text-gray leading-[1.4] font-bold md:px-6 md:text-[15px]">
        設定した条件
      </h4>
      {/* 検索条件は指定されていません start */}
      <div className="py-5 px-6 text-gray font-medium text-sm leading-normal md:py-6 md:text-[15px] md:leading-normal">
        <p>検索条件は指定されていません。</p>
      </div>
      {/* 検索条件は指定されていません end */}
      <div className="pt-5 pb-1 px-4 pointer-events-none md:pt-6 md:pb-2 md:px-6 [&>div]:mr-4 [&>div]:mb-4">
        <LabelDeletable
          text="ラーメン/つけ麺"
          labelColor="secondary"
        ></LabelDeletable>
        <LabelDeletable text="店長候補" labelColor="primary"></LabelDeletable>
        <LabelDeletable
          text="東京都全域"
          labelColor="tertiary"
        ></LabelDeletable>
      </div>
    </div>
  );
};

export default SelectedArea;
