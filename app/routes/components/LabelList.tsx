import React, { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

const LabelList: React.FC<Props> = (props) => {
  return (
    <dl className="[&_dt]:mt-5 [&_dt]:mb-2 [&_dt]:font-bold [&_dd>*]:mr-1 [&_dd>*]:mb-1">
      {props.children}
    </dl>
  );
};

export default LabelList;
