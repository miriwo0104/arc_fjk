import React, { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

const PageTitle: React.FC<Props> = (props) => {
  return (
    <div className="flex items-center justify-center w-full min-h-[166px] p-4 bg-primary bg-[url('/bg-pagetitle_sp.webp')] bg-center bg-no-repeat bg-[length:auto_100%] md:min-h-[300px] md:p-7 md:bg-[url('/bg-pagetitle_pc.webp')]">
      <h2 className="text-center text-2xl text-white font-black leading-normal md:text-5xl md:leading-normal">
        {props.children}
      </h2>
    </div>
  );
};

export default PageTitle;
