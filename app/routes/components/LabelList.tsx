import React, { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

const LabelList: React.FC<Props> = (props) => {
  return (
    <dl className="[&_dt]:mt-8 [&_dt]:mb-4 [&_dt]:font-black [&_dt]:text-base [&_dt]:leading-normal [&_dd>*]:mr-2 [&_dd>*]:mb-2 md:[&_dt]:text-lg md:[&_dt]:leading-normal">
      {props.children}
    </dl>
  );
};

export default LabelList;
