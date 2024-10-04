import React, { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

const PageTitle: React.FC<Props> = (props) => {
  return (
    // NOTE: className周りでうまく画像取得できない問題があり、環境関係なく本番のR2を見に行くようにしている
    <div className="flex items-center justify-center w-full min-h-[166px] p-4 bg-primary bg-[url('https://public.fjob-kyujin.com/public/bg-pagetitle_sp.webp')] bg-center bg-no-repeat bg-[length:auto_100%] md:min-h-[300px] md:p-7 md:bg-[url('https://public.fjob-kyujin.com/public/bg-pagetitle_pc.webp')]">
      <h2 className="text-center text-2xl text-white font-black leading-normal md:text-5xl md:leading-normal">
        {props.children}
      </h2>
    </div>
  );
};

export default PageTitle;
