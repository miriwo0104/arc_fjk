import LabelDeletable from "../LabelDeletable";

const SelectedArea = () => {
  return (
    <div className="px-4 py-7 bg-gray-100 md:px-7">
      <dl>
        <dt className="inline-block mr-1">この条件に該当した求人</dt>
        <dd className="inline-block">1,000件</dd>
      </dl>
      <div className="mt-4 [&_div]:mr-1 [&_div]:mb-1">
        <LabelDeletable
          text="ラーメン/つけ麺"
          labelColor="secondary"
        ></LabelDeletable>
      </div>
    </div>
  );
};

export default SelectedArea;
