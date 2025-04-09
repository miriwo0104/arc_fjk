import { Prisma } from "@prisma/client";
import type { LoaderFunctionArgs } from "@remix-run/cloudflare";
import { Job, SortOption, SortOptions } from "~/types";
import { getCurrentEnvironment } from "~/utils/GetCurrentEnvironment";

const PAGE_SIZE = 20;

// Validation functions
const isValidIdArray = (arr: number[]) =>
  arr.every((id) => Number.isInteger(id) && id > 0);
const isValidPage = (page: number) => Number.isInteger(page) && page > 0;

const isValidIds = (ids: number[], validIds: number[]) =>
  ids.every((id) => validIds.includes(id));

export const compareSalaries = (a: any, b: any) => {
  const minSalaryDiff = Number(b.salary_min) - Number(a.salary_min);
  if (minSalaryDiff !== 0) {
    return minSalaryDiff;
  }

  const aHasRange = a.salary_display_type === 1;
  const bHasRange = b.salary_display_type === 1;

  if (aHasRange && bHasRange) {
    const maxSalaryDiff = Number(b.salary_max) - Number(a.salary_max);
    if (maxSalaryDiff !== 0) {
      return maxSalaryDiff;
    }
  }

  if (aHasRange !== bHasRange) {
    return aHasRange ? -1 : 1;
  }

  return b.id - a.id;
};

export async function loader({ params: pParams, request, context }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const currentDomain = url.hostname;
  const currentEnvironment = getCurrentEnvironment(currentDomain);
  const sort =
    (url.searchParams.get("sort") as SortOption) || SortOptions.NEWEST;

  const { areaCategory, area } = pParams;
  const areaIds: number[] = area && areaCategory
    ? await context.db.search_areas.findMany({
        where: {
          key: area,
          search_area_categories: { key: areaCategory }
        },
        select: { id: true }
      }).then(areas => areas.map(area => area.id))
    : [];

  // Get and parse query parameters
  const params = {
    occupationTypeIds:
      url.searchParams.get("occupation_type_ids")?.split(",").map(Number) || [],
    searchAreaIds:
      areaIds.length ? areaIds : url.searchParams.get("search_area_ids")?.split(",").map(Number) || [],
    serviceTypeIds:
      url.searchParams.get("service_type_ids")?.split(",").map(Number) || [],
    page: Number(url.searchParams.get("page")) || 1,
  };

  // Validate query parameters structure
  if (
    !isValidIdArray(params.occupationTypeIds) ||
    !isValidIdArray(params.searchAreaIds) ||
    !isValidIdArray(params.serviceTypeIds) ||
    !isValidPage(params.page)
  ) {
    throw new Response("Invalid query parameters", { status: 400 });
  }

  const jobsWhereCondition = {
    ...(params.occupationTypeIds.length > 0 && {
      occupation_type_id: {
        in: params.occupationTypeIds,
      },
    }),
    access_level: 1,
    is_company_not_public: 0,
    title: {
      not: "-",
    },
    salary_min: {
      not: 0,
    },
    prefecture_id: {
      not: 48,
    },
    search_area_id: {
      not: 33,
      ...(params.searchAreaIds.length > 0 && {
        in: params.searchAreaIds,
      }),
    },
    job_service_types: {
      some: {
        ...(params.serviceTypeIds.length > 0 && {
          service_type_id: {
            in: params.serviceTypeIds,
          },
        }),
      },
    },
  };

  try {
    // Validate IDs against master data
    const [validOccupationTypeIds, validSearchAreaIds, validServiceTypeIds] =
      await Promise.all([
        context.db.occupation_types
          .findMany({ select: { id: true } })
          .then((data) => data.map((item) => item.id)),
        context.db.search_areas
          .findMany({ select: { id: true } })
          .then((data) => data.map((item) => item.id)),
        context.db.service_types
          .findMany({ select: { id: true } })
          .then((data) => data.map((item) => item.id)),
      ]);

    if (
      !isValidIds(params.occupationTypeIds, validOccupationTypeIds) ||
      !isValidIds(params.searchAreaIds, validSearchAreaIds) ||
      !isValidIds(params.serviceTypeIds, validServiceTypeIds)
    ) {
      throw new Response("Invalid query parameters", { status: 400 });
    }

    // Determine initial orderBy for database query
    let orderBy: Prisma.jobsOrderByWithRelationInput[];
    switch (sort) {
      case SortOptions.SALARY:
        orderBy = [
          { salary_min: "desc" },
          { salary_display_type: "desc" },
          { salary_max: "desc" },
          { id: "desc" },
        ];
        break;
      case SortOptions.HOLIDAY:
        orderBy = [
          { annual_holiday_count: "desc" },
          { id: "desc" },
        ];
        break;
      case SortOptions.NEWEST:
      default:
        orderBy = [{ last_update_datetime: "desc" }, { id: "desc" }];
    }

    // Fetch all required data
    const [
      searchAreaCategories,
      searchAreas,
      serviceTypeCategories,
      serviceTypes,
      occupationTypeCategories,
      occupationTypes,
      pagingJobs,
      jobsCount,
    ] = await Promise.all([
      context.db.search_area_categories.findMany(),
      context.db.search_areas.findMany({
        where: { id: { not: 33 } },
        orderBy: [{ search_area_category_id: "asc" }, { display_order: "asc" }],
      }),
      context.db.service_type_categories.findMany(),
      context.db.service_types.findMany({
        orderBy: [
          { service_type_category_id: "asc" },
          { display_order: "asc" },
        ],
      }),
      context.db.occupation_type_categories.findMany(),
      context.db.occupation_types.findMany({
        where: { id: { not: 53 } },
        orderBy: [
          { occupation_type_category_id: "asc" },
          { display_order: "asc" },
        ],
      }),
      context.db.jobs.findMany({
        where: jobsWhereCondition,
        orderBy: orderBy,
        include: {
          prefectures: true,
          occupation_types: true,
          job_service_types: {
            include: {
              service_types: true,
            },
          },
        },
        skip: (params.page - 1) * PAGE_SIZE,
        take: PAGE_SIZE,
      }),
      context.db.jobs.count({
        where: jobsWhereCondition,
      }),
    ]);

    return {
      parameterOccupationTypeIds: params.occupationTypeIds,
      parameterSearchAreaIds: params.searchAreaIds,
      parameterServiceTypeIds: params.serviceTypeIds,
      searchAreaCategories,
      searchAreas,
      serviceTypeCategories,
      serviceTypes,
      occupationTypeCategories,
      occupationTypes,
      pagingJobs,
      jobsCount,
      currentPage: params.page,
      currentEnvironment,
      pageSize: PAGE_SIZE,
      currentSort: sort,
    };
  } catch (error) {
    console.error("Failed to load masters and jobs:", error);
    throw new Response("Internal Server Error", { status: 500 });
  }
}
