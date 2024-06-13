import React from "react";
import SimpleBar from "simplebar-react";
import "simplebar-react/dist/simplebar.min.css";
import SearchItem from "./SearchItem";
import TopHeading from "./TopHeading";

const SearchByBiz = () => {
  const scrollableNodeRef = React.createRef();

  return (
    <section className="my-1 px-4 py-20 md:px-7">
      <div className="md:max-w-[1040px] md:mx-auto">
        <TopHeading text="業態から探す" icon="bowl"></TopHeading>
        <SimpleBar
          className="max-w-full overflow-y-hidden sp:[&_.simplebar-scrollbar:before]:bg-primary sp:[&_.simplebar-track.simplebar-horizontal]:bg-gray-200"
          forceVisible="x"
          autoHide={false}
          scrollableNodeProps={{ ref: scrollableNodeRef }}
        >
          <div className="mt-8 gap-4 sp:w-fit sp:flex sp:[&_a]:flex-shrink-0 sp:pb-4 sp:[&_a]:w-[195px] md:grid md:grid-cols-[repeat(auto-fill,minmax(195px,1fr))]">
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
            <SearchItem
              linkUrl="/list"
              imageUrl="https://t18.pimg.jp/090/673/888/1/90673888.jpg"
              text="すし（高単価・カウンター）"
            ></SearchItem>
          </div>
        </SimpleBar>
      </div>
    </section>
  );
};

export default SearchByBiz;
