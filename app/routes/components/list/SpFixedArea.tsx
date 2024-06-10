import SmallButton from "../SmallButton";

{
  /* sp時のみ表示 */
}
const SpFixedArea = () => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 w-full p-2">
      <SmallButton text="検索条件を選ぶ" icon="search"></SmallButton>
    </div>
  );
};

export default SpFixedArea;
