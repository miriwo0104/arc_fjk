import React from "react";

type Props = {
  text: string;
  icon?: string;
  color?: string;
  handler?: React.MouseEventHandler<HTMLButtonElement>;
};

const MediumButton: React.FC<Props> = (props) => {
  if (props.icon === undefined) {
    return (
      <button
        onClick={props.handler}
        className={`inline-block py-3 px-12 rounded-full bg-primary text-white text-base text-center font-bold ${props.color} [&.gray]:bg-gray-200 [&.gray]:text-gray-500`}
      >
        <span>{props.text}</span>
      </button>
    );
  } else {
    return (
      <button
        onClick={props.handler}
        className={`inline-block py-3 px-12 rounded-full bg-primary text-white text-base text-center font-bold ${props.color} [&.gray]:bg-gray-200 [&.gray]:text-gray-500`}
      >
        <span className="flex items-center justify-center">
          <span>{props.text}</span>
          <span className="flex-shrink-0 inline-block ml-2">
            <svg className="block w-5 h-5 fill-white">
              <use xlinkHref={`/symbol-defs.svg#icon-${props.icon}`}></use>
            </svg>
          </span>
        </span>
      </button>
    );
  }
};

export default MediumButton;
