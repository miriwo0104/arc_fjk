import React, { ReactNode } from "react";

type Props = {
  imgUrl?: string;
  children: ReactNode;
};

const WorkOverview: React.FC<Props> = (props) => {
  if (props.imgUrl === undefined) {
    // imgUrlが渡されていない場合
    return (
      <section className="my-20 p-7 bg-gray-100">
        <h3 className="mb-6 text-center text-2xl font-bold">
          こんな人を募集しています！
        </h3>
        <div>{props.children}</div>
      </section>
    );
  } else {
    return (
      <section className="my-20 p-7 bg-gray-100">
        <figure className="mb-2 mx-auto w-40 h-40 rounded-full overflow-hidden">
          <img
            src={props.imgUrl}
            alt=""
            className="object-cover object-center w-full h-full"
          />
        </figure>
        <h3 className="mb-6 text-center text-2xl font-bold">
          こんな仕事をお任せします
        </h3>
        <div>{props.children}</div>
      </section>
    );
  }
};

export default WorkOverview;
