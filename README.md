## ローカル環境構築

1. voltaがインストールされていない場合、下記を実行してインストール

    ```shellscript
    curl https://get.volta.sh | bash
    ```

1. 下記を実行してパス通し

    ```shellscript
    export VOLTA_HOME="$HOME/.volta"
    export PATH="$VOLTA_HOME/bin:$PATH"
    ```

1. 下記を実行してnode.jsをインストール

    ```shellscript
    volta install node@20.11.1
    ```

1. 下記を実行してcloneしたローカルリポジトリに移動

    ```shellscript
    cd job-listings-remix
    ```

1. 下記を実行してパッケージのインストールを実施

    ```shellscript
    npm install
    ```

1. 下記を実行して環境変数を設定

    ```shellscript
    cp .env_local.example .env
    ```

1. 下記を実行してDBクライアントを作成

    ```shellscript
    npx prisma generate
    ```

1. 下記を実行してマイグレーションを実行する

    ```shellscript
    npx wrangler d1 migrations apply wrangler.tomlに記載されているdatabase_name --local
    ```

1. 下記を実行してローカルサーバーを起動し、ターミナルに表示されたURLにアクセス

    ```shellscript
    npm run dev
    ```

## ローカルサーバーの起動

```shellscript
npm run dev
```

## マイグレーション

schema.prismaにスキーマを記述し下記を実行

```shellscript
npx wrangler d1 migrations create wrangler.tomlに記載されているdatabase_name createもしはupdate_〇〇_table
npx prisma migrate diff --from-empty --to-schema-datamodel ./prisma/schema.prisma --script --output migrations/XXXX_createもしはupdate_〇〇_table.sql
npx wrangler d1 migrations apply wrangler.tomlに記載されているdatabase_name --local
```

## DBのデータ削除 + seed実行

```shellscript
npx prisma migrate reset
npm run seed
```

## デプロイ

```shellscript
npm run deploy
```

## 本番モードでの起動

```shellscript
npm start
```
