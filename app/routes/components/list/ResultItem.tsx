import React from "react";
import { Link } from "@remix-run/react";

type Props = {
  imageUrl: string;
  company: string;
  title: string;
  position: string;
  genre: string;
  payment: string;
  location: string;
  detail: string;
  linkUrl: string;
};

const ResultItem: React.FC<Props> = (props) => {
  return (
    <article className="p-4 border border-gray-200">
      <figure className="block aspect-[5/1] mb-2">
        <img
          src={props.imageUrl}
          alt=""
          className="object-cover object-center w-full h-full"
        />
      </figure>
      <p className="mb-1">{props.company}</p>
      <h4 className="mb-1 text-xl font-bold">{props.title}</h4>
      <ul className="mb-1">
        <li className="mb-1 inline-block after:content-['|'] after:inline-block after:mx-1.5">
          {props.position}
        </li>
        <li className="mb-1 inline-block">{props.genre}</li>
      </ul>
      <ul className="mb-1">
        <li className="inline-block mb-1 mr-4">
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
        <li className="inline-block mb-1">
          <div className="flex items-center">
            <span className="inline-block flex-shrink-0 mr-1">
              <svg className="block w-5 h-5">
                <use xlinkHref="/symbol-defs.svg#icon-pin"></use>
              </svg>
            </span>
            <p className="flex-1">{props.location}</p>
          </div>
        </li>
      </ul>
      <dl className="bg-gray-100 p-2">
        <dt>仕事内容</dt>
        <dd>{props.detail}</dd>
      </dl>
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
