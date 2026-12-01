# ATSERVER

## プロジェクト概要
当プロジェクトは、既存のATSERVERホームページを動的から静的へ書き換えるものです。

[rewrite.atserver186.jp](https://rewrite.atserver186.jp)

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

## 本番環境での動かし方

### お知らせの投稿

`src/posts/` に `.svx` または `.md` ファイルを追加します。ファイル名（拡張子を除く）が
URL の末尾になり、例えば `src/posts/update.svx` は `/news/update` で表示されます。
同じ名前の `.svx` と `.md` は併用しないでください。

```md
---
title: サイトを更新しました
date: '2026-12-01'
---

ここに Markdown でお知らせの本文を書きます。
```

`title` と `date` は必須です。日付は引用符付きの `YYYY-MM-DD` 形式で指定します。
一覧 (`/news`) は日付の新しい順、同日はファイル名順に表示し、トップページには最新5件を表示します。
投稿の追加・変更後は再ビルドしてデプロイしてください。各記事のページも静的 HTML として出力されます。

### ビルド

ビルド

```
pnpm build
```

ビルドが完了したら、`/build`内のファイルをApachやnginxなどのウェブサーバーにデプロイします。
