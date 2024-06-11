import SearchItem from "./SearchItem";
import TopHeading from "./TopHeading";

const SearchByPosition = () => {
  return (
    <section className="my-1 py-20 px-4 md:px-7">
      <div className="md:max-w-[1040px] md:mx-auto">
        <TopHeading text="職種から探す" icon="shirt"></TopHeading>
        <div className="mt-8 grid grid-cols-[repeat(auto-fill,minmax(195px,1fr))] gap-4">
          <SearchItem
            linkUrl="/list"
            imageUrl="https://t18.pimg.jp/090/673/888/1/90673888.jpg"
            text="テキスト"
          ></SearchItem>
          <SearchItem
            linkUrl="/list"
            imageUrl="https://t18.pimg.jp/090/673/888/1/90673888.jpg"
            text="テキスト"
          ></SearchItem>
        </div>
      </div>
    </section>
  );
};

export default SearchByPosition;
