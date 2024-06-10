import MediumButton from "../MediumButton";

const ZeroFound = () => {
  return (
    <div className="p-7 text-center">
      <h4 className="mb-3 text-2xl font-bold">
        この条件に該当する求人はありません。
      </h4>
      <p className="mb-3">他の条件で検索してみましょう。</p>
      <div>
        <MediumButton text="検索条件を変更する"></MediumButton>
      </div>
    </div>
  );
};

export default ZeroFound;
