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
      className={`inline-block px-3 py-1 rounded-full leading-snug text-sm font-bold border border-white ${props.labelColor} [&.primary]:bg-primary-light [&.primary]:text-primary hover:[&.primary]:border-primary [&.secondary]:bg-secondary-light [&.secondary]:text-secondary hover:[&.secondary]:border-secondary [&.tertiary]:bg-tertiary-light [&.tertiary]:text-tertiary hover:[&.tertiary]:border-tertiary`}
    >
      {props.text}
    </Link>
  );
};

export default LabelLink;
