import React from "react";
import MediumButton from "../MediumButton";

type Props = {
  company: string;
  title: string;
};

const DetailInquiry: React.FC<Props> = (props) => {
  const linkToInquiry = () => {
    location.href = "/inquiry";
  };

  return (
    <div className="fixed bg-white animate-fadeIn sp:left-0 sp:bottom-0 sp:w-full sp:py-4 md:bottom-5 md:left-[50%] md:translate-x-[-50%] md:w-[1080px] md:max-w-[calc(100%_-_56px)] md:px-6 md:py-4 md:shadow-[2px_2px_12px_0_rgba(51,51,51,0.25)] md:rounded-lg">
      <div className="md:flex md:justify-between md:items-center md:w-full">
        <div className="hidden flex-1 md:block md:mr-8">
          <p className="text-gray text-sm leading-normal font-bold mb-1">
            {props.company}
          </p>
          <p className="text-base leading-normal font-bold">{props.title}</p>
        </div>
        <div className="flex-shirnk-0 sp:text-center [&_button]:w-[280px] md:[&_button]:px-1">
          <MediumButton
            handler={linkToInquiry}
            text="この求人に問い合わせする"
            color="primary-gradient"
          ></MediumButton>
        </div>
      </div>
    </div>
  );
};

export default DetailInquiry;
