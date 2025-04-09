export type Skipped = string[];

export type ValidationRule = "required" | "unique_job_id" | "unique_job_key";

export interface FieldDefinition {
  column: string;
  rules?: ValidationRule[];
  errorMessage?: string;
}

export type CsvFieldDefinitions = Record<string, FieldDefinition>;

export interface ValidationError {
  rowNumber: number;
  jobId: string;
  message: string;
}

export interface ValidationResult {
  validRows: string[][];
  errors: ValidationError[];
}

export type ActionSuccessData = {
  success: true;
  data: {
    parsedData: JobData[];
    skipped: Skipped;
    validationErrors?: ValidationError[];
  };
};
export type ActionErrorData = {
  success: false;
  data: string | ValidationError[];
  stack: string | undefined;
  isValidationError?: boolean;
};

export type ActionData = ActionSuccessData | ActionErrorData;

export type CsvKeysAndTableColumns = Record<string, string>;
export type NameAndIdList = Record<string, number>;
export type Connectable = { connect: { id: number } };

export type JobServiceTypes = number[];

export type JobServiceTypesData = {
  job_id: string;
  service_type_id: number;
};

export interface BaseJobFields {
  job_id: string;
  job_key: string;
  last_update_datetime?: string; // ISO 8601形式
  recruitment_status?: number;
  access_level?: number;
  is_company_not_public?: number; // SQLiteのBOOLEANはINTEGERとして扱われます
  is_pickup_job?: number; // SQLiteのBOOLEANはINTEGERとして扱われます
  posted_from?: string; // ISO 8601形式
  posted_until?: string; // ISO 8601形式
  title: string;
  company_name: string;
  salary_min?: number;
  salary_max?: number;
  salary_display_type?: number;
  location_city?: string;
  job_description?: string;
  holiday_schedule?: string; // 追加
  annual_holiday_count?: number;
  tattoo_allowed_type?: number;
  hair_color_allowed_type?: number;
  mustache_allowed_type?: number;
  nail_art_allowed_type?: number;
  earring_allowed_type?: number;
  transfer_required_type?: number;
  is_no_experience_required?: number;
  annual_income_min?: number;
  is_age_unrestricted?: number;
  academic_background_type?: number;
  is_opening_staff_hiring?: number;
  interview_count?: number;
  created_at?: string; // 省略可能 (DEFAULT CURRENT_TIMESTAMPのため)
}

export interface JobData extends BaseJobFields {
  job_service_types?: JobServiceTypes;
  occupation_types?: Connectable;
  search_areas?: Connectable;
  prefectures?: Connectable;
}

export interface JobFields extends BaseJobFields {
  occupation_type_id?: number;
  prefecture_id?: number;
  search_area_id?: number;
}

export interface Prefecture {
  id: number;
  name: string;
}

export interface SearchArea {
  id: number;
  name: string;
  display_order: number;
  search_area_category_id: number;
}

// Database interfaces
export interface R2ObjectBody {
  text: () => Promise<string>;
  arrayBuffer: () => Promise<ArrayBuffer>;
}

export interface R2Bucket {
  put: (
    key: string,
    value: ArrayBuffer,
    options?: {
      httpMetadata?: {
        contentType?: string;
      };
    }
  ) => Promise<void>;
  get: (key: string) => Promise<R2ObjectBody | null>;
}

export interface Env {
  db: {
    jobs: {
      createMany: (params: { data: JobFields[] }) => Promise<void>;
      findMany: (params?: { where?: any }) => Promise<any[]>;
      deleteMany: (params?: { where?: any }) => Promise<void>;
    };
    job_service_types: {
      createMany: (params: { data: JobServiceTypesData[] }) => Promise<void>;
      deleteMany: (params?: { where?: any }) => Promise<void>;
    };
    [key: string]: any;
  };
  cloudflare: {
    env: {
      BUCKET: R2Bucket;
      BASIC_AUTH_ID: string;
      BASIC_AUTH_PASS: string;
      ENVIRONMENT: string;
    };
  };
}
