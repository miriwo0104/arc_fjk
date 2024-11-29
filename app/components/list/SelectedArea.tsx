import { useSearch } from "~/context/SearchContext";
import LabelDeletable from "../LabelDeletable";
import type { Masters, Condition } from "~/types";

type Props = {
  masters: Masters;
};

const SelectedArea = ({ masters }: Props) => {
  const { appliedConditions: listLoadConditions } = useSearch();

  const getLabelColor = (key: keyof Condition) => {
    switch (key) {
      case "occupation_type_ids":
        return "primary";
      case "service_type_ids":
        return "secondary";
      case "search_area_ids":
        return "tertiary";
      default:
        return "default";
    }
  };

  const getText = (key: keyof Condition, id: string) => {
    switch (key) {
      case "occupation_type_ids":
        return (
          masters.occupationTypes.find((item) => item.id === id)?.name || id
        );
      case "service_type_ids":
        return masters.serviceTypes.find((item) => item.id === id)?.name || id;
      case "search_area_ids":
        return masters.searchAreas.find((item) => item.id === id)?.name || id;
      default:
        return id;
    }
  };

  const hasNoConditions = Object.keys(listLoadConditions).every(
    (key) => listLoadConditions[key as keyof Condition].length === 0
  );

  return (
    <div className="bg-white rounded-lg shadow-[1px_1px_6px_0_rgba(51,51,51,0.15)]">
      <h4 className="py-2 px-4 rounded-[8px_8px_0_0] bg-gray-light text-sm text-gray leading-[1.4] font-bold md:px-6 md:text-[15px]">
        設定した条件
      </h4>
      {hasNoConditions ? (
        <div className="py-5 px-6 text-gray font-medium text-sm leading-normal md:py-6 md:text-[15px] md:leading-normal">
          <p>検索条件は指定されていません。</p>
        </div>
      ) : (
        <div className="pt-5 pb-1 px-4 pointer-events-none md:pt-6 md:pb-2 md:px-6 [&>div]:mr-4 [&>div]:mb-4">
          {Object.keys(listLoadConditions).map((key) => {
            const labelColor = getLabelColor(key as keyof Condition);

            return listLoadConditions[key as keyof Condition].map((id) => {
              const text = getText(key as keyof Condition, id);

              return (
                <LabelDeletable
                  key={id}
                  text={text}
                  labelColor={labelColor}
                  type={key as keyof Condition}
                  value={id}
                />
              );
            });
          })}
        </div>
      )}
    </div>
  );
};

export default SelectedArea;
