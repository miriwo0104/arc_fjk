const Pagination = () => {
  return (
    <nav className="pagination" aria-label="検索結果ページネーション">
      <ul>
        <li>
          {/* 押せない時はaria-disabled属性をtrueにするとグレーアウトされます */}
          <a className="prev" href="/list" aria-disabled="true">
            <div className="">
              <svg className="">
                <use xlinkHref="/symbol-defs.svg#icon-chevron-left"></use>
              </svg>
            </div>
            <span className="">前へ</span>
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
          <span className="page-numbers dots">…</span>
        </li>
        <li>
          <a className="page-numbers" href="/list">
            10
          </a>
        </li>
        <li>
          <a className="next" href="/list">
            <span className="">次へ</span>
            <div className="">
              <svg className="">
                <use xlinkHref="/symbol-defs.svg#icon-chevron-right"></use>
              </svg>
            </div>
          </a>
        </li>
      </ul>
    </nav>
  );
};

export default Pagination;
