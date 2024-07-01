import React, { ReactNode } from "react";

type Props = {
  imgUrl: string;
  color: string;
  titleStrong: string;
  titleSmall: string;
  children: ReactNode;
  notice?: string;
};
const Contact1Item: React.FC<Props> = (props) => {
  return (
    <article
      className={`group ${props.color} rounded-lg bg-white overflow-hidden md:flex`}
    >
      <figure className="md:w-[44%]">
        <img
          src={props.imgUrl}
          alt=""
          className="w-full h-full object-cover object-center"
        />
      </figure>
      <div className="p-5 md:w-[56%] md:grid md:items-center md:py-6 md:px-6 md:px-10">
        <div>
          <h5 className="mb-2">
            <strong
              className={`font-black text-2xl leading-normal md:text-[28px] md:leading-[1.8] group-[.primary]:text-primary group-[.green]:text-green`}
            >
              {props.titleStrong}
            </strong>
            <br className="sp:hidden" />
            <small className="font-black text-lg leading-normal md:text-2xl md:leading-normal">
              {props.titleSmall}
            </small>
          </h5>
          <div className="font-medium [&_p]:text-sm [&_p]:leading-[1.8] md:[&_p]:text-base md:[&_p]:leading-[1.8]">
            {props.children}
          </div>
          <div className="text-center"></div>
          <p className="mt-2 text-center text-xs">{props.notice}</p>
        </div>
      </div>
    </article>
  );
};

export default Contact1Item;
