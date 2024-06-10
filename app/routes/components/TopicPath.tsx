import React from "react";
import { Link } from "@remix-run/react";

type Props = {
  text: string;
};

const TopicPath: React.FC<Props> = (props) => {
  return (
    <div className="p-4 border-t border-b border-gray-500 md:px-7">
      <ul className="flex flex-wrap">
        <li className="after:content-['>'] after:mx-1">
          <Link to="/">TOP</Link>
        </li>
        <li>{props.text}</li>
      </ul>
    </div>
  );
};

export default TopicPath;
