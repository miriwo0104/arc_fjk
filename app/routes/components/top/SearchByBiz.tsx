import React from "react";
import SimpleBar from "simplebar-react";
import "simplebar-react/dist/simplebar.min.css";
import SearchItem from "./SearchItem";
import TopHeading from "./TopHeading";
import type {
  ServiceType,
  Masters,
} from "~/types";

const SearchByBiz = ({ masters }: { masters: Masters }) => {
  const scrollableNodeRef = React.createRef();
  const serviceTypes = masters.serviceTypes;

  // クエリパラメーターを生成
  const generateQueryParams = (serviceTypeIds: string) => {
    const params = new URLSearchParams();
    params.append("service_type_ids", serviceTypeIds);
    return params.toString();
  };

  return (
    <section className="my-20 md:my-[104px] md:px-7">
      <div className="md:max-w-[1040px] md:mx-auto">
        <div className="mb-6 sp:px-4 md:mb-8">
          <TopHeading
            text="業態から探す"
            icon="bowl"
            iconBg="secondary"
          ></TopHeading>
        </div>
        <SimpleBar
          className="sp:max-w-full sp:overflow-y-hidden sp:[&_.simplebar-scrollbar:before]:inset-0 sp:[&_.simplebar-scrollbar.simplebar-visible:before]:opacity-100 sp:[&_.simplebar-scrollbar:before]:bg-primary sp:[&_.simplebar-track.simplebar-horizontal]:mx-4 sp:[&_.simplebar-track.simplebar-horizontal]:h-1 sp:[&_.simplebar-track.simplebar-horizontal]:rounded sp:[&_.simplebar-track.simplebar-horizontal]:bg-gray/25 md:[&_div]:!overflow-visible"
          forceVisible="x"
          autoHide={false}
          scrollableNodeProps={{ ref: scrollableNodeRef }}
        >
          <div className="grid gap-4 sp:grid-cols-[repeat(auto-fill,minmax(146px,1fr))] sp:w-[calc(((146px_+16px)_*_36)_+_16px)] sp:px-4 sp:pb-8 sp:[&_a]:flex-shrink-0 sp:[&_a]:w-[146px] md:grid-cols-[repeat(auto-fill,minmax(195px,1fr))]">
            {serviceTypes.map((serviceType: ServiceType) => (
              <SearchItem
                key={serviceType.id}
                linkUrl={`/list/?${generateQueryParams(serviceType.id)}`}
                imageUrl={`/top/biz/biz-${serviceType.key}.webp`}
                text={serviceType.name}
              ></SearchItem>
            ))}
          </div>
        </SimpleBar>
      </div>
    </section>
  );
};

export default SearchByBiz;
