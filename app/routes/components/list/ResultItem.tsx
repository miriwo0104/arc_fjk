import React from "react";
import { Link } from "@remix-run/react";

type Props = {
  company: string;
  title: string;
  position: string;
  genre: string;
  payment: string;
  location: string;
  holiday: string;
  linkUrl: string;
};

const ResultItem: React.FC<Props> = (props) => {
  return (
    <article className="p-4 border border-gray-200">
      <h4 className="mb-1 text-xl font-bold">{props.title}</h4>
      <div>
        <p className="inline-block mb-1 mr-6">{props.company}</p>
        <ul className="inline-block mb-1">
          <li className="mb-1 inline-block after:content-['|'] after:inline-block after:mx-1.5">
            {props.position}
          </li>
          <li className="mb-1 inline-block">{props.genre}</li>
        </ul>
      </div>
      <ul className="mb-1 [&_li~li]:mt-1">
        <li>
          <div className="flex items-center">
            <span className="inline-block flex-shrink-0 mr-1">
              <svg className="block w-5 h-5">
                <use xlinkHref="/symbol-defs.svg#icon-dollar"></use>
              </svg>
            </span>
            <p className="flex-1">
              月給 <strong>{props.payment}</strong>
            </p>
          </div>
        </li>
        <li>
          <div className="flex items-center">
            <span className="inline-block flex-shrink-0 mr-1">
              <svg className="block w-5 h-5">
                <use xlinkHref="/symbol-defs.svg#icon-pin"></use>
              </svg>
            </span>
            <p className="flex-1">{props.location}</p>
          </div>
        </li>
        <li>
          <div className="flex items-center">
            <span className="inline-block flex-shrink-0 mr-1">
              <svg className="block w-5 h-5">
                <use xlinkHref="/symbol-defs.svg#icon-holiday"></use>
              </svg>
            </span>
            <p className="flex-1">{props.holiday}</p>
          </div>
        </li>
      </ul>
      <div className="mt-4 text-right">
        <Link to={props.linkUrl} className="inline-block">
          <span className="flex items-center">
            <span className="text-primary font-bold">求人詳細を見る</span>
            <span className="flex items-center justify-center w-10 h-10 rounded-full bg-primary ml-2">
              <svg className="block w-4 h-4 fill-white">
                <use xlinkHref="/symbol-defs.svg#icon-arrow-right"></use>
              </svg>
            </span>
          </span>
        </Link>
      </div>
    </article>
  );
};

export default ResultItem;
