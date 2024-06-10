import React from "react";
import SmallButton from "../SmallButton";

type Props = {
  company: string;
  title: string;
};

const DetailInquiry: React.FC<Props> = (props) => {
  const linkToInquiry = () => {
    location.href = "/inquiry";
  };

  return (
    <div className="fixed left-0 bottom-0 p-1 w-full md:p-4">
      <div className="p-2 border border-gray-200 bg-white md:flex md:justify-between md:items-center">
        <div className="hidden flex-1 md:block">
          <p>{props.company}</p>
          <p>
            <strong>{props.title}</strong>
          </p>
        </div>
        <div className="flex-shirnk-0">
          <SmallButton
            handler={linkToInquiry}
            text="この求人に問い合わせする"
          ></SmallButton>
        </div>
      </div>
    </div>
  );
};

export default DetailInquiry;
