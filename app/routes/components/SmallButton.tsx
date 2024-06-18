import React from "react";

type Props = {
  text: string;
  icon?: string;
  btnColor?: string;
  handler?: React.MouseEventHandler<HTMLButtonElement>;
};

const SmallButton: React.FC<Props> = (props) => {
  if (props.icon === undefined) {
    return (
      <button
        onClick={props.handler}
        className={`inline-block w-full p-3 rounded-full text-white text-base leading-normal text-center font-bold bg-primary hover:bg-opacity-70 ${props.btnColor} [&.secondary]:bg-secondary hover:[&.secondary]:bg-opacity-70 [&.tertiary]:bg-tertiary hover:[&.tertiary]:bg-opacity-70`}
      >
        <span>{props.text}</span>
      </button>
    );
  } else {
    return (
      <button
        onClick={props.handler}
        className={`inline-block w-full p-3 rounded-full text-white text-base leading-normal text-center font-bold bg-primary hover:bg-opacity-70 ${props.btnColor} [&.secondary]:bg-secondary hover:[&.secondary]:bg-opacity-70 [&.tertiary]:bg-tertiary hover:[&.tertiary]:bg-opacity-70`}
      >
        <span className="flex items-center justify-center">
          <span className="flex-shrink-0 inline-block mr-2">
            <svg className="block w-6 h-6 fill-white">
              <use xlinkHref={`/symbol-defs.svg#icon-${props.icon}`}></use>
            </svg>
          </span>
          <span>{props.text}</span>
        </span>
      </button>
    );
  }
};

export default SmallButton;
