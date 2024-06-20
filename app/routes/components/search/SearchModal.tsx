import React from "react";
import { type Dispatch } from "react";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import LabelSelectable from "../LabelSelectable";
import MediumButton from "../MediumButton";
import LabelList from "../LabelList";
import type {
  SearchAreaCategory,
  SearchAreaCategories,
  SearchArea,
  ServiceTypeCategory,
  ServiceTypeCategories,
  ServiceType,
  Masters,
} from "~/types";

type Props = {
  setVisible: Dispatch<React.SetStateAction<boolean>>;
  activeTab: number;
  masters: Masters;
};

const SearchModal: React.FC<Props> = (props) => {
  const [tabIndex, setTabIndex] = React.useState(props.activeTab);
  function closeModal() {
    props.setVisible(false);
  }
  const masters = props.masters;
  const searchAreaCategories = masters.searchAreaCategories.reduce((acc: SearchAreaCategories, category: SearchAreaCategory) => {
    acc[category.key] = category;
    return acc;
  }, {});
  const searchAreas = masters.searchAreas;
  const searchAreasForTokyo = searchAreas.filter((area: SearchArea) => area.search_area_category_id === searchAreaCategories['tokyo']['id']);
  const searchAreasForKanto = searchAreas.filter((area: SearchArea) => area.search_area_category_id === searchAreaCategories['kanto']['id']);
  const searchAreasForKansai = searchAreas.filter((area: SearchArea) => area.search_area_category_id === searchAreaCategories['kansai']['id']);
  const searchAreasForSearchAreaCategoryOther = searchAreas.filter((area: SearchArea) => area.search_area_category_id === searchAreaCategories['search-area-category-other']['id']);

  const serviceTypeCategories = masters.serviceTypeCategories.reduce((acc: ServiceTypeCategories, category: ServiceTypeCategory) => {
    acc[category.key] = category;
    return acc;
  }, {});
  const serviceTypes = masters.serviceTypes;
  const serviceTypesForJapaneseCuisine = serviceTypes.filter((type: ServiceType) => type.service_type_category_id === serviceTypeCategories['japanese-cuisine']['id']);
  const serviceTypesForWesternCuisine = serviceTypes.filter((type: ServiceType) => type.service_type_category_id === serviceTypeCategories['western-cuisine']['id']);
  const serviceTypesForChineseCuisine = serviceTypes.filter((type: ServiceType) => type.service_type_category_id === serviceTypeCategories['chinese-cuisine']['id']);
  const serviceTypesForGrilledFriedHotpot = serviceTypes.filter((type: ServiceType) => type.service_type_category_id === serviceTypeCategories['grilled-fried-hotpot']['id']);
  const serviceTypesForAlcoholicBeverages = serviceTypes.filter((type: ServiceType) => type.service_type_category_id === serviceTypeCategories['alcoholic-beverages']['id']);
  const serviceTypesForSnacks = serviceTypes.filter((type: ServiceType) => type.service_type_category_id === serviceTypeCategories['snacks']['id']);
  const serviceTypesForEthnicCuisine = serviceTypes.filter((type: ServiceType) => type.service_type_category_id === serviceTypeCategories['ethnic-cuisine']['id']);
  const serviceTypesForNoodlesBowlsFastFood = serviceTypes.filter((type: ServiceType) => type.service_type_category_id === serviceTypeCategories['noodles-bowls-fast-food']['id']);
  const serviceTypesForFacilities = serviceTypes.filter((type: ServiceType) => type.service_type_category_id === serviceTypeCategories['facilities']['id']);
  const serviceTypesForFoodManufacturingSales = serviceTypes.filter((type: ServiceType) => type.service_type_category_id === serviceTypeCategories['food-manufacturing-sales']['id']);
  const serviceTypesForAmusement = serviceTypes.filter((type: ServiceType) => type.service_type_category_id === serviceTypeCategories['amusement']['id']);
  const serviceTypesForServiceTypeCategoryOther = serviceTypes.filter((type: ServiceType) => type.service_type_category_id === serviceTypeCategories['service_type_category-other']['id']);

  return (
    <div className="fixed inset-0 overflow-auto z-50 animate-fadeIn">
      <div className="fixed inset-0 bg-black/10"></div>
      <div className="relative bg-white">
        <button
          onClick={closeModal}
          className="fixed top-2 right-2 md:top-4 lg:right-14 z-10"
        >
          <span className="flex items-center justify-center rounded-full bg-primary w-[72px] aspect-square md:w-20">
            <span className="block">
              <svg className="block w-4 h-4 mx-auto fill-white">
                <use xlinkHref="/symbol-defs.svg#icon-delete"></use>
              </svg>
              <span className="block mt-2 text-white text-[10px] font-bold tracking-none leading-none">
                閉じる
              </span>
            </span>
          </span>
        </button>
        <div className="min-h-screen pt-[88px] px-4 pb-44 md:max-w-[1232px] md:mx-auto md:pt-[112px] md:px-24">
          <div className="mb-8 text-center sp:mt-2 md:mb-14">
            <h2 className="relative inline-block pt-4 text-primary text-[32px] leading-normal font-black md:pt-10 md:text-5xl">
              求人検索
              <span className="absolute top-0 -right-7 w-7 md:w-14 md:-right-14">
                <img
                  src="/search/search-accent.webp"
                  width="56"
                  height="60"
                  alt=""
                />
              </span>
            </h2>
          </div>
          <Tabs
            selectedIndex={tabIndex}
            onSelect={(index) => setTabIndex(index)}
          >
            <TabList className="sticky top-0 grid grid-cols-3 mb-10 bg-white">
              <Tab className="cursor-pointer [&_span]:aria-selected:bg-secondary [&_p]:aria-selected:text-secondary [&>div]:aria-selected:border-secondary">
                <div className="pt-2 pb-1 px-1 border-b-4 border-muted-dark text-center md:flex md:items-center md:justify-center md:pt-5 md:pb-4">
                  <span className="flex items-center justify-center w-10 aspect-square rounded-full bg-muted-dark sp:mx-auto md:w-14 md:mr-4">
                    <svg className="w-6 aspect-square fill-white md:w-8">
                      <use xlinkHref="/symbol-defs.svg#icon-bowl"></use>
                    </svg>
                  </span>
                  <p className="text-muted-dark text-lg font-bold leading-[1.8] md:text-xl lg:text-[28px]">
                    業態
                    <small className="text-xl font-bold hidden lg:inline">
                      を選択
                    </small>
                  </p>
                </div>
              </Tab>
              <Tab className="cursor-pointer [&_span]:aria-selected:bg-primary [&_p]:aria-selected:text-primary [&>div]:aria-selected:border-primary">
                <div className="pt-2 pb-1 px-1 border-b-4 border-muted-dark text-center md:flex md:items-center md:justify-center md:pt-5 md:pb-4">
                  <span className="flex items-center justify-center w-10 aspect-square rounded-full bg-muted-dark sp:mx-auto md:w-14 md:mr-4">
                    <svg className="w-6 aspect-square fill-white md:w-8">
                      <use xlinkHref="/symbol-defs.svg#icon-shirt"></use>
                    </svg>
                  </span>
                  <p className="text-muted-dark text-lg font-bold leading-[1.8] md:text-xl lg:text-[28px]">
                    職種
                    <small className="text-xl font-bold hidden lg:inline">
                      を選択
                    </small>
                  </p>
                </div>
              </Tab>
              <Tab className="cursor-pointer [&_span]:aria-selected:bg-tertiary [&_p]:aria-selected:text-tertiary [&>div]:aria-selected:border-tertiary">
                <div className="pt-2 pb-1 px-1 border-b-4 border-muted-dark text-center md:flex md:items-center md:justify-center md:pt-5 md:pb-4">
                  <span className="flex items-center justify-center w-10 aspect-square rounded-full bg-muted-dark sp:mx-auto md:w-14 md:mr-4">
                    <svg className="w-6 aspect-square fill-white md:w-8">
                      <use xlinkHref="/symbol-defs.svg#icon-pin"></use>
                    </svg>
                  </span>
                  <p className="text-muted-dark text-lg font-bold leading-[1.8] md:text-xl lg:text-[28px]">
                    エリア
                    <small className="text-xl font-bold hidden lg:inline">
                      を選択
                    </small>
                  </p>
                </div>
              </Tab>
            </TabList>

            <TabPanel>
              <div>
                <LabelList>
                  <dt>{ serviceTypeCategories['japanese-cuisine']['name'] }</dt>
                  <dd>
                    <LabelSelectable
                      text="全て選択"
                      labelColor="secondary"
                    ></LabelSelectable>
                    {serviceTypesForJapaneseCuisine.map((type) => (
                      <LabelSelectable
                        key={type.id}
                        text={type.name}
                        labelColor="secondary"
                      ></LabelSelectable>
                    ))}
                  </dd>
                </LabelList>
                <LabelList>
                  <dt>{ serviceTypeCategories['western-cuisine']['name'] }</dt>
                  <dd>
                    <LabelSelectable
                      text="全て選択"
                      labelColor="secondary"
                    ></LabelSelectable>
                    {serviceTypesForWesternCuisine.map((type) => (
                      <LabelSelectable
                        key={type.id}
                        text={type.name}
                        labelColor="secondary"
                      ></LabelSelectable>
                    ))}
                  </dd>
                </LabelList>
                <LabelList>
                  <dt>{ serviceTypeCategories['chinese-cuisine']['name'] }</dt>
                  <dd>
                    <LabelSelectable
                      text="全て選択"
                      labelColor="secondary"
                    ></LabelSelectable>
                    {serviceTypesForChineseCuisine.map((type) => (
                      <LabelSelectable
                        key={type.id}
                        text={type.name}
                        labelColor="secondary"
                      ></LabelSelectable>
                    ))}
                  </dd>
                </LabelList>
                <LabelList>
                  <dt>{ serviceTypeCategories['grilled-fried-hotpot']['name'] }</dt>
                  <dd>
                    <LabelSelectable
                      text="全て選択"
                      labelColor="secondary"
                    ></LabelSelectable>
                    {serviceTypesForGrilledFriedHotpot.map((type) => (
                      <LabelSelectable
                        key={type.id}
                        text={type.name}
                        labelColor="secondary"
                      ></LabelSelectable>
                    ))}
                  </dd>
                </LabelList>
                <LabelList>
                  <dt>{ serviceTypeCategories['alcoholic-beverages']['name'] }</dt>
                  <dd>
                    <LabelSelectable
                      text="全て選択"
                      labelColor="secondary"
                    ></LabelSelectable>
                    {serviceTypesForAlcoholicBeverages.map((type) => (
                      <LabelSelectable
                        key={type.id}
                        text={type.name}
                        labelColor="secondary"
                      ></LabelSelectable>
                    ))}
                  </dd>
                </LabelList>
                <LabelList>
                  <dt>{ serviceTypeCategories['snacks']['name'] }</dt>
                  <dd>
                    <LabelSelectable
                      text="全て選択"
                      labelColor="secondary"
                    ></LabelSelectable>
                    {serviceTypesForSnacks.map((type) => (
                      <LabelSelectable
                        key={type.id}
                        text={type.name}
                        labelColor="secondary"
                      ></LabelSelectable>
                    ))}
                  </dd>
                </LabelList>
                <LabelList>
                  <dt>{ serviceTypeCategories['ethnic-cuisine']['name'] }</dt>
                  <dd>
                    <LabelSelectable
                      text="全て選択"
                      labelColor="secondary"
                    ></LabelSelectable>
                    {serviceTypesForEthnicCuisine.map((type) => (
                      <LabelSelectable
                        key={type.id}
                        text={type.name}
                        labelColor="secondary"
                      ></LabelSelectable>
                    ))}
                  </dd>
                </LabelList>
                <LabelList>
                  <dt>{ serviceTypeCategories['noodles-bowls-fast-food']['name'] }</dt>
                  <dd>
                    <LabelSelectable
                      text="全て選択"
                      labelColor="secondary"
                    ></LabelSelectable>
                    {serviceTypesForNoodlesBowlsFastFood.map((type) => (
                      <LabelSelectable
                        key={type.id}
                        text={type.name}
                        labelColor="secondary"
                      ></LabelSelectable>
                    ))}
                  </dd>
                </LabelList>
                <LabelList>
                  <dt>{ serviceTypeCategories['facilities']['name'] }</dt>
                  <dd>
                    <LabelSelectable
                      text="全て選択"
                      labelColor="secondary"
                    ></LabelSelectable>
                    {serviceTypesForFacilities.map((type) => (
                      <LabelSelectable
                        key={type.id}
                        text={type.name}
                        labelColor="secondary"
                      ></LabelSelectable>
                    ))}
                  </dd>
                </LabelList>
                <LabelList>
                  <dt>{ serviceTypeCategories['food-manufacturing-sales']['name'] }</dt>
                  <dd>
                    <LabelSelectable
                      text="全て選択"
                      labelColor="secondary"
                    ></LabelSelectable>
                    {serviceTypesForFoodManufacturingSales.map((type) => (
                      <LabelSelectable
                        key={type.id}
                        text={type.name}
                        labelColor="secondary"
                      ></LabelSelectable>
                    ))}
                  </dd>
                </LabelList>
                <LabelList>
                  <dt>{ serviceTypeCategories['amusement']['name'] }</dt>
                  <dd>
                    <LabelSelectable
                      text="全て選択"
                      labelColor="secondary"
                    ></LabelSelectable>
                    {serviceTypesForAmusement.map((type) => (
                      <LabelSelectable
                        key={type.id}
                        text={type.name}
                        labelColor="secondary"
                      ></LabelSelectable>
                    ))}
                  </dd>
                </LabelList>
                <LabelList>
                  <dt>{ serviceTypeCategories['service_type_category-other']['name'] }</dt>
                  <dd>
                    <LabelSelectable
                      text="全て選択"
                      labelColor="secondary"
                    ></LabelSelectable>
                    {serviceTypesForServiceTypeCategoryOther.map((type) => (
                      <LabelSelectable
                        key={type.id}
                        text={type.name}
                        labelColor="secondary"
                      ></LabelSelectable>
                    ))}
                  </dd>
                </LabelList>
              </div>
            </TabPanel>
            <TabPanel>
              <div>
                <LabelList>
                  <dt>店舗運営／接客</dt>
                  <dd>
                    <LabelSelectable
                      text="全て選択"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="ホール"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="店長"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="販売スタッフ"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="個人オーナー"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="委託オーナー"
                      labelColor="primary"
                    ></LabelSelectable>
                  </dd>
                </LabelList>
                <LabelList>
                  <dt>店舗運営／調理</dt>
                  <dd>
                    <LabelSelectable
                      text="全て選択"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="キッチン"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="料理長"
                      labelColor="primary"
                    ></LabelSelectable>
                  </dd>
                </LabelList>
                <LabelList>
                  <dt>店舗運営／専門職</dt>
                  <dd>
                    <LabelSelectable
                      text="全て選択"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="ソムリエ"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="バーテンダー"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="バリスタ"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="パティシエ"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="ブーランジェ"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="和菓子職人"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="ピッツァイオーロ"
                      labelColor="primary"
                    ></LabelSelectable>
                  </dd>
                </LabelList>
                <LabelList>
                  <dt>店舗運営／その他</dt>
                  <dd>
                    <LabelSelectable
                      text="全て選択"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="レセプション/フロント"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="ウエディングプランナー"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="栄養士"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="管理栄養士"
                      labelColor="primary"
                    ></LabelSelectable>
                  </dd>
                </LabelList>
                <LabelList>
                  <dt>工場／セントラルキッチン</dt>
                  <dd>
                    <LabelSelectable
                      text="全て選択"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="製造（工場/セントラル）"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="精肉加工"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="鮮魚加工"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="ブッチャー"
                      labelColor="primary"
                    ></LabelSelectable>
                  </dd>
                </LabelList>
                <LabelList>
                  <dt>本部／運営・マネジメント</dt>
                  <dd>
                    <LabelSelectable
                      text="全て選択"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="AM（直営）"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="SV（FC）"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="支配人（ホテル等）"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="工場長"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="教育/トレーナー"
                      labelColor="primary"
                    ></LabelSelectable>
                  </dd>
                </LabelList>
                <LabelList>
                  <dt>本部／開発</dt>
                  <dd>
                    <LabelSelectable
                      text="全て選択"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="加盟店開発（FC）"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="業態開発"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="商品企画/開発"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="物件開発"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="営業"
                      labelColor="primary"
                    ></LabelSelectable>
                  </dd>
                </LabelList>
                <LabelList>
                  <dt>本部／食品・商品管理</dt>
                  <dd>
                    <LabelSelectable
                      text="全て選択"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="品質保証/食品表示"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="生産管理"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="購買/物流"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="衛生管理"
                      labelColor="primary"
                    ></LabelSelectable>
                  </dd>
                </LabelList>
                <LabelList>
                  <dt>本部／技術職／専門職</dt>
                  <dd>
                    <LabelSelectable
                      text="全て選択"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="施工管理"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="意匠設計・内装設計"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="販促・マーケティング"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="社内SE"
                      labelColor="primary"
                    ></LabelSelectable>
                  </dd>
                </LabelList>
                <LabelList>
                  <dt>本部／管理（バックオフィス）</dt>
                  <dd>
                    <LabelSelectable
                      text="全て選択"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="内部監査"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="経理/財務"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="広報"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="採用"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="労務"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="総務/事務"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="経営企画"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="バックオフィス全般"
                      labelColor="primary"
                    ></LabelSelectable>
                  </dd>
                </LabelList>
                <LabelList>
                  <dt>経営幹部／営業幹部</dt>
                  <dd>
                    <LabelSelectable
                      text="全て選択"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="CFO"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="CEO"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="営業部長"
                      labelColor="primary"
                    ></LabelSelectable>
                    <LabelSelectable
                      text="管理部長"
                      labelColor="primary"
                    ></LabelSelectable>
                  </dd>
                </LabelList>
              </div>
            </TabPanel>
            <TabPanel>
              <div>
                <LabelList>
                  <dt>{ searchAreaCategories['tokyo']['name'] }</dt>
                  <dd>
                    <LabelSelectable
                      text="東京都全域"
                      labelColor="tertiary"
                    ></LabelSelectable>
                    {searchAreasForTokyo.map((area) => (
                      <LabelSelectable
                        key={area.id}
                        text={area.name}
                        labelColor="tertiary"
                      ></LabelSelectable>
                    ))}
                  </dd>
                </LabelList>
                <LabelList>
                  <dt>{ searchAreaCategories['kanto']['name'] }</dt>
                  <dd>
                    {searchAreasForKanto.map((area) => (
                      <LabelSelectable
                        key={area.id}
                        text={area.name}
                        labelColor="tertiary"
                      ></LabelSelectable>
                    ))}
                  </dd>
                </LabelList>
                <LabelList>
                  <dt>{ searchAreaCategories['kansai']['name'] }</dt>
                  <dd>
                    {searchAreasForKansai.map((area) => (
                      <LabelSelectable
                        key={area.id}
                        text={area.name}
                        labelColor="tertiary"
                      ></LabelSelectable>
                    ))}
                  </dd>
                </LabelList>
                <LabelList>
                  <dt>{ searchAreaCategories['search-area-category-other']['name'] }</dt>
                  <dd>
                    {searchAreasForSearchAreaCategoryOther.map((area) => (
                      <LabelSelectable
                        key={area.id}
                        text={area.name}
                        labelColor="terrestrial"
                      ></LabelSelectable>
                    ))}
                  </dd>
                </LabelList>
              </div>
            </TabPanel>
          </Tabs>
        </div>
      </div>
      {/* 固定ボタン start */}
      <div className="fixed bottom-0 left-0 w-full bg-white">
        <div className="flex justify-center gap-3 w-full p-4 md:gap-6 sp:[&_button]:w-full sp:[&_button]:text-sm md:[&_button]:min-w-[327px]">
          <MediumButton text="選択をクリア" color="gray"></MediumButton>
          <MediumButton text="この条件を設定する"></MediumButton>
        </div>
      </div>
      {/* 固定ボタン end */}
    </div>
  );
};

export default SearchModal;
