{
  /* pc時のみ表示 */
}
const Pagination = () => {
  return (
    <nav
      className="hidden md:block sticky top-[88px] md:top-[112px]"
      aria-label="ページ内リンク"
    >
      <ul
        id="tocList"
        className="font-bold [&_li_a]:mb-2 [&>li]:mb-4 [&>li]:text-lg [&>li]:leading-[1.8] [&>li>a]:text-default [&_li_a:hover]:text-primary [&>li_li]:text-[15px] [&>li_li>a]:text-gray"
      >
        <li>
          <a href="#sect-profile">会社概要</a>
          <ul>
            <li>
              <a href="#sect-profile-1">企業情報</a>
            </li>
            <li>
              <a href="#sect-profile-2">その他・備考</a>
            </li>
          </ul>
        </li>
        <li>
          <a href="#sect-conditions">募集要項</a>
          <ul>
            <li>
              <a href="#sect-conditions-1">採用情報</a>
            </li>
            <li>
              <a href="#sect-conditions-2">エリア・募集店舗</a>
            </li>
            <li>
              <a href="#sect-conditions-3">勤務時間</a>
            </li>
            <li>
              <a href="#sect-conditions-4">給与</a>
            </li>
          </ul>
        </li>
        <li>
          <a href="#sect-treatment">待遇・アピアランス</a>
          <ul>
            <li>
              <a href="#sect-treatment-1">待遇</a>
            </li>
            <li>
              <a href="#sect-treatment-2">アピアランス</a>
            </li>
          </ul>
        </li>
        <li>
          <a href="#sect-selection">選考フロー</a>
        </li>
        <li>
          <a href="#sect-remarks">その他・備考</a>
        </li>
      </ul>
    </nav>
  );
};

export default Pagination;
