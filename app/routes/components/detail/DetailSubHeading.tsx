import React from "react";

type Props = {
  text: string;
  id?: string;
};

const DetailSubHeading: React.FC<Props> = (props) => {
  return (
    <h4
      id={props.id}
      className="mt-14 mb-2 border-l-4 border-primary pl-4 text-xl leading-normal font-bold scroll-mt-[88px] md:scroll-mt-[112px] md:mt-20 md:mb-4 md:text-2xl md:leading-normal first:mt-0"
    >
      {props.text}
    </h4>
  );
};

export default DetailSubHeading;
