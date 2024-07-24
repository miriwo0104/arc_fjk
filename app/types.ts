export interface SearchAreaCategory {
  id: string;
  key: string;
  name: string;
}

export interface SearchAreaCategories {
  [key: string]: SearchAreaCategory;
}

export interface SearchArea {
  id: string;
  name: string;
  display_order: number;
  search_area_category_id: string;
}

export interface ServiceTypeCategory {
  id: string;
  key: string;
  name: string;
}

export interface ServiceTypeCategories {
  [key: string]: ServiceTypeCategory;
}

export interface ServiceType {
  id: string;
  name: string;
  key: string;
  display_order: number;
  service_type_category_id: string;
}

export interface OccupationTypeCategories {
  [key: string]: OccupationTypeCategory;
}

export interface OccupationTypeCategory {
  id: string;
  key: string;
  name: string;
}

export interface OccupationType {
  id: string;
  name: string;
  key: string;
  display_order: number;
  occupation_type_category_id: string;
}

export interface Masters {
  searchAreaCategories: SearchAreaCategory[];
  searchAreas: SearchArea[];
  serviceTypeCategories: ServiceTypeCategory[];
  serviceTypes: ServiceType[];
  occupationTypeCategories: OccupationTypeCategory[];
  occupationTypes: OccupationType[];
}

export interface Condition {
  occupation_type_ids: string[];
  search_area_ids: string[];
  service_type_ids: string[];
}

export interface Prefecture {
  id: string;
  name: string;
}

export interface Job {
  id: string;
  job_id: string;
  job_key: string;
  title: string;
  is_company_not_public: number;
  company_name: string;
  salary_min: number;
  salary_max: number;
  salary_display_type: number;
  prefectures: Prefecture;
  occupation_type: OccupationType;
  job_service_types: ServiceType[];
}

export interface MastersAndJobs {
  searchAreaCategories: SearchAreaCategories;
  searchAreas: SearchArea[];
  serviceTypeCategories: ServiceTypeCategory[];
  serviceTypes: ServiceType[];
  occupationTypeCategories: OccupationTypeCategory[];
  occupationTypes: OccupationType[];
  pagingJobs: Job[];
  jobsCount: number;
  parameterOccupationTypeIds: string[];
  parameterSearchAreaIds: string[];
  parameterServiceTypeIds: string[];
  currentPage: number;
  currentEnvironment: string;
  pageSize: number;
}