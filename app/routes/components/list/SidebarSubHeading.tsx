import React from "react";

type Props = {
  text: string;
};

const SidebarSubHeading: React.FC<Props> = (props) => {
  return (
    <h4 className="mt-5 mb-2 text-lg border-b border-black">{props.text}</h4>
  );
};

export default SidebarSubHeading;
