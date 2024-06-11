import React from "react";

type Props = {
  text: string;
};

const SidebarSubHeading: React.FC<Props> = (props) => {
  return <h4 className="text-lg border-b border-black">{props.text}</h4>;
};

export default SidebarSubHeading;
