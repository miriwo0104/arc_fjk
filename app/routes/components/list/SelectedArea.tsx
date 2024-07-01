import LabelDeletable from "../LabelDeletable";
import type { Masters, Condition } from "~/types";

const SelectedArea = ({ selectedConditions, setSelectedConditions, masters }: { selectedConditions: Condition, setSelectedConditions: React.Dispatch<React.SetStateAction<Condition>>, masters: Masters }) => {
  return (
    <div className="bg-white rounded-lg shadow-[1px_1px_6px_0_rgba(51,51,51,0.15)]">
      <h4 className="py-2 px-4 rounded-[8px_8px_0_0] bg-gray-light text-sm text-gray leading-[1.4] font-bold md:px-6 md:text-[15px]">
        設定した条件
      </h4>
      {Object.keys(selectedConditions).every(
        (key) => selectedConditions[key as keyof Condition].length === 0
      ) ? (
        <div className="py-5 px-6 text-gray font-medium text-sm leading-normal md:py-6 md:text-[15px] md:leading-normal">
          <p>検索条件は指定されていません。</p>
        </div>
      ) : (
        <div className="pt-5 pb-1 px-4 pointer-events-none md:pt-6 md:pb-2 md:px-6 [&>div]:mr-4 [&>div]:mb-4">
          {Object.keys(selectedConditions).map((key) => {
            const labelColor =
              key === "occupation_type_ids"
                ? "primary"
                : key === "service_type_ids"
                ? "secondary"
                : key === "search_area_ids"
                ? "tertiary"
                : "default";
            return selectedConditions[key as keyof Condition].map((id) => {
              console.log(id);
              let text = id;
              if (key === "occupation_type_ids") {
                text = masters.occupationTypes.find((item) => item.id === id)?.name || id;
              } else if (key === "service_type_ids") {
                text = masters.serviceTypes.find((item) => item.id === id)?.name || id;
              } else if (key === "search_area_ids") {
                text = masters.searchAreas.find((item) => item.id === id)?.name || id;
              }
              return (
                <LabelDeletable
                  key={id}
                  text={text}
                  labelColor={labelColor}
                  handleSubCondition={(type, value) => {
                    setSelectedConditions((prevConditions) => {
                      const newValues = prevConditions[type].filter(
                        (item) => item !== value
                      );
                      return {
                        ...prevConditions,
                        [type]: newValues,
                      };
                    });
                  }}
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
