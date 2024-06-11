import React from "react";

type Props = {
  text: string;
  id?: string;
};

const DetailSubHeading: React.FC<Props> = (props) => {
  return (
    <h3
      id={props.id}
      className="my-6 border-l-4 border-black pl-2 text-xl font-bold scroll-mt-20"
    >
      {props.text}
    </h3>
  );
};

export default DetailSubHeading;
