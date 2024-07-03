import React from "react";
import type { Condition } from "~/types";

type Props = {
  text: string;
  type: keyof Condition;
  value: string | string[];
  selectedConditions: Condition;
  handleAddCondition: (type: keyof Condition, value: string | string[]) => void;
  handleSubCondition: (type: keyof Condition, value: string | string[]) => void;
};

const SidebarLabel: React.FC<Props> = (props) => {
  const isSelected = props.selectedConditions[props.type].includes(
    props.value as string
  );
  const [selected, setSelected] = React.useState(isSelected);

  const stateToggle = () => {
    const newSelected = !selected;
    setSelected(newSelected);
    if (newSelected) {
      props.handleAddCondition(props.type, props.value);
    } else {
      props.handleSubCondition(props.type, props.value);
    }
  };

  React.useEffect(() => {
    setSelected(isSelected);
  }, [props.selectedConditions, isSelected]);

  return (
    <div
      onClick={stateToggle}
      onKeyDown={stateToggle}
      role="button"
      tabIndex={0}
      className={`group block rounded ${
        selected ? "selected" : ""
      } hover:bg-primary-light hover:text-primary [&.selected]:text-primary`}
    >
      <div className="flex items-center py-1 px-2 text-xs font-medium leading-[1.4]">
        <p className="w-[calc(100%_-_14px)]">{props.text}</p>
        <span className="inline-block ml-1 [&_svg]:fill-primary">
          <svg className="hidden w-2.5 h-2.5 group-hover:block group-[.selected]:hidden">
            <use xlinkHref="/symbol-defs.svg#icon-plus"></use>
          </svg>
          <svg className="hidden w-2.5 h-2.5 group-[.selected]:block ">
            <use xlinkHref="/symbol-defs.svg#icon-minus"></use>
          </svg>
        </span>
      </div>
    </div>
  );
};

export default SidebarLabel;
