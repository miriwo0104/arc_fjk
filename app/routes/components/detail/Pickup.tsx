import React from "react";

type Props = {
  payment: string;
  holiday: string;
  location: string;
};
const Pickup: React.FC<Props> = (props) => {
  return (
    <section className="mb-16 py-8 px-4 bg-primary-light rounded-lg md:py-10 md:px-6">
      <div className="mb-6 text-center">
        <h3 className="relative inline-block text-primary text-2xl font-black leading-normal md:text-[28px] md:leading-normal">
          ピックアップ情報
          <span className="absolute -top-4 -right-7 w-7 md:-top-5 md:-right-9 md:w-9">
            <img
              src="/detail/detail-accent.webp"
              width="112"
              height="120"
              alt=""
            />
          </span>
        </h3>
      </div>
      <div className="bg-white rounded-lg px-2 text-sm leading-normal font-bold text-gray md:px-3 md:text-base md:leading-normal [&_dl]:py-4 [&_dl]:px-2 md:[&_dl]:grid md:[&_dl]:grid-cols-[168px_1fr] md:[&_dl]:items-center [&_dl~dl]:bg-[linear-gradient(to_right,#F08300_2px,transparent_2px)] [&_dl~dl]:bg-[length:8px_2px] [&_dl~dl]:bg-repeat-x [&_dl~dl]:bg-left-top">
        <dl>
          <dt className="sp:mb-2 flex items-center">
            <span className="flex-shrink-0 flex items-center justify-center w-7 aspect-square rounded-full bg-gray-light mr-2 md:w-8">
              <svg className="block w-[14px] aspect-square fill-primary md:w-4">
                <use xlinkHref="/symbol-defs.svg#icon-dollar"></use>
              </svg>
            </span>
            <strong className="text-lg font-bold leading-[1.8] md:text-xl md:leading-[1.8]">
              月給
            </strong>
          </dt>
          <dd>
            <strong className="text-2xl font-black text-secondary leading-normal md:text-[32px] leading-normal">
              {props.payment}
            </strong>
          </dd>
        </dl>
        <dl>
          <dt className="sp:mb-2 flex items-center">
            <span className="flex-shrink-0 flex items-center justify-center w-7 aspect-square rounded-full bg-gray-light mr-2 md:w-8">
              <svg className="block w-[14px] aspect-square fill-primary md:w-4">
                <use xlinkHref="/symbol-defs.svg#icon-pin2"></use>
              </svg>
            </span>
            <strong className="text-lg font-bold leading-[1.8] md:text-xl md:leading-[1.8]">
              勤務地
            </strong>
          </dt>
          <dd>{props.location}</dd>
        </dl>
        <dl>
          <dt className="sp:mb-2 flex items-center">
            <span className="flex-shrink-0 flex items-center justify-center w-7 aspect-square rounded-full bg-gray-light mr-2 md:w-8">
              <svg className="block w-[14px] aspect-square fill-primary md:w-4">
                <use xlinkHref="/symbol-defs.svg#icon-holiday"></use>
              </svg>
            </span>
            <strong className="text-lg font-bold leading-[1.8] md:text-xl md:leading-[1.8]">
              休日・休暇
            </strong>
          </dt>
          <dd>
            <p className="line-clamp-2 md:line-clamp-1">{props.holiday}</p>
          </dd>
        </dl>
      </div>
    </section>
  );
};

export default Pickup;
