import React from "react";

type Props = {
  text: string;
  labelColor: string /* primaryが職種、secondaryが業態、tertiaryがエリア */;
  onClick: () => void;
};

const LabelSelectable: React.FC<Props> = (props) => {
  const [selected, setSelected] = React.useState(false);
  const stateToggle = () => {
    setSelected(!selected);
  };
  return (
    <div
      onClick={() => {
        stateToggle();
        props.onClick();
      }}
      onKeyDown={stateToggle}
      role="button"
      tabIndex={0}
      className={`inline-block px-3 py-1 rounded-full leading-snug text-sm font-bold border border-white ${
        selected ? "selected" : ""
      } ${
        props.labelColor
      } [&.primary]:bg-primary-light [&.primary]:text-primary hover:[&.primary]:border-primary [&.primary.selected]:bg-primary [&.primary.selected]:text-primary-light [&.secondary]:bg-secondary-light [&.secondary]:text-secondary hover:[&.secondary]:border-secondary [&.secondary.selected]:bg-secondary [&.secondary.selected]:text-secondary-light [&.tertiary]:bg-tertiary-light [&.tertiary]:text-tertiary hover:[&.tertiary]:border-tertiary [&.tertiary.selected]:bg-tertiary [&.tertiary.selected]:text-tertiary-light`}
    >
      {props.text}
    </div>
  );
};

export default LabelSelectable;
