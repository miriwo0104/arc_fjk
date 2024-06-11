import React from "react";

type Props = {
  text: string;
  icon: string;
  color: string;
  handler: React.MouseEventHandler<HTMLButtonElement>;
};

const TopSearchButton: React.FC<Props> = (props) => {
  return (
    <button
      onClick={props.handler}
      className={`group inline-block p-1 bg-white rounded border border-gray-200 ${props.color} hover:[&.primary]:border-primary hover:[&.secondary]:border-secondary hover:[&.tertiary]:border-tertiary`}
    >
      <span className="flex items-center justify-center">
        <span
          className={`flex-shrink-0 flex items-center justify-center w-10 h-10 mr-2 rounded-full group-[.primary]:bg-primary group-[.secondary]:bg-secondary group-[.tertiary]:bg-tertiary`}
        >
          <svg className="block w-7 h-7 fill-white">
            <use xlinkHref={`/symbol-defs.svg#icon-${props.icon}`}></use>
          </svg>
        </span>
        <span
          className={`font-bold group-[.primary]:text-primary group-[.secondary]:text-secondary group-[.tertiary]:text-tertiary`}
        >
          <span>{props.text}</span>
        </span>
      </span>
    </button>
  );
};

export default TopSearchButton;
