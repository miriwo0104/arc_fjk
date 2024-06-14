#!/bin/bash

# SQLファイルのリスト
sql_files=(
    # NOTE: seedファイルを追加したらこちらにも追加
    "./seeds/job_type_category_masters_seed.sql"
    "./seeds/job_type_masters_seed.sql"
    "./seeds/business_type_category_masters_seed.sql"
    "./seeds/business_type_masters_seed.sql"
    "./seeds/area_category_masters_seed.sql"
    "./seeds/area_masters_seed.sql"
)

# 各SQLファイルを実行
for file in "${sql_files[@]}"; do
    npx wrangler d1 execute test_db --local --file "$file"
done