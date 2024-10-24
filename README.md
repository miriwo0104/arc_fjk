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
    npm run local-migrate
    ```

1. 下記を実行してシーディングを実行する

    ```shellscript
    npm run local-seed
    ```

1. 下記を実行してローカルサーバーを起動し、ターミナルに表示されたURLにアクセス

    ```shellscript
    npm run dev
    ```

1. Basic認証は下記の情報を使用
    - username: `fjob`
    - password: `arcana`

## DB系

### マイグレーション（ローカル）

```shellscript
npm run local-migrate
```

### テーブル削除

```shellscript
npm run local-migrate-fresh
```

### テーブル削除 + マイグレーション

```shellscript
npm run local-migrate-reset
```

### テーブル削除 + マイグレーション + seed実行

```shellscript
npm run local-migrate-reset-and-seed
```

## その他

### ローカルサーバーの起動

```shellscript
npm run dev
```

### schema.prismaからマイグレーションファイルにクエリ記載

```shellscript
npx prisma migrate diff --from-empty --to-schema-datamodel ./prisma/schema.prisma --script --output migrations/直下のファイル名
```

### prismaクライアントを再生成

```shellscript
npx prisma generate
```

### wrangler.tomlの型ファイルを作成

```shellscript
npx wrangler types
```

### デプロイ

```shellscript
npm run deploy
```

### 本番モードでの起動

```shellscript
npm start
```

### schema.prismaからsql文を作る
```
npx prisma migrate diff --from-empty --to-schema-datamodel ./prisma/schema.prisma --script --output migrations/
```