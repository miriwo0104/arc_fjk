import React from "react";
import { type Dispatch } from "react";
import MediumButton from "../MediumButton";
import DirectSearchModal from "../search/DirectSearchModal";
import { useTransition } from "react-transition-state";
import type {
  Masters,
  Condition,
} from "~/types";

type Props = {
  masters: Masters;
  handleAddCondition: (type: keyof Condition, value: string | string[]) => void;
  handleSubCondition: (type: keyof Condition, value: string | string[]) => void;
  handleResetConditions: () => void;
  handleVisibleToFalse: () => void;
  selectedConditions: Condition;
  setSelectedConditions: Dispatch<React.SetStateAction<Condition>>;
  initialState: Condition;
};

{
  /* sp時のみ表示 */
}
const SpFixedArea: React.FC<Props> = (props) => {
  const [visible, setVisible] = React.useState(false);
  const [number, setNumber] = React.useState(0);
  const masters = props.masters;
  const handleAddCondition = props.handleAddCondition;
  const handleSubCondition = props.handleSubCondition;
  const handleResetConditions = props.handleResetConditions;
  const selectedConditions = props.selectedConditions;
  const setSelectedConditions = props.setSelectedConditions;
  const initialState = props.initialState;

  // モーダル開閉アニメーション用
  const [{ status }, transitionToggle] = useTransition({
    timeout: 1,
    preEnter: true,
  });

  const stateToggle = () => {
    setVisible(!visible);
    setNumber(0);
    transitionToggle(true);
  };

  // この条件で検索するボタンクリック時の挙動
  const handleVisibleToFalse = () => {
    transitionToggle(false);
    setTimeout(() => {
      setVisible(false);
    }, 1000);
  };

  // 閉じる（x）ボタンクリック時の挙動
  const handleVisibleToFalseForClose = () => {
    transitionToggle(false);
    setTimeout(() => {
      setVisible(false);
    }, 1000);
  };

  return (
    <>
      <div className="md:hidden animate-fadeIn fixed bottom-0 left-0 w-full py-4 bg-white text-center [&_button]:w-[280px]">
        <MediumButton
          handler={stateToggle}
          text="検索条件を変更する"
          color="white"
        ></MediumButton>
      </div>
      <div className={`group ${status}`}>
        {visible && (
          <DirectSearchModal
            setVisible={setVisible}
            activeTab={number}
            masters={masters}
            handleAddCondition={handleAddCondition}
            handleSubCondition={handleSubCondition}
            handleResetConditions={handleResetConditions}
            handleVisibleToFalse={handleVisibleToFalse}
            handleVisibleToFalseForClose={handleVisibleToFalseForClose}
            selectedConditions={selectedConditions}
            setSelectedConditions={setSelectedConditions}
            initialState={initialState}
          />
        )}
      </div>
    </>
  );
};

export default SpFixedArea;
