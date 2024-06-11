import React from "react";

type Props = {
  text: string;
  icon: string;
};

const SidebarHeading: React.FC<Props> = (props) => {
  return (
    <h4>
      <span className="flex items-center">
        <span className="flex-shrink-0 inline-block mr-2">
          <svg className="block w-6 h-6">
            <use xlinkHref={`/symbol-defs.svg#icon-${props.icon}`}></use>
          </svg>
        </span>
        <span className="flex-1 text-xl font-bold">{props.text}</span>
      </span>
    </h4>
  );
};

export default SidebarHeading;
