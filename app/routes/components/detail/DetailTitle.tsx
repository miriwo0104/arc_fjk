import React from "react";

type Props = {
  company: string;
  title: string;
  position: string;
  genre: string;
};
const DetailTitle: React.FC<Props> = (props) => {
  return (
    <div>
      <p>{props.company}</p>
      <h2 className="text-2xl font-bold">{props.title}</h2>
      <ul className="flex flex-wrap">
        <li className="inline-block after:content-['|'] after:inline-block after:mx-2">
          {props.position}
        </li>
        <li className="inline-block">{props.genre}</li>
      </ul>
    </div>
  );
};

export default DetailTitle;
