import React from "react";

type Props = {
  text: string;
  labelColor: string /* primaryが職種、secondaryが業態、tertiaryがエリア */;
};

const LabelDeletable: React.FC<Props> = (props) => {
  const [deleted, setDeleted] = React.useState(false);
  const stateToggle = () => {
    setDeleted(!deleted);
  };
  return (
    <div
      onClick={stateToggle}
      onKeyDown={stateToggle}
      role="button"
      tabIndex={0}
      className={`group relative inline-block px-3 py-1 rounded-full leading-snug text-sm font-bold border border-white ${
        deleted ? "deleted" : ""
      } [&.deleted]:hidden ${
        props.labelColor
      } [&.primary]:bg-primary-light [&.primary]:text-primary hover:[&.primary]:border-primary [&.secondary]:bg-secondary-light [&.secondary]:text-secondary hover:[&.secondary]:border-secondary [&.tertiary]:bg-tertiary-light [&.tertiary]:text-tertiary hover:[&.tertiary]:border-tertiary`}
    >
      {props.text}
      <div className="absolute -top-1 -right-1.5 w-4 h-4 opacity-0 group-hover:opacity-100">
        <span className="flex items-center justify-center w-full h-full rounded-full bg-white border border-gray-500">
          <svg className="block w-2 h-2 fill-black">
            <use xlinkHref="/symbol-defs.svg#icon-delete"></use>
          </svg>
        </span>
      </div>
    </div>
  );
};

export default LabelDeletable;
