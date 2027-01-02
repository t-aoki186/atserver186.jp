# ATSERVER

## プロジェクト概要
当プロジェクトは、既存のATSERVERホームページを動的から静的へ書き換えるものです。

[rewrite.atserver186.jp](https://rewrite.atserver186.jp)

## 自動デプロイ

`main` への push で GitHub Actions が静的サイトをビルドし、SSH 経由で nginx にデプロイします。[初期設定と切り戻しの手順](docs/ci_cd.md)を参照してください。

## コミットルール
[Conventional Commits ( www.conventionalcommits.org/ja/v1.0.0/ )](https://www.conventionalcommits.org/ja/v1.0.0/)に基づきコミットを行います。

- 原文
```
<type>[optional scope]: <description>

[optional body]

[optional footer(s)]
```

- 訳
```
<型>[任意 スコープ]: <タイトル>

[任意 本文]

[任意 フッター]
```

## 依存関係のインストール

`node.js`,`npm`,`pnpm`が開発用PCに入っていることを確認してください。
次のコマンドを使って、必要なパッケージを取得します。

```
pnpm install
```

## 開発サーバを建てる

通常は`http://localhost:5173`に開発サーバを建てられます。

```
pnpm dev
```

ウィンドウを開く場合は`--open`を付けます。

## サイトマップ

`pnpm build` で `build/sitemap.xml` を自動生成します。静的生成された各ページの `<head>` から、`<title>` と `<meta name="description">` の値を取得します。値がない項目は省略されます。

出力する項目は [`scripts/sitemap.ts`](scripts/sitemap.ts) の `sitemapFields` で変更できます。たとえば、ページの `<svelte:head>` に `<meta name="category" content="news" />` を追加し、`sitemapFields` に `{ element: 'category', metaName: 'category' }` を加えると、XML に `<ats:category>news</ats:category>` が出力されます。

## Algolia 用の検索データ

ヘッダーの検索ボタンまたは `Ctrl+K`（macOS では `⌘+K`）でサイト内検索を開きます。
`.env.example` を参考に、ローカルの `.env.local` またはビルド環境に `VITE_ALGOLIA_APP_ID`、`VITE_ALGOLIA_SEARCH_KEY`、`VITE_ALGOLIA_INDEX_NAME` を設定してください。
これらの値はブラウザに公開されるため、キーには検索専用の Search API Key を使用してください。設定を変更した場合は開発サーバーを再起動するか、静的サイトを再ビルドしてください。

`pnpm build` でサイトマップと同じ静的ページから `build/algolia.json` を生成します。ビルドに API キーは不要で、Algolia への送信も行いません。

Algolia のダッシュボードで対象のインデックスを開き、**Add records**（空のインデックスでは **Upload records**）→ **Upload file** から JSON を[アップロード](https://www.algolia.com/doc/guides/sending-and-managing-data/send-and-update-your-data/how-to/importing-from-the-dashboard)します。再インポートで同じ `objectID` のレコードは更新されます。ページの削除や本文の短縮でファイルから消えたレコードは自動削除されません。

JSON 配列の各レコードには、ページのパスを基にした `objectID`、絶対 URL の `url`、`title`、`description`、`<meta name="category">` をカンマで区切った `categories`、`<main>` の本文 `content` が入ります。

記事名で検索できるように、Algolia の **Searchable attributes** を明示的に設定する場合は `title` を含めてください。検索結果のリンクにはレコードの `url` をそのまま使うため、ローカルプレビューでも公開サイトに移動します。

[Algolia のレコードサイズ制限](https://support.algolia.com/hc/en-us/articles/4406981897617-Is-there-a-size-limit-for-my-index-records)に合わせ、1 件が 10,000 バイトを超える場合は本文を分割します。2 件目以降の `objectID` には `#2`、`#3` と連番を付けます。検索結果をページごとにまとめるには、Algolia で `attributeForDistinct` を `url` に設定し、`distinct` を有効にします。
