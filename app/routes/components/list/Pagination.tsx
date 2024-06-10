const Pagination = () => {
  return (
    <div className="my-16 text-base font-bold [&_ul]:flex [&_ul]:flex-wrap [&_ul]:justify-center [&_ul]:items-center [&_li]:mx-1 [&_li_.page-numbers]:flex [&_li_.page-numbers]:items-center [&_li_.page-numbers]:justify-center [&_li_.page-numbers]:min-w-[42px] [&_li_.page-numbers]:min-h-[42px] [&_li_.page-numbers]:rounded-full [&_li_.current]:bg-black [&_li_.current]:text-white [&_li_.prev]:px-5 [&_li_.next]:px-5 md:my-12 md:[&_li_.prev]:pr-6 md:[&_li_.prev]:pl-7 md:[&_li_.next]:pr-7 md:[&_li_.next]:pl-6 md:[&_a:hover]:opacity-70">
      <nav
        className="navigation pagination"
        aria-label="検索結果ページネーション"
      >
        <div className="nav-links">
          <ul className="page-numbers">
            <li>
              <a className="prev page-numbers" href="/list">
                前へ
              </a>
            </li>
            <li>
              <span aria-current="page" className="page-numbers current">
                1
              </span>
            </li>
            <li>
              <a className="page-numbers" href="/list">
                2
              </a>
            </li>
            <li>
              <a className="page-numbers" href="/list">
                3
              </a>
            </li>
            <li>
              <span className="page-numbers dots">…</span>
            </li>
            <li>
              <a className="page-numbers" href="/list">
                10
              </a>
            </li>
            <li>
              <a className="next page-numbers" href="/list">
                次へ
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </div>
  );
};

export default Pagination;
