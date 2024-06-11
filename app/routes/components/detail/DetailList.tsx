import React, { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

const DetailList: React.FC<Props> = (props) => {
  return (
    <dl className="whitespace-pre-line break-all md:grid md:grid-cols-[200px_1fr] md:gap-4 [&_dt]:font-bold [&_dt]:border-b [&_dt]:border-gray-100 [&_dd]:border-b [&_dd]:border-gray-100">
      {props.children}
    </dl>
  );
};

export default DetailList;
