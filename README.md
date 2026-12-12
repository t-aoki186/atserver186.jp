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

### お知らせとブログの投稿

記事は `.svx` または `.md` で追加します。拡張子を除いたファイル名が URL の末尾（slug）になります。

| 投稿先          | 一覧    | 記事の例                                   |
| --------------- | ------- | ------------------------------------------ |
| `src/posts/`    | `/news` | `src/posts/update.svx` → `/news/update`    |
| `src/articles/` | `/blog` | `src/articles/update.svx` → `/blog/update` |

同じ投稿先では slug が一意になるようにファイル名を付けてください。

```md
---
title: サイトを更新しました
date: '2026-12-01'
---

ここに Markdown で記事の本文を書きます。
```

`title` と `date` は必須です。日付は引用符付きの `YYYY-MM-DD` 形式で指定します。
どちらの一覧も日付の新しい順、同日はファイル名順で表示します。トップページにはお知らせの最新5件を表示します。
投稿の追加・変更後は再ビルドしてデプロイしてください。一覧と各記事が静的 HTML として出力されます。

### 記事の一覧と個別ページを持つセクションを追加する

例として `/guides` を追加します。

1. `src/guides/` に上記の形式で `first.svx` を追加します。
2. [`src/lib/blog.ts`](src/lib/blog.ts) を参考に `src/lib/guides.ts` を作ります。
   `createPostCollection` にセクション名と
   `import.meta.glob<PostModule>(['/src/guides/*.svx', '/src/guides/*.md'])` を渡し、
   `getPost` と `getPostSlugs` に加え、`listPosts` を `getGuides` としてエクスポートします。
3. [`src/routes/blog/`](src/routes/blog/) を手本に `src/routes/guides/` に以下のルートを作ります。

   | ファイル              | 設定する内容                                                                                                                 |
   | --------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
   | `+page.server.ts`     | `getGuides()` の結果を `posts` として一覧に渡す                                                                              |
   | `+page.svelte`        | セクション名と空の一覧に表示する文言を設定し、`PostList` に `postRoute="/guides/[slug]"` を渡す                              |
   | `[slug]/+page.ts`     | `src/lib/guides.ts` の `getPostSlugs` を `entries` で使って静的生成する記事を列挙し、`getPost(params.slug)` で本文を取得する |
   | `[slug]/+page.svelte` | ページタイトルを設定し、一覧に戻るリンクを `resolve('/guides')` にする                                                       |

4. サイトのフッターから一覧に案内する場合は、[`src/routes/+layout.svelte`](src/routes/+layout.svelte) の
   `infoMenuLinks` に `{ href: resolve('/guides'), label: 'Guides' }` を追加します。
5. `pnpm check` と `pnpm build` を実行します。`pnpm preview` で `/guides` から `/guides/first` を開き、本文と一覧へ戻るリンクを確認します。

### ビルド

ビルド

```
pnpm build
```

ビルドが完了したら、`/build`内のファイルをApachやnginxなどのウェブサーバーにデプロイします。
