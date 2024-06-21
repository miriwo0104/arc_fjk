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
    "./seeds/prefectures_seed.sql"
)

# 各SQLファイルを実行
for file in "${sql_files[@]}"; do
    if [ "$1" == "--preview" ]; then
        npx wrangler d1 execute job_listings --preview --remote --file "$file"
    else
        npx wrangler d1 execute job_listings $1 --file "$file"
    fi
done