import React, { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

const DetailList: React.FC<Props> = (props) => {
  return (
    <dl className="whitespace-pre-line break-all md:grid md:grid-cols-[200px_1fr] [&_dt]:text-base [&_dt]:leading-[1.8] [&_dt]:font-bold [&_dd]:text-sm [&_dd]:leading-[1.8] [&_dd]:border-b [&_dd]:border-gray/20 sp:[&_dt]:mb-1 sp:[&_dt]:pt-6 sp:[&_dd]:pb-6 md:[&_dt]:py-4 md:[&_dt]:pr-6 md:[&_dt]:border-b md:[&_dt]:border-gray/20 md:[&_dd]:py-4 md:[&_dd]:text-base md:[&_dd]:leading-[1.8]">
      {props.children}
    </dl>
  );
};

export default DetailList;
