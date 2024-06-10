import React from "react";

type Props = {
  text: string;
  id?: string;
};

const DetailHeading: React.FC<Props> = (props) => {
  return (
    <h3
      id={props.id}
      className="mt-20 mb-10 p-4 bg-gray-100 text-2xl font-bold scroll-mt-20"
    >
      {props.text}
    </h3>
  );
};

export default DetailHeading;
