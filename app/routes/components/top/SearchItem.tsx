import React from "react";
import { Link } from "@remix-run/react";

type Props = {
  linkUrl: string;
  imageUrl: string;
  text: string;
};

const SearchItem: React.FC<Props> = (props) => {
  return (
    <Link
      to={props.linkUrl}
      className="group block rounded overflow-hidden bg-primary"
    >
      <figure className="relative aspect-[146/112] md:aspect-[195/150] group-hover:translate-x-[-4px] group-hover:translate-y-[-4px]">
        <img
          className="object-cover object-center w-full h-full"
          src={props.imageUrl}
          alt=""
        />
        <figcaption className="absolute bottom-0 left-0 w-full p-1.5 font-black text-white text-[13px] leading-[1.8] md:p-2 md:text-sm md:leading-[1.8]">
          {props.text}
        </figcaption>
      </figure>
    </Link>
  );
};

export default SearchItem;
