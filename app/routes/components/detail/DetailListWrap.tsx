import React, { ReactNode } from "react";

{
  /* sp時のみ開閉可 */
}
type Props = {
  titleText: string;
  titleId?: string;
  children: ReactNode;
  isOpen?: boolean;
};

const DetailListWrap: React.FC<Props> = (props) => {
  const [open, setOpen] = React.useState(() => (props.isOpen ? true : false));
  const stateToggle = () => {
    setOpen(!open);
  };
  return (
    <div>
      <div
        onClick={stateToggle}
        onKeyDown={stateToggle}
        role="button"
        tabIndex={0}
        className={`group peer relative ${open ? "open" : ""}`}
      >
        <h3
          id={props.titleId}
          className="py-4 pl-4 pr-10 bg-primary text-white rounded text-xl font-bold scroll-mt-[88px] md:scroll-mt-[112px] md:text-[28px] md:leading-normal md:py-4 md:px-8"
        >
          {props.titleText}
        </h3>
        <span className="absolute right-4 top-[50%] translate-y-[-50%] inline-block md:hidden">
          <svg className="block group-[.open]:hidden w-5 h-5 fill-white">
            <use xlinkHref="/symbol-defs.svg#icon-plus"></use>
          </svg>
          <svg className="hidden group-[.open]:block w-5 h-5 fill-white">
            <use xlinkHref="/symbol-defs.svg#icon-minus"></use>
          </svg>
        </span>
      </div>
      <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 peer-[.open]:grid-rows-[1fr] md:!grid-rows-[1fr]">
        <div className="overflow-hidden">
          <div className="pt-10 px-2 sp:pb-9 md:pt-12 md:px-4">
            {props.children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailListWrap;
