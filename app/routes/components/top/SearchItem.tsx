import React from "react";
import { Link } from "@remix-run/react";

type Props = {
  linkUrl: string;
  imageUrl: string;
  text: string;
};

const SearchItem: React.FC<Props> = (props) => {
  return (
    <Link to={props.linkUrl}>
      <figure className="relative aspect-[195/150]">
        <img
          className="object-cover object-center w-full h-full"
          src={props.imageUrl}
          alt=""
        />
        <figcaption className="absolute bottom-0 left-0 w-full bg-black text-white text-xs">
          {props.text}
        </figcaption>
      </figure>
    </Link>
  );
};

export default SearchItem;
