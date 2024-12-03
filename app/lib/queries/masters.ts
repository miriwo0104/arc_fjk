import type { Masters } from "~/types";
import { DB_CONSTANTS } from "~/constants/db";
import type { PrismaClient } from "@prisma/client";

type DbClient = PrismaClient;

export async function loadMasters(db: DbClient): Promise<Masters> {
  const {
    ORDER: { ASC },
    ORDER_FIELDS: {
      DISPLAY_ORDER,
      SEARCH_AREA_CATEGORY_ID,
      SERVICE_TYPE_CATEGORY_ID,
      OCCUPATION_TYPE_CATEGORY_ID,
    },
    EXCLUDED_IDS: { SEARCH_AREAS, OCCUPATION_TYPES },
  } = DB_CONSTANTS;

  const [
    rawSearchAreaCategories,
    rawSearchAreas,
    rawServiceTypeCategories,
    rawServiceTypes,
    rawOccupationTypeCategories,
    rawOccupationTypes,
  ] = await Promise.all([
    db.search_area_categories.findMany(),
    db.search_areas.findMany({
      where: {
        id: { not: SEARCH_AREAS },
      },
      orderBy: [{ [SEARCH_AREA_CATEGORY_ID]: ASC }, { [DISPLAY_ORDER]: ASC }],
    }),
    db.service_type_categories.findMany(),
    db.service_types.findMany({
      orderBy: [{ [SERVICE_TYPE_CATEGORY_ID]: ASC }, { [DISPLAY_ORDER]: ASC }],
    }),
    db.occupation_type_categories.findMany(),
    db.occupation_types.findMany({
      where: {
        id: { not: OCCUPATION_TYPES },
      },
      orderBy: [
        { [OCCUPATION_TYPE_CATEGORY_ID]: ASC },
        { [DISPLAY_ORDER]: ASC },
      ],
    }),
  ]);

  // マップを使用してすべてのIDを文字列に変換する
  return {
    searchAreaCategories: rawSearchAreaCategories.map((cat) => ({
      ...cat,
      id: String(cat.id),
    })),
    searchAreas: rawSearchAreas.map((area) => ({
      ...area,
      id: String(area.id),
      search_area_category_id: String(area.search_area_category_id),
    })),
    serviceTypeCategories: rawServiceTypeCategories.map((cat) => ({
      ...cat,
      id: String(cat.id),
    })),
    serviceTypes: rawServiceTypes.map((type) => ({
      ...type,
      id: String(type.id),
      service_type_category_id: String(type.service_type_category_id),
    })),
    occupationTypeCategories: rawOccupationTypeCategories.map((cat) => ({
      ...cat,
      id: String(cat.id),
    })),
    occupationTypes: rawOccupationTypes.map((type) => ({
      ...type,
      id: String(type.id),
      occupation_type_category_id: String(type.occupation_type_category_id),
    })),
  };
}
