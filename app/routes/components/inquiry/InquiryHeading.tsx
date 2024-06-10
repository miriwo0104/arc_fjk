import React, { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

const InquiryHeading: React.FC<Props> = (props) => {
  return (
    <h3 className="mb-4 pl-3 border-l-4 border-black text-2xl font-bold">
      {props.children}
    </h3>
  );
};

export default InquiryHeading;
