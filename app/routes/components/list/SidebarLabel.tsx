import React from "react";

type Props = {
  text: string;
};

const SidebarLabel: React.FC<Props> = (props) => {
  const [selected, setSelected] = React.useState(false);
  const classToggle = () => {
    setSelected(!selected);
  };
  return (
    <div
      onClick={classToggle}
      onKeyDown={classToggle}
      role="button"
      tabIndex={0}
      className={`group block ${
        selected ? "selected" : ""
      } hover:bg-gray-100 [&.selected]:bg-gray-100`}
    >
      <div className="flex items-center">
        <p className="flex-1">{props.text}</p>
        <span className="inline-block ml-1">
          <svg className="hidden w-3 h-3 group-hover:block group-[.selected]:hidden">
            <use xlinkHref="/symbol-defs.svg#icon-plus"></use>
          </svg>
          <svg className="hidden w-3 h-3  group-[.selected]:block ">
            <use xlinkHref="/symbol-defs.svg#icon-delete"></use>
          </svg>
        </span>
      </div>
    </div>
  );
};

export default SidebarLabel;
