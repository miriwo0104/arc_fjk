import SidebarSubHeading from "./SidebarSubHeading";
import SidebarLabel from "./SidebarLabel";
import MediumButton from "../MediumButton";
import SidebarListWrap from "./SidebarListWrap";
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
} from "~/types";

{
  /* pc時のみ表示 */
}
const Sidebar = ({ masters }: { masters: Masters }) => {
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

  return (
    <div className="hidden md:grid md:grid-cols-1 md:gap-y-10">
      <SidebarListWrap titleColor="secondary" titleText="業態" titleIcon="bowl">
        <div className="[&>div]:my-2">
          <SidebarSubHeading text={ serviceTypeCategories['japanese-cuisine']['name'] }></SidebarSubHeading>
          <SidebarLabel text="全て選択"></SidebarLabel>
          {serviceTypesForJapaneseCuisine.map((type: ServiceType) => (
            <SidebarLabel key={type.id} text={type.name}></SidebarLabel>
          ))}

          <SidebarSubHeading text={ serviceTypeCategories['western-cuisine']['name'] }></SidebarSubHeading>
          <SidebarLabel text="全て選択"></SidebarLabel>
          {serviceTypesForWesternCuisine.map((type: ServiceType) => (
            <SidebarLabel key={type.id} text={type.name}></SidebarLabel>
          ))}

          <SidebarSubHeading text={ serviceTypeCategories['chinese-cuisine']['name'] }></SidebarSubHeading>
          <SidebarLabel text="全て選択"></SidebarLabel>
          {serviceTypesForChineseCuisine.map((type: ServiceType) => (
            <SidebarLabel key={type.id} text={type.name}></SidebarLabel>
          ))}

          <SidebarSubHeading text={ serviceTypeCategories['grilled-fried-hotpot']['name'] }></SidebarSubHeading>
          <SidebarLabel text="全て選択"></SidebarLabel>
          {serviceTypesForGrilledFriedHotpot.map((type: ServiceType) => (
            <SidebarLabel key={type.id} text={type.name}></SidebarLabel>
          ))}

          <SidebarSubHeading text={ serviceTypeCategories['alcoholic-beverages']['name'] }></SidebarSubHeading>
          <SidebarLabel text="全て選択"></SidebarLabel>
          {serviceTypesForAlcoholicBeverages.map((type: ServiceType) => (
            <SidebarLabel key={type.id} text={type.name}></SidebarLabel>
          ))}

          <SidebarSubHeading text={ serviceTypeCategories['snacks']['name'] }></SidebarSubHeading>
          <SidebarLabel text="全て選択"></SidebarLabel>
          {serviceTypesForSnacks.map((type: ServiceType) => (
            <SidebarLabel key={type.id} text={type.name}></SidebarLabel>
          ))}

          <SidebarSubHeading text={ serviceTypeCategories['ethnic-cuisine']['name'] }></SidebarSubHeading>
          <SidebarLabel text="全て選択"></SidebarLabel>
          {serviceTypesForEthnicCuisine.map((type: ServiceType) => (
            <SidebarLabel key={type.id} text={type.name}></SidebarLabel>
          ))}

          <SidebarSubHeading text={ serviceTypeCategories['noodles-bowls-fast-food']['name'] }></SidebarSubHeading>
          <SidebarLabel text="全て選択"></SidebarLabel>
          {serviceTypesForNoodlesBowlsFastFood.map((type: ServiceType) => (
            <SidebarLabel key={type.id} text={type.name}></SidebarLabel>
          ))}

          <SidebarSubHeading text={ serviceTypeCategories['facilities']['name'] }></SidebarSubHeading>
          <SidebarLabel text="全て選択"></SidebarLabel>
          {serviceTypesForFacilities.map((type: ServiceType) => (
            <SidebarLabel key={type.id} text={type.name}></SidebarLabel>
          ))}

          <SidebarSubHeading text={ serviceTypeCategories['food-manufacturing-sales']['name'] }></SidebarSubHeading>
          <SidebarLabel text="全て選択"></SidebarLabel>
          {serviceTypesForFoodManufacturingSales.map((type: ServiceType) => (
            <SidebarLabel key={type.id} text={type.name}></SidebarLabel>
          ))}

          <SidebarSubHeading text={ serviceTypeCategories['amusement']['name'] }></SidebarSubHeading>
          <SidebarLabel text="全て選択"></SidebarLabel>
          {serviceTypesForAmusement.map((type: ServiceType) => (
            <SidebarLabel key={type.id} text={type.name}></SidebarLabel>
          ))}

          <SidebarSubHeading text={ serviceTypeCategories['service-type-category-other']['name'] }></SidebarSubHeading>
          <SidebarLabel text="全て選択"></SidebarLabel>
          {serviceTypesForServiceTypeCategoryOther.map((type: ServiceType) => (
            <SidebarLabel key={type.id} text={type.name}></SidebarLabel>
          ))}
        </div>
        <div className="mt-6 pb-4 [&_button]:w-full">
          <MediumButton text="再検索" icon="search"></MediumButton>
        </div>
      </SidebarListWrap>

      <SidebarListWrap titleColor="primary" titleText="職種" titleIcon="shirt">
        <div className="[&>div]:my-1">
          <SidebarSubHeading text={ occupationTypeCategories['store-operations-customer-service']['name'] }></SidebarSubHeading>
          <SidebarLabel text="全て選択"></SidebarLabel>
          {occupationTypesForStoreOperationsCustomerService.map((type: OccupationType) => (
            <SidebarLabel key={type.id} text={type.name}></SidebarLabel>
          ))}

          <SidebarSubHeading text={ occupationTypeCategories['store-operations-cooking']['name'] }></SidebarSubHeading>
          <SidebarLabel text="全て選択"></SidebarLabel>
          {occupationTypesForStoreOperationsCooking.map((type: OccupationType) => (
            <SidebarLabel key={type.id} text={type.name}></SidebarLabel>
          ))}

          <SidebarSubHeading text={ occupationTypeCategories['store-operations-specialist']['name'] }></SidebarSubHeading>
          <SidebarLabel text="全て選択"></SidebarLabel>
          {occupationTypesForStoreOperationsSpecialist.map((type: OccupationType) => (
            <SidebarLabel key={type.id} text={type.name}></SidebarLabel>
          ))}

          <SidebarSubHeading text={ occupationTypeCategories['store-operations-other']['name'] }></SidebarSubHeading>
          <SidebarLabel text="全て選択"></SidebarLabel>
          {occupationTypesForStoreOperationsOther.map((type: OccupationType) => (
            <SidebarLabel key={type.id} text={type.name}></SidebarLabel>
          ))}

          <SidebarSubHeading text={ occupationTypeCategories['factory-central-kitchen']['name'] }></SidebarSubHeading>
          <SidebarLabel text="全て選択"></SidebarLabel>
          {occupationTypesForFactoryCentralKitchen.map((type: OccupationType) => (
            <SidebarLabel key={type.id} text={type.name}></SidebarLabel>
          ))}

          <SidebarSubHeading text={ occupationTypeCategories['headquarters-operations-management']['name'] }></SidebarSubHeading>
          <SidebarLabel text="全て選択"></SidebarLabel>
          {occupationTypesForHeadquartersOperationsManagement.map((type: OccupationType) => (
            <SidebarLabel key={type.id} text={type.name}></SidebarLabel>
          ))}

          <SidebarSubHeading text={ occupationTypeCategories['headquarters-development']['name'] }></SidebarSubHeading>
          <SidebarLabel text="全て選択"></SidebarLabel>
          {occupationTypesForHeadquartersDevelopment.map((type: OccupationType) => (
            <SidebarLabel key={type.id} text={type.name}></SidebarLabel>
          ))}

          <SidebarSubHeading text={ occupationTypeCategories['headquarters-food-product-management']['name'] }></SidebarSubHeading>
          <SidebarLabel text="全て選択"></SidebarLabel>
          {occupationTypesForHeadquartersFoodProductManagement.map((type: OccupationType) => (
            <SidebarLabel key={type.id} text={type.name}></SidebarLabel>
          ))}

          <SidebarSubHeading text={ occupationTypeCategories['headquarters-technical-specialist']['name'] }></SidebarSubHeading>
          <SidebarLabel text="全て選択"></SidebarLabel>
          {occupationTypesForHeadquartersTechnicalSpecialist.map((type: OccupationType) => (
            <SidebarLabel key={type.id} text={type.name}></SidebarLabel>
          ))}

          <SidebarSubHeading text={ occupationTypeCategories['headquarters-administration-back-office']['name'] }></SidebarSubHeading>
          <SidebarLabel text="全て選択"></SidebarLabel>
          {occupationTypesForHeadquartersAdministrationBackOffice.map((type: OccupationType) => (
            <SidebarLabel key={type.id} text={type.name}></SidebarLabel>
          ))}

          <SidebarSubHeading text={ occupationTypeCategories['executive-management-sales-management']['name'] }></SidebarSubHeading>
          <SidebarLabel text="全て選択"></SidebarLabel>
          {occupationTypesForExecutiveManagementSalesManagement.map((type: OccupationType) => (
            <SidebarLabel key={type.id} text={type.name}></SidebarLabel>
          ))}
        </div>
        <div className="mt-6 pb-4 [&_button]:w-full">
          <MediumButton text="再検索" icon="search"></MediumButton>
        </div>
      </SidebarListWrap>

      <SidebarListWrap titleColor="tertiary" titleText="エリア" titleIcon="pin">
        <div className="[&>div]:my-1">
          <SidebarSubHeading text={ searchAreaCategories['tokyo']['name'] }></SidebarSubHeading>
          <SidebarLabel text="東京都全域"></SidebarLabel>
          {searchAreasForTokyo.map((area: SearchArea) => (
            <SidebarLabel key={area.id} text={area.name}></SidebarLabel>
          ))}

          <SidebarSubHeading text={ searchAreaCategories['kanto']['name'] }></SidebarSubHeading>
          <SidebarLabel text="全て選択"></SidebarLabel>
          {searchAreasForKanto.map((area: SearchArea) => (
            <SidebarLabel key={area.id} text={area.name}></SidebarLabel>
          ))}

          <SidebarSubHeading text={ searchAreaCategories['kansai']['name'] }></SidebarSubHeading>
          <SidebarLabel text="全て選択"></SidebarLabel>
          {searchAreasForKansai.map((area: SearchArea) => (
            <SidebarLabel key={area.id} text={area.name}></SidebarLabel>
          ))}

          <SidebarSubHeading text={ searchAreaCategories['search-area-category-other']['name'] }></SidebarSubHeading>
          <SidebarLabel text="全て選択"></SidebarLabel>
          {searchAreasForSearchAreaCategoryOther.map((area: SearchArea) => (
            <SidebarLabel key={area.id} text={area.name}></SidebarLabel>
          ))}
        </div>
        <div className="mt-6 pb-4 [&_button]:w-full">
          <MediumButton text="再検索" icon="search"></MediumButton>
        </div>
      </SidebarListWrap>
    </div>
  );
};

export default Sidebar;
