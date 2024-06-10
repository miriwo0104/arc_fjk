import React from "react";

type Props = {
  company: string;
  caseTitle: string;
  caseId: string;
};

const InquiryCaseForm: React.FC<Props> = (props) => {
  return (
    <article>
      <p>{props.company}</p>
      <p className="my-1 text-xl font-bold">{props.caseTitle}</p>
      <p>求人情報ID： {props.caseId}</p>
    </article>
  );
};

export default InquiryCaseForm;
