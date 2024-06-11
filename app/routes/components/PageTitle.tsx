import React, { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

const PageTitle: React.FC<Props> = (props) => {
  return (
    <div className="py-20 px-4 bg-gray-100 md:px-7">
      <h2 className="text-3xl text-center font-bold leading-normal">
        {props.children}
      </h2>
    </div>
  );
};

export default PageTitle;
