import SidebarSubHeading from "./SidebarSubHeading";
import SidebarLabel from "./SidebarLabel";
import MediumButton from "../MediumButton";
import SidebarListWrap from "./SidebarListWrap";
import { type Dispatch } from "react";
import React from "react";
import { useNavigate } from "react-router-dom";

import type {
  SearchAreaCategory,
  SearchAreaCategories,
  SearchArea,
  ServiceTypeCategory,
  ServiceTypeCategories,
  ServiceType,
  OccupationTypeCategory,
  OccupationTypeCategories,
  OccupationType,
  Masters,
  Condition,
} from "~/types";

type Props = {
  masters: Masters;
  handleAddCondition: (type: keyof Condition, value: string | string[]) => void;
  handleSubCondition: (type: keyof Condition, value: string | string[]) => void;
  selectedConditions: Condition;
  setSelectedConditions: Dispatch<React.SetStateAction<Condition>>;
  initialState: Condition;
};

{
  /* pc時のみ表示 */
}
const Sidebar: React.FC<Props> = (props) => {
  const masters = props.masters;
  const selectedConditions = props.selectedConditions;
  const handleAddCondition = props.handleAddCondition;
  const handleSubCondition = props.handleSubCondition;
  const [isSearching, setIsSearching] = React.useState(false);
  const initialState = props.initialState;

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
  const serviceTypesForServiceTypeCategoryOther = serviceTypes.filter((type: ServiceType) => type.service_type_category_id === serviceTypeCategories['service-type-category-other']['id']);

  const occupationTypeCategories = masters.occupationTypeCategories.reduce((acc: OccupationTypeCategories, category: OccupationTypeCategory) => {
    acc[category.key] = category;
    return acc;
  }, {});
  const occupationTypes = masters.occupationTypes;
  const occupationTypesForStoreOperationsCustomerService = occupationTypes.filter((type: OccupationType) => type.occupation_type_category_id === occupationTypeCategories['store-operations-customer-service']['id']);
  const occupationTypesForStoreOperationsCooking = occupationTypes.filter((type: OccupationType) => type.occupation_type_category_id === occupationTypeCategories['store-operations-cooking']['id']);
  const occupationTypesForStoreOperationsSpecialist = occupationTypes.filter((type: OccupationType) => type.occupation_type_category_id === occupationTypeCategories['store-operations-specialist']['id']);
  const occupationTypesForStoreOperationsOther = occupationTypes.filter((type: OccupationType) => type.occupation_type_category_id === occupationTypeCategories['store-operations-other']['id']);
  const occupationTypesForFactoryCentralKitchen = occupationTypes.filter((type: OccupationType) => type.occupation_type_category_id === occupationTypeCategories['factory-central-kitchen']['id']);
  const occupationTypesForHeadquartersOperationsManagement = occupationTypes.filter((type: OccupationType) => type.occupation_type_category_id === occupationTypeCategories['headquarters-operations-management']['id']);
  const occupationTypesForHeadquartersDevelopment = occupationTypes.filter((type: OccupationType) => type.occupation_type_category_id === occupationTypeCategories['headquarters-development']['id']);
  const occupationTypesForHeadquartersFoodProductManagement = occupationTypes.filter((type: OccupationType) => type.occupation_type_category_id === occupationTypeCategories['headquarters-food-product-management']['id']);
  const occupationTypesForHeadquartersTechnicalSpecialist = occupationTypes.filter((type: OccupationType) => type.occupation_type_category_id === occupationTypeCategories['headquarters-technical-specialist']['id']);
  const occupationTypesForHeadquartersAdministrationBackOffice = occupationTypes.filter((type: OccupationType) => type.occupation_type_category_id === occupationTypeCategories['headquarters-administration-back-office']['id']);
  const occupationTypesForExecutiveManagementSalesManagement = occupationTypes.filter((type: OccupationType) => type.occupation_type_category_id === occupationTypeCategories['executive-management-sales-management']['id']);

  // クエリパラメーターを生成
  const generateQueryParams = (conditions: Condition) => {
    const params = new URLSearchParams();
    Object.keys(conditions).forEach((key) => {
      const value = conditions[key as keyof Condition];
      if (value.length > 0) {
        params.append(key, value.join(","));
      }
    });
    return params.toString();
  };

  const navigate = useNavigate(); // useNavigate フックを使用

  // 検索ボタンをクリックしたときの処理
  const handleSearchClick = () => {
    setIsSearching(true);
    const queryParams =
      JSON.stringify(selectedConditions) === JSON.stringify(initialState)
        ? ""
        : `?${generateQueryParams(selectedConditions)}`;

    navigate(`/list${queryParams}`);
    setIsSearching(false);
  };

  return (
    <div className="hidden md:grid md:grid-cols-1 md:gap-y-10">
      <SidebarListWrap titleColor="secondary" titleText="業態" titleIcon="bowl">
        <div className="[&>div]:my-2">
          <SidebarSubHeading text={ serviceTypeCategories['japanese-cuisine']['name'] }></SidebarSubHeading>
          <SidebarLabel
            text="全て選択"
            type="service_type_ids"
            value={serviceTypesForJapaneseCuisine.map(
              (type) => type.id
            )}
            selectedConditions={selectedConditions}
            handleAddCondition={handleAddCondition}
            handleSubCondition={handleSubCondition}
          ></SidebarLabel>
          {serviceTypesForJapaneseCuisine.map((type: ServiceType) => (
            <SidebarLabel
              key={type.id} 
              text={type.name}
              type="service_type_ids"
              value={type.id}
              selectedConditions={selectedConditions}
              handleAddCondition={handleAddCondition}
              handleSubCondition={handleSubCondition}
            ></SidebarLabel>
          ))}

          <SidebarSubHeading text={ serviceTypeCategories['western-cuisine']['name'] }></SidebarSubHeading>
          <SidebarLabel
            text="全て選択"
            type="service_type_ids"
            value={serviceTypesForWesternCuisine.map(
              (type) => type.id
            )}
            selectedConditions={selectedConditions}
            handleAddCondition={handleAddCondition}
            handleSubCondition={handleSubCondition}
          ></SidebarLabel>
          {serviceTypesForWesternCuisine.map((type: ServiceType) => (
            <SidebarLabel
              key={type.id} 
              text={type.name}
              type="service_type_ids"
              value={type.id}
              selectedConditions={selectedConditions}
              handleAddCondition={handleAddCondition}
              handleSubCondition={handleSubCondition}
            ></SidebarLabel>
          ))}

          <SidebarSubHeading text={ serviceTypeCategories['chinese-cuisine']['name'] }></SidebarSubHeading>
          <SidebarLabel
            text="全て選択"
            type="service_type_ids"
            value={serviceTypesForChineseCuisine.map(
              (type) => type.id
            )}
            selectedConditions={selectedConditions}
            handleAddCondition={handleAddCondition}
            handleSubCondition={handleSubCondition}
          ></SidebarLabel>
          {serviceTypesForChineseCuisine.map((type: ServiceType) => (
            <SidebarLabel
              key={type.id} 
              text={type.name}
              type="service_type_ids"
              value={type.id}
              selectedConditions={selectedConditions}
              handleAddCondition={handleAddCondition}
              handleSubCondition={handleSubCondition}
            ></SidebarLabel>
          ))}

          <SidebarSubHeading text={ serviceTypeCategories['grilled-fried-hotpot']['name'] }></SidebarSubHeading>
          <SidebarLabel
            text="全て選択"
            type="service_type_ids"
            value={serviceTypesForGrilledFriedHotpot.map(
              (type) => type.id
            )}
            selectedConditions={selectedConditions}
            handleAddCondition={handleAddCondition}
            handleSubCondition={handleSubCondition}
          ></SidebarLabel>
          {serviceTypesForGrilledFriedHotpot.map((type: ServiceType) => (
            <SidebarLabel
              key={type.id} 
              text={type.name}
              type="service_type_ids"
              value={type.id}
              selectedConditions={selectedConditions}
              handleAddCondition={handleAddCondition}
              handleSubCondition={handleSubCondition}
            ></SidebarLabel>
          ))}

          <SidebarSubHeading text={ serviceTypeCategories['alcoholic-beverages']['name'] }></SidebarSubHeading>
          <SidebarLabel
            text="全て選択"
            type="service_type_ids"
            value={serviceTypesForAlcoholicBeverages.map(
              (type) => type.id
            )}
            selectedConditions={selectedConditions}
            handleAddCondition={handleAddCondition}
            handleSubCondition={handleSubCondition}
          ></SidebarLabel>
          {serviceTypesForAlcoholicBeverages.map((type: ServiceType) => (
            <SidebarLabel
              key={type.id} 
              text={type.name}
              type="service_type_ids"
              value={type.id}
              selectedConditions={selectedConditions}
              handleAddCondition={handleAddCondition}
              handleSubCondition={handleSubCondition}
            ></SidebarLabel>
          ))}

          <SidebarSubHeading text={ serviceTypeCategories['snacks']['name'] }></SidebarSubHeading>
          <SidebarLabel
            text="全て選択"
            type="service_type_ids"
            value={serviceTypesForSnacks.map(
              (type) => type.id
            )}
            selectedConditions={selectedConditions}
            handleAddCondition={handleAddCondition}
            handleSubCondition={handleSubCondition}
          ></SidebarLabel>
          {serviceTypesForSnacks.map((type: ServiceType) => (
            <SidebarLabel
              key={type.id} 
              text={type.name}
              type="service_type_ids"
              value={type.id}
              selectedConditions={selectedConditions}
              handleAddCondition={handleAddCondition}
              handleSubCondition={handleSubCondition}
            ></SidebarLabel>
          ))}

          <SidebarSubHeading text={ serviceTypeCategories['ethnic-cuisine']['name'] }></SidebarSubHeading>
          <SidebarLabel
            text="全て選択"
            type="service_type_ids"
            value={serviceTypesForEthnicCuisine.map(
              (type) => type.id
            )}
            selectedConditions={selectedConditions}
            handleAddCondition={handleAddCondition}
            handleSubCondition={handleSubCondition}
          ></SidebarLabel>
          {serviceTypesForEthnicCuisine.map((type: ServiceType) => (
            <SidebarLabel
              key={type.id} 
              text={type.name}
              type="service_type_ids"
              value={type.id}
              selectedConditions={selectedConditions}
              handleAddCondition={handleAddCondition}
              handleSubCondition={handleSubCondition}
            ></SidebarLabel>
          ))}

          <SidebarSubHeading text={ serviceTypeCategories['noodles-bowls-fast-food']['name'] }></SidebarSubHeading>
          <SidebarLabel
            text="全て選択"
            type="service_type_ids"
            value={serviceTypesForNoodlesBowlsFastFood.map(
              (type) => type.id
            )}
            selectedConditions={selectedConditions}
            handleAddCondition={handleAddCondition}
            handleSubCondition={handleSubCondition}
          ></SidebarLabel>
          {serviceTypesForNoodlesBowlsFastFood.map((type: ServiceType) => (
            <SidebarLabel
              key={type.id} 
              text={type.name}
              type="service_type_ids"
              value={type.id}
              selectedConditions={selectedConditions}
              handleAddCondition={handleAddCondition}
              handleSubCondition={handleSubCondition}
            ></SidebarLabel>
          ))}

          <SidebarSubHeading text={ serviceTypeCategories['facilities']['name'] }></SidebarSubHeading>
          <SidebarLabel
            text="全て選択"
            type="service_type_ids"
            value={serviceTypesForFacilities.map(
              (type) => type.id
            )}
            selectedConditions={selectedConditions}
            handleAddCondition={handleAddCondition}
            handleSubCondition={handleSubCondition}
          ></SidebarLabel>
          {serviceTypesForFacilities.map((type: ServiceType) => (
            <SidebarLabel
              key={type.id} 
              text={type.name}
              type="service_type_ids"
              value={type.id}
              selectedConditions={selectedConditions}
              handleAddCondition={handleAddCondition}
              handleSubCondition={handleSubCondition}
            ></SidebarLabel>
          ))}

          <SidebarSubHeading text={ serviceTypeCategories['food-manufacturing-sales']['name'] }></SidebarSubHeading>
          <SidebarLabel
            text="全て選択"
            type="service_type_ids"
            value={serviceTypesForFoodManufacturingSales.map(
              (type) => type.id
            )}
            selectedConditions={selectedConditions}
            handleAddCondition={handleAddCondition}
            handleSubCondition={handleSubCondition}
          ></SidebarLabel>
          {serviceTypesForFoodManufacturingSales.map((type: ServiceType) => (
            <SidebarLabel
              key={type.id} 
              text={type.name}
              type="service_type_ids"
              value={type.id}
              selectedConditions={selectedConditions}
              handleAddCondition={handleAddCondition}
              handleSubCondition={handleSubCondition}
            ></SidebarLabel>
          ))}

          <SidebarSubHeading text={ serviceTypeCategories['amusement']['name'] }></SidebarSubHeading>
          <SidebarLabel
            text="全て選択"
            type="service_type_ids"
            value={serviceTypesForAmusement.map(
              (type) => type.id
            )}
            selectedConditions={selectedConditions}
            handleAddCondition={handleAddCondition}
            handleSubCondition={handleSubCondition}
          ></SidebarLabel>
          {serviceTypesForAmusement.map((type: ServiceType) => (
            <SidebarLabel
              key={type.id} 
              text={type.name}
              type="service_type_ids"
              value={type.id}
              selectedConditions={selectedConditions}
              handleAddCondition={handleAddCondition}
              handleSubCondition={handleSubCondition}
            ></SidebarLabel>
          ))}

          <SidebarSubHeading text={ serviceTypeCategories['service-type-category-other']['name'] }></SidebarSubHeading>
          <SidebarLabel
            text="全て選択"
            type="service_type_ids"
            value={serviceTypesForServiceTypeCategoryOther.map(
              (type) => type.id
            )}
            selectedConditions={selectedConditions}
            handleAddCondition={handleAddCondition}
            handleSubCondition={handleSubCondition}
          ></SidebarLabel>
          {serviceTypesForServiceTypeCategoryOther.map((type: ServiceType) => (
            <SidebarLabel
              key={type.id} 
              text={type.name}
              type="service_type_ids"
              value={type.id}
              selectedConditions={selectedConditions}
              handleAddCondition={handleAddCondition}
              handleSubCondition={handleSubCondition}
            ></SidebarLabel>
          ))}
        </div>
        <div className="mt-6 pb-4 [&_button]:w-full">
          <MediumButton
            text="再検索"
            icon="search"
            handler={handleSearchClick}
            disabled={isSearching}
          ></MediumButton>
        </div>
      </SidebarListWrap>

      <SidebarListWrap titleColor="primary" titleText="職種" titleIcon="shirt">
        <div className="[&>div]:my-1">
          <SidebarSubHeading text={ occupationTypeCategories['store-operations-customer-service']['name'] }></SidebarSubHeading>
          <SidebarLabel
            text="全て選択"
            type="occupation_type_ids"
            value={occupationTypesForStoreOperationsCustomerService.map(
              (type) => type.id
            )}
            selectedConditions={selectedConditions}
            handleAddCondition={handleAddCondition}
            handleSubCondition={handleSubCondition}
          ></SidebarLabel>
          {occupationTypesForStoreOperationsCustomerService.map((type: OccupationType) => (
            <SidebarLabel
              key={type.id} 
              text={type.name}
              type="occupation_type_ids"
              value={type.id}
              selectedConditions={selectedConditions}
              handleAddCondition={handleAddCondition}
              handleSubCondition={handleSubCondition}
            ></SidebarLabel>
          ))}

          <SidebarSubHeading text={ occupationTypeCategories['store-operations-cooking']['name'] }></SidebarSubHeading>
          <SidebarLabel
            text="全て選択"
            type="occupation_type_ids"
            value={occupationTypesForStoreOperationsCooking.map(
              (type) => type.id
            )}
            selectedConditions={selectedConditions}
            handleAddCondition={handleAddCondition}
            handleSubCondition={handleSubCondition}
          ></SidebarLabel>
          {occupationTypesForStoreOperationsCooking.map((type: OccupationType) => (
            <SidebarLabel
              key={type.id} 
              text={type.name}
              type="occupation_type_ids"
              value={type.id}
              selectedConditions={selectedConditions}
              handleAddCondition={handleAddCondition}
              handleSubCondition={handleSubCondition}
            ></SidebarLabel>
          ))}

          <SidebarSubHeading text={ occupationTypeCategories['store-operations-specialist']['name'] }></SidebarSubHeading>
          <SidebarLabel
            text="全て選択"
            type="occupation_type_ids"
            value={occupationTypesForStoreOperationsSpecialist.map(
              (type) => type.id
            )}
            selectedConditions={selectedConditions}
            handleAddCondition={handleAddCondition}
            handleSubCondition={handleSubCondition}
          ></SidebarLabel>
          {occupationTypesForStoreOperationsSpecialist.map((type: OccupationType) => (
            <SidebarLabel
              key={type.id} 
              text={type.name}
              type="occupation_type_ids"
              value={type.id}
              selectedConditions={selectedConditions}
              handleAddCondition={handleAddCondition}
              handleSubCondition={handleSubCondition}
            ></SidebarLabel>
          ))}

          <SidebarSubHeading text={ occupationTypeCategories['store-operations-other']['name'] }></SidebarSubHeading>
          <SidebarLabel
            text="全て選択"
            type="occupation_type_ids"
            value={occupationTypesForStoreOperationsOther.map(
              (type) => type.id
            )}
            selectedConditions={selectedConditions}
            handleAddCondition={handleAddCondition}
            handleSubCondition={handleSubCondition}
          ></SidebarLabel>
          {occupationTypesForStoreOperationsOther.map((type: OccupationType) => (
            <SidebarLabel
              key={type.id} 
              text={type.name}
              type="occupation_type_ids"
              value={type.id}
              selectedConditions={selectedConditions}
              handleAddCondition={handleAddCondition}
              handleSubCondition={handleSubCondition}
            ></SidebarLabel>
          ))}

          <SidebarSubHeading text={ occupationTypeCategories['factory-central-kitchen']['name'] }></SidebarSubHeading>
          <SidebarLabel
            text="全て選択"
            type="occupation_type_ids"
            value={occupationTypesForFactoryCentralKitchen.map(
              (type) => type.id
            )}
            selectedConditions={selectedConditions}
            handleAddCondition={handleAddCondition}
            handleSubCondition={handleSubCondition}
          ></SidebarLabel>
          {occupationTypesForFactoryCentralKitchen.map((type: OccupationType) => (
            <SidebarLabel
              key={type.id} 
              text={type.name}
              type="occupation_type_ids"
              value={type.id}
              selectedConditions={selectedConditions}
              handleAddCondition={handleAddCondition}
              handleSubCondition={handleSubCondition}
            ></SidebarLabel>
          ))}

          <SidebarSubHeading text={ occupationTypeCategories['headquarters-operations-management']['name'] }></SidebarSubHeading>
          <SidebarLabel
            text="全て選択"
            type="occupation_type_ids"
            value={occupationTypesForHeadquartersOperationsManagement.map(
              (type) => type.id
            )}
            selectedConditions={selectedConditions}
            handleAddCondition={handleAddCondition}
            handleSubCondition={handleSubCondition}
          ></SidebarLabel>
          {occupationTypesForHeadquartersOperationsManagement.map((type: OccupationType) => (
            <SidebarLabel
              key={type.id} 
              text={type.name}
              type="occupation_type_ids"
              value={type.id}
              selectedConditions={selectedConditions}
              handleAddCondition={handleAddCondition}
              handleSubCondition={handleSubCondition}
            ></SidebarLabel>
          ))}

          <SidebarSubHeading text={ occupationTypeCategories['headquarters-development']['name'] }></SidebarSubHeading>
          <SidebarLabel
            text="全て選択"
            type="occupation_type_ids"
            value={occupationTypesForHeadquartersDevelopment.map(
              (type) => type.id
            )}
            selectedConditions={selectedConditions}
            handleAddCondition={handleAddCondition}
            handleSubCondition={handleSubCondition}
          ></SidebarLabel>
          {occupationTypesForHeadquartersDevelopment.map((type: OccupationType) => (
            <SidebarLabel
              key={type.id} 
              text={type.name}
              type="occupation_type_ids"
              value={type.id}
              selectedConditions={selectedConditions}
              handleAddCondition={handleAddCondition}
              handleSubCondition={handleSubCondition}
            ></SidebarLabel>
          ))}

          <SidebarSubHeading text={ occupationTypeCategories['headquarters-food-product-management']['name'] }></SidebarSubHeading>
          <SidebarLabel
            text="全て選択"
            type="occupation_type_ids"
            value={occupationTypesForHeadquartersFoodProductManagement.map(
              (type) => type.id
            )}
            selectedConditions={selectedConditions}
            handleAddCondition={handleAddCondition}
            handleSubCondition={handleSubCondition}
          ></SidebarLabel>
          {occupationTypesForHeadquartersFoodProductManagement.map((type: OccupationType) => (
            <SidebarLabel
              key={type.id} 
              text={type.name}
              type="occupation_type_ids"
              value={type.id}
              selectedConditions={selectedConditions}
              handleAddCondition={handleAddCondition}
              handleSubCondition={handleSubCondition}
            ></SidebarLabel>
          ))}

          <SidebarSubHeading text={ occupationTypeCategories['headquarters-technical-specialist']['name'] }></SidebarSubHeading>
          <SidebarLabel
            text="全て選択"
            type="occupation_type_ids"
            value={occupationTypesForHeadquartersTechnicalSpecialist.map(
              (type) => type.id
            )}
            selectedConditions={selectedConditions}
            handleAddCondition={handleAddCondition}
            handleSubCondition={handleSubCondition}
          ></SidebarLabel>
          {occupationTypesForHeadquartersTechnicalSpecialist.map((type: OccupationType) => (
            <SidebarLabel
              key={type.id} 
              text={type.name}
              type="occupation_type_ids"
              value={type.id}
              selectedConditions={selectedConditions}
              handleAddCondition={handleAddCondition}
              handleSubCondition={handleSubCondition}
            ></SidebarLabel>
          ))}

          <SidebarSubHeading text={ occupationTypeCategories['headquarters-administration-back-office']['name'] }></SidebarSubHeading>
          <SidebarLabel
            text="全て選択"
            type="occupation_type_ids"
            value={occupationTypesForHeadquartersAdministrationBackOffice.map(
              (type) => type.id
            )}
            selectedConditions={selectedConditions}
            handleAddCondition={handleAddCondition}
            handleSubCondition={handleSubCondition}
          ></SidebarLabel>
          {occupationTypesForHeadquartersAdministrationBackOffice.map((type: OccupationType) => (
            <SidebarLabel
              key={type.id} 
              text={type.name}
              type="occupation_type_ids"
              value={type.id}
              selectedConditions={selectedConditions}
              handleAddCondition={handleAddCondition}
              handleSubCondition={handleSubCondition}
            ></SidebarLabel>
          ))}

          <SidebarSubHeading text={ occupationTypeCategories['executive-management-sales-management']['name'] }></SidebarSubHeading>
          <SidebarLabel
            text="全て選択"
            type="occupation_type_ids"
            value={occupationTypesForExecutiveManagementSalesManagement.map(
              (type) => type.id
            )}
            selectedConditions={selectedConditions}
            handleAddCondition={handleAddCondition}
            handleSubCondition={handleSubCondition}
          ></SidebarLabel>
          {occupationTypesForExecutiveManagementSalesManagement.map((type: OccupationType) => (
            <SidebarLabel
              key={type.id} 
              text={type.name}
              type="occupation_type_ids"
              value={type.id}
              selectedConditions={selectedConditions}
              handleAddCondition={handleAddCondition}
              handleSubCondition={handleSubCondition}
            ></SidebarLabel>
          ))}
        </div>
        <div className="mt-6 pb-4 [&_button]:w-full">
          <MediumButton
            text="再検索"
            icon="search"
            handler={handleSearchClick}
            disabled={isSearching}
          ></MediumButton>
        </div>
      </SidebarListWrap>

      <SidebarListWrap titleColor="tertiary" titleText="エリア" titleIcon="pin">
        <div className="[&>div]:my-1">
          <SidebarSubHeading text={ searchAreaCategories['tokyo']['name'] }></SidebarSubHeading>
          <SidebarLabel
            text="東京都全域"
            type="search_area_ids"
            value={searchAreasForTokyo.map(
              (area) => area.id
            )}
            handleAddCondition={handleAddCondition}
            handleSubCondition={handleSubCondition}
            selectedConditions={selectedConditions}
          ></SidebarLabel>
          {searchAreasForTokyo.map((area: SearchArea) => (
            <SidebarLabel
              key={area.id}
              text={area.name}
              handleAddCondition={handleAddCondition}
              handleSubCondition={handleSubCondition}
              type="search_area_ids"
              value={area.id}
              selectedConditions={selectedConditions}
            ></SidebarLabel>
          ))}

          <SidebarSubHeading text={ searchAreaCategories['kanto']['name'] }></SidebarSubHeading>
          {searchAreasForKanto.map((area: SearchArea) => (
            <SidebarLabel
              key={area.id} 
              text={area.name}
              handleAddCondition={handleAddCondition}
              handleSubCondition={handleSubCondition}
              type="search_area_ids"
              value={area.id}
              selectedConditions={selectedConditions}
            ></SidebarLabel>
          ))}

          <SidebarSubHeading text={ searchAreaCategories['kansai']['name'] }></SidebarSubHeading>
          {searchAreasForKansai.map((area: SearchArea) => (
            <SidebarLabel
              key={area.id} 
              text={area.name}
              handleAddCondition={handleAddCondition}
              handleSubCondition={handleSubCondition}
              type="search_area_ids"
              value={area.id}
              selectedConditions={selectedConditions}
            ></SidebarLabel>
          ))}

          <SidebarSubHeading text={ searchAreaCategories['search-area-category-other']['name'] }></SidebarSubHeading>
          {searchAreasForSearchAreaCategoryOther.map((area: SearchArea) => (
            <SidebarLabel
              key={area.id} 
              text={area.name}
              handleAddCondition={handleAddCondition}
              handleSubCondition={handleSubCondition}
              type="search_area_ids"
              value={area.id}
              selectedConditions={selectedConditions}
            ></SidebarLabel>
          ))}
        </div>
        <div className="mt-6 pb-4 [&_button]:w-full">
          <MediumButton
            text="再検索"
            icon="search"
            handler={handleSearchClick}
            disabled={isSearching}
          ></MediumButton>
        </div>
      </SidebarListWrap>
    </div>
  );
};

export default Sidebar;
