// NOTE: 本当はid系はnumberにしたい。だけどパスパラメーターで使っているところでstringである必要がある。
// NOTE: そのためあえて id: string;を統一して選択
type ValueOf<T> = T[keyof T];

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

export interface JobServiceType {
  id: string;
  job_id: string;
  service_type_id: string;
  service_types: ServiceType;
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
  location_city: string;
  holiday_schedule: string;
  prefectures: Prefecture;
  occupation_types: OccupationType;
  job_service_types: JobServiceType[];
}

export interface MastersAndJobs extends Masters {
  pagingJobs: Job[];
  jobsCount: number;
  parameterOccupationTypeIds: string[];
  parameterSearchAreaIds: string[];
  parameterServiceTypeIds: string[];
  currentPage: number;
  currentEnvironment: string;
  pageSize: number;
}

export const Environments = {
  PRODUCTION: "production",
  PREVIEW: "preview",
  LOCAL: "local",
} as const;
export type Environment = ValueOf<typeof Environments>;
