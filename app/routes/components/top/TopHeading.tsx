import React from "react";

type Props = {
  text: string;
  icon: string;
};

const TopHeading: React.FC<Props> = (props) => {
  return (
    <h3>
      <span className="flex items-center">
        <span className="flex-shrink-0 inline-block mr-2">
          <svg className="block w-10 h-10">
            <use xlinkHref={`/symbol-defs.svg#icon-${props.icon}`}></use>
          </svg>
        </span>
        <span className="flex-1 text-2xl font-bold">{props.text}</span>
      </span>
    </h3>
  );
};

export default TopHeading;
