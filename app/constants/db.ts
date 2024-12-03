// 一覧には表示しない「指定なし」のものを排除
// 都道府県の「指定なし」は都道府県を画面表示側で使ってないのでここで排除する必要がない
// occupationTypeCategoriesにも「指定なし」が存在するが、当該情報はmapで回しているわけではないので、ここで排除する必要がない
// 業態は中間テーブルで求人情報とひも付きを管理するので「指定なし」が存在しない

export const DB_CONSTANTS = {
  EXCLUDED_IDS: {
    SEARCH_AREAS: 33, // 指定なし系情報を取得タイミングで排除する（search_areasのidの33を除外、occupation_typesのid53を除外）
    OCCUPATION_TYPES: 53, // 指定なし系情報を取得タイミングで排除する（search_areasのidの33を除外、occupation_typesのid53を除外）
  },
  ORDER: {
    ASC: "asc" as const,
  },
  ORDER_FIELDS: {
    DISPLAY_ORDER: "display_order" as const,
    SEARCH_AREA_CATEGORY_ID: "search_area_category_id" as const,
    SERVICE_TYPE_CATEGORY_ID: "service_type_category_id" as const,
    OCCUPATION_TYPE_CATEGORY_ID: "occupation_type_category_id" as const,
  },
} as const;
