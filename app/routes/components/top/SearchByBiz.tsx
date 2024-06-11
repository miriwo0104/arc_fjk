import SearchItem from "./SearchItem";
import TopHeading from "./TopHeading";

const SearchByBiz = () => {
  return (
    <section className="my-1 px-4 py-20 md:px-7">
      <div className="md:max-w-[1040px] md:mx-auto">
        <TopHeading text="業態から探す" icon="bowl"></TopHeading>
        <div className="mt-8 grid grid-cols-[repeat(auto-fill,minmax(195px,1fr))] gap-4">
          <SearchItem
            linkUrl="/list"
            imageUrl="https://t18.pimg.jp/090/673/888/1/90673888.jpg"
            text="和食（割烹/懐石/会席）"
          ></SearchItem>
          <SearchItem
            linkUrl="/list"
            imageUrl="https://t18.pimg.jp/090/673/888/1/90673888.jpg"
            text="すし（高単価・カウンター）"
          ></SearchItem>
        </div>
      </div>
    </section>
  );
};

export default SearchByBiz;
