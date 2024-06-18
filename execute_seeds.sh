#!/bin/bash

# SQLファイルのリスト
sql_files=(
    # NOTE: seedファイルを追加したらこちらにも追加
    "./seeds/occupation_type_categories_seed.sql"
    "./seeds/occupation_types_seed.sql"
    "./seeds/service_type_categories_seed.sql"
    "./seeds/service_types_seed.sql"
    "./seeds/search_area_categories_seed.sql"
    "./seeds/search_areas_seed.sql"
)

# 各SQLファイルを実行
for file in "${sql_files[@]}"; do
    npx wrangler d1 execute $2 --$1 --file "$file"
done