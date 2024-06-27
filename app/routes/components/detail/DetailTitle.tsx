import React, { ReactNode } from "react";

type Props = {
  company: string;
  title: string;
  children: ReactNode;
};
const DetailTitle: React.FC<Props> = (props) => {
  return (
    <div>
      <p className="mb-2 text-gray text-sm leading-normal font-bold md:text-base md:leading-normal">
        {props.company}
      </p>
      <h2 className="mb-6 text-2xl font-black leading-normal md:text-[32px] md:leading-normal">
        {props.title}
      </h2>
      <ul className="my-6 text-brown text-[13px] leading-none font-bold md:my-4 [&_li]:inline-block [&_li]:py-[7px] [&_li]:px-2.5 [&_li]:border [&_li]:border-brown [&_li]:rounded-[3px] [&_li]:bg-gray-light [&_li]:mr-2 [&_li]:mb-2">
        {props.children}
      </ul>
    </div>
  );
};

export default DetailTitle;
