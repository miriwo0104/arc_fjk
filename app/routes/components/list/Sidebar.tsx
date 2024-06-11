import SidebarHeading from "./SidebarHeading";
import SidebarSubHeading from "./SidebarSubHeading";
import SidebarLabel from "./SidebarLabel";
import SmallButton from "../SmallButton";

{
  /* pc時のみ表示 */
}
const Sidebar = () => {
  return (
    <div className="hidden md:block [&_details~details]:mt-10">
      <details
        className="[&_.minus]:hidden [&_.plus]:plus [&_.minus]:open:block [&_.plus]:open:hidden"
        open
      >
        <summary className="block mb-2 list-none cursor-pointer">
          <span className="flex item-center justify-between">
            <SidebarHeading text="業態" icon="bowl"></SidebarHeading>
            <span className="inline-block">
              <svg className="plus w-5 h-5">
                <use xlinkHref="/symbol-defs.svg#icon-plus"></use>
              </svg>
              <svg className="minus w-5 h-5">
                <use xlinkHref="/symbol-defs.svg#icon-minus"></use>
              </svg>
            </span>
          </span>
        </summary>
        <div>
          <div className="[&>div]:my-1">
            <SidebarLabel text="和食（割烹/懐石/会席）"></SidebarLabel>
            <SidebarLabel text="すし（高単価・カウンター）"></SidebarLabel>
          </div>
          <div className="mt-4">
            <SmallButton text="再検索" icon="search"></SmallButton>
          </div>
        </div>
      </details>

      <details
        className="[&_.minus]:hidden [&_.plus]:plus [&_.minus]:open:block [&_.plus]:open:hidden"
        open
      >
        <summary className="block mb-2 list-none cursor-pointer">
          <span className="flex item-center justify-between">
            <SidebarHeading text="職種" icon="shirt"></SidebarHeading>
            <span className="inline-block">
              <svg className="plus w-5 h-5">
                <use xlinkHref="/symbol-defs.svg#icon-plus"></use>
              </svg>
              <svg className="minus w-5 h-5">
                <use xlinkHref="/symbol-defs.svg#icon-minus"></use>
              </svg>
            </span>
          </span>
        </summary>
        <div>
          <div className="my-2">
            <SidebarSubHeading text="店舗運営"></SidebarSubHeading>
          </div>
          <div className="[&>div]:my-1">
            <SidebarLabel text="和食（割烹/懐石/会席）"></SidebarLabel>
            <SidebarLabel text="すし（高単価・カウンター）"></SidebarLabel>
          </div>
          <div className="mt-4">
            <SmallButton text="再検索" icon="search"></SmallButton>
          </div>
        </div>
      </details>
    </div>
  );
};

export default Sidebar;
