import React from "react";
import SimpleBar from "simplebar-react";
import "simplebar-react/dist/simplebar.min.css";
import SearchItem from "./SearchItem";
import TopHeading from "./TopHeading";
import type { OccupationType, Masters } from "~/types";

const SearchByPosition = ({ masters }: { masters: Masters }) => {
  const scrollableNodeRef = React.createRef();
  const occupationTypes = masters.occupationTypes;

  // クエリパラメーターを生成
  const generateQueryParams = (occupationTypeIds: string) => {
    const params = new URLSearchParams();
    params.append("occupation_type_ids", occupationTypeIds);
    return params.toString();
  };

  return (
    <section className="my-20 md:my-[104px] md:px-7">
      <div className="md:max-w-[1040px] md:mx-auto">
        <div className="mb-6 sp:px-4 md:mb-8">
          <TopHeading
            text="職種から探す"
            icon="shirt"
            iconBg="primary"
          ></TopHeading>
        </div>
        <SimpleBar
          className="sp:max-w-full sp:overflow-y-hidden sp:[&_.simplebar-scrollbar:before]:inset-0 sp:[&_.simplebar-scrollbar.simplebar-visible:before]:opacity-100 sp:[&_.simplebar-scrollbar:before]:bg-primary sp:[&_.simplebar-track.simplebar-horizontal]:mx-4 sp:[&_.simplebar-track.simplebar-horizontal]:h-1 sp:[&_.simplebar-track.simplebar-horizontal]:rounded sp:[&_.simplebar-track.simplebar-horizontal]:bg-gray/25 md:[&_div]:!overflow-visible"
          forceVisible="x"
          autoHide={false}
          scrollableNodeProps={{ ref: scrollableNodeRef }}
        >
          <div className="grid gap-4 sp:grid-cols-[repeat(auto-fill,minmax(146px,1fr))] sp:w-[calc(((146px_+16px)_*_26)_+_16px)] sp:px-4 sp:pb-8 sp:[&_a]:flex-shrink-0 sp:[&_a]:w-[146px] md:grid-cols-[repeat(auto-fill,minmax(195px,1fr))]">
            {occupationTypes.map((occupationType: OccupationType) => (
              <SearchItem
                key={occupationType.id}
                linkUrl={`/list?${generateQueryParams(occupationType.id)}`}
                imageUrl={`/top/position/position-${occupationType.key}.webp`}
                text={occupationType.name}
              ></SearchItem>
            ))}
          </div>
        </SimpleBar>
      </div>
    </section>
  );
};

export default SearchByPosition;
