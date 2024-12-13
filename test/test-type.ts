declare global {
  interface Env {
    cloudflare: {
      env: {
        BUCKET: {
          put: (
            key: string,
            value: ArrayBuffer,
            options?: any
          ) => Promise<void>;
          get: (key: string) => Promise<Response | null>;
        };
      };
    };
    db: {
      jobs: any;
      job_service_types: any;
      service_types: any;
      occupation_types: any;
      search_areas: any;
      prefectures: any;
    };
  }
}

export {};
