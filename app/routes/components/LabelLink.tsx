import React from "react";
import { Link } from "@remix-run/react";

type Props = {
  text: string;
  labelColor: string /* primaryが職種、secondaryが業態、tertiaryがエリア */;
  linkUrl: string;
};

const LabelLink: React.FC<Props> = (props) => {
  return (
    <Link
      to={props.linkUrl}
      className={`inline-block px-3 py-1 rounded-full leading-snug text-sm leading-[1.8] font-bold ${props.labelColor} [&.primary]:bg-primary-light [&.primary]:text-primary hover:[&.primary]:bg-primary hover:[&.primary]:text-primary-light [&.secondary]:bg-secondary-light [&.secondary]:text-secondary hover:[&.secondary]:bg-secondary hover:[&.secondary]:text-secondary-light [&.tertiary]:bg-tertiary-light [&.tertiary]:text-tertiary hover:[&.tertiary]:bg-tertiary hover:[&.tertiary]:text-tertiary-light`}
    >
      {props.text}
    </Link>
  );
};

export default LabelLink;
