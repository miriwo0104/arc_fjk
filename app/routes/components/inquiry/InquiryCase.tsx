import React from "react";

type Props = {
  company: string;
  caseTitle: string;
  caseId: string;
};

const InquiryCase: React.FC<Props> = (props) => {
  return (
    <article className="py-6 px-4 rounded-lg bg-gray-light md:p-10">
      <h3 className="mb-4 pl-3 border-l-4 border-primary text-base leading-[1.8] font-bold md:mb-6 md:text-xl md:leading-normal md:font-black">
        この求人に問い合わせする
      </h3>
      <div className="py-5 px-4 rounded-lg bg-white shadow-[2px_2px_12px_0_rgba(51,51,51,0.10)] font-bold md:p-6">
        <p className="mb-1 text-gray text-xs leading-normal md:text-sm md:leading-normal">
          {props.company}
        </p>
        <p className="text-base leading-normal md:text-2xl md:leading-normal">
          {props.caseTitle}
        </p>
        <p className="flex items-center flex-wrap mt-4">
          <span className="flex-shrink-0 mr-3 text-brown text-xs font-bold leading-tight py-1 px-4 rounded border border-brown bg-gray-light md:mr-4 md:text-sm md:leading-tight">
            求人情報ID
          </span>
          <span className="text-xs tracking-[0.4em] md:text-sm">
            {props.caseId}
          </span>
        </p>
      </div>
    </article>
  );
};

export default InquiryCase;
