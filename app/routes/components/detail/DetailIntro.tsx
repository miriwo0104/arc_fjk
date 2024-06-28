import React, { ReactNode } from "react";

type Props = {
  title: string;
  imgUrl?: string;
  children: ReactNode;
};

const DetailIntro: React.FC<Props> = (props) => {
  return (
    <section className="my-14 font-medium md:my-[96px]">
      <h3 className="relative mb-6 py-4 pl-6 pr-[107px] bg-primary-light text-2xl text-primary font-black leading-normal rounded-lg md:pl-8 md:pr-[152px] md:text-[28px] md:leading-normal">
        {props.title}
        <figure className="absolute right-0 bottom-0 w-[107px] md:w-[128px]">
          <img src={props.imgUrl} width="128" height="128" alt="" />
        </figure>
      </h3>
      <div className="px-2 text-sm leading-[1.8] md:px-4 md:text-base md:leading-[1.8]">
        {props.children}
      </div>
    </section>
  );
};

export default DetailIntro;
