import React, { ReactNode } from "react";

{
  /* sp時のみ開閉可 */
}
type Props = {
  titleText: string;
  titleId?: string;
  children: ReactNode;
};

const DetailListWrap: React.FC<Props> = (props) => {
  const [open, setOpen] = React.useState(false);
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
        className={`group peer relative ${open ? "open" : ""} [&_h3]:!mb-4`}
      >
        <h3
          id={props.titleId}
          className="my-6 p-4 bg-gray-100 text-2xl font-bold scroll-mt-20 md:mt-20 md:mb-10"
        >
          {props.titleText}
        </h3>
        <span className="absolute right-4 top-[50%] translate-y-[-50%] inline-block md:hidden">
          <svg className="block group-[.open]:hidden w-5 h-5 fill-black">
            <use xlinkHref="/symbol-defs.svg#icon-plus"></use>
          </svg>
          <svg className="hidden group-[.open]:block w-5 h-5 fill-black">
            <use xlinkHref="/symbol-defs.svg#icon-minus"></use>
          </svg>
        </span>
      </div>
      <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 peer-[.open]:grid-rows-[1fr] md:!grid-rows-[1fr]">
        <div className="overflow-hidden">{props.children}</div>
      </div>
    </div>
  );
};

export default DetailListWrap;
