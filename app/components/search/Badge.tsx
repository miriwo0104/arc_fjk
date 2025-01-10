import React, { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

const Badge: React.FC<Props> = (props) => {
  return (
    // 中に入る数字は最高3桁
    <sup className="inline-block ml-0.5 sp:absolute sp:top-1 sp:left-1/2 sp:translate-x-2.5 md:-top-1 md:ml-1">
      <span className="grid place-items-center text-white text-[10px] font-bold min-w-5 h-5 px-1 pb-[1px] rounded-full !bg-caution md:min-w-6 md:h-6 md:text-xs">
        {props.children}
      </span>
    </sup>
  );
};

export default Badge;
