import React from "react";

type Props = {
  payment: string;
  holiday: string;
  location: string;
};
const Pickup: React.FC<Props> = (props) => {
  return (
    <section className="my-20 p-4 bg-gray-100">
      <h3 className="mb-6 text-2xl text-center font-bold">ピックアップ情報</h3>
      <div className="md:[&_dl]:grid md:[&_dl]:grid-cols-[160px_1fr] md:[&_dl]:gap-4 md:[&_dl]:p-4 md:[&_dl]:bg-white">
        <dl>
          <dt className="flex items-center">
            <span className="inline-block mr-2">
              <svg className="block w-4 h-4 fill-black">
                <use xlinkHref="/symbol-defs.svg#icon-dollar"></use>
              </svg>
            </span>
            <span>
              <strong>月給</strong>
            </span>
          </dt>
          <dd>{props.payment}</dd>
        </dl>
        <dl>
          <dt className="flex items-center">
            <span className="inline-block mr-2">
              <svg className="block w-4 h-4 fill-black">
                <use xlinkHref="/symbol-defs.svg#icon-check"></use>
              </svg>
            </span>
            <span>
              <strong>休日・休暇</strong>
            </span>
          </dt>
          <dd>{props.holiday}</dd>
        </dl>
        <dl>
          <dt className="flex items-center">
            <span className="inline-block mr-2">
              <svg className="block w-4 h-4 fill-black">
                <use xlinkHref="/symbol-defs.svg#icon-pin"></use>
              </svg>
            </span>
            <span>
              <strong>勤務地</strong>
            </span>
          </dt>
          <dd>{props.location}</dd>
        </dl>
      </div>
    </section>
  );
};

export default Pickup;
