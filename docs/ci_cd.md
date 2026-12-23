# GitHub Actions から自宅サーバーの nginx にデプロイする

[`Deploy static site`](../.github/workflows/deploy.yml) は `main` への push（PR のマージを含む）で起動します。

1. `build` ジョブが Ubuntu 24.04、Node.js 24、pnpm 11.18.0 で `pnpm install --frozen-lockfile` → `pnpm check` → `pnpm build` を実行します。
2. トップページ、エラーページ、サイトマップ、検索データを確認し、`build/` の中身だけを `site.tar.gz` にまとめます。成果物 `static-site` の保存期間は 3 日です。
3. `deploy` ジョブが `production` 環境の鍵で SSH 接続し、アーカイブを転送します。サーバーは展開と検査に成功したら `current` リンクを新しい版に切り替えます。通常のデプロイでは nginx の再読み込みは不要です。

既存サイトを運用中なら、**初回転送に成功してから nginx の公開先を切り替えます**。サーバー側の設定ファイルは初回に手動で配置します。以後も `deploy/` の設定自体を変更したときは、該当ファイルを再配置してください。

## 1. 専用の SSH 鍵を作る

GitHub ホストランナーからサーバーの SSH ポートへ到達できることが前提です。LAN 内のアドレスしか使えない場合は、先に VPN などで接続経路を用意してください。

管理用 PC で以下を実行します。コマンド例は Bash 用です。パスフレーズは空にし、ファイル名が既存の鍵と重ならないことを確認してください。

```bash
mkdir -p ~/.ssh
ssh-keygen -t ed25519 -N '' -C 'actions-atserver' -f ~/.ssh/atserver_actions
```

- 公開鍵 `~/.ssh/atserver_actions.pub` は次の手順でサーバーに登録します。
- 秘密鍵 `~/.ssh/atserver_actions` は GitHub の環境シークレットに登録します。リポジトリには含めないでください。

## 2. サーバーに受信用のユーザーとスクリプトを用意する

以下は Ubuntu 24.04 で nginx、OpenSSH、Bash、GNU tar、gzip、coreutils、findutils、flock（util-linux）が使える場合の例です。サーバーに Node.js や pnpm は不要です。

管理者のアカウントで、リポジトリの [`deploy/`](../deploy/) と手順 1 の公開鍵をサーバーにコピーします。以下は作業ディレクトリに `deploy/` と `atserver_actions.pub` がある状態で実行します。

```bash
sudo adduser --disabled-password --gecos '' ats-deploy
sudo install -d -o ats-deploy -g ats-deploy -m 755 /var/www/atserver186.jp
sudo install -o root -g root -m 755 deploy/receive.sh /usr/local/bin/deploy-atserver
sudo install -d -o ats-deploy -g ats-deploy -m 700 /home/ats-deploy/.ssh
printf 'restrict,command="/usr/local/bin/deploy-atserver /var/www/atserver186.jp" %s\n' \
  "$(cat atserver_actions.pub)" | sudo -u ats-deploy tee -a /home/ats-deploy/.ssh/authorized_keys >/dev/null
sudo chmod 600 /home/ats-deploy/.ssh/authorized_keys
```

[`restrict,command=...`](https://man.openbsd.org/sshd.8#AUTHORIZED_KEYS_FILE_FORMAT) で、この鍵で実行できる処理を [受信スクリプト](../deploy/receive.sh) に限定します。`ats-deploy` に sudo 権限は不要です。

**配置先は新しい専用ディレクトリを選んでください。** `releases/site-????????` のうち公開版と直前の版以外はデプロイ時に削除されます。パスを変える場合は、上記の配置先、`authorized_keys` の引数、[nginx の `root`](../deploy/nginx.conf) を合わせて変更してください。

## 3. GitHub の production 環境を設定する

リポジトリの **Settings → Environments → New environment** から `production` を作成します。[デプロイ可能なブランチ](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments) を `main` に限定します。自動公開する場合は承認者の指定や待機時間を設定しません。

| 種別     | 名前                 | 設定値                                                                                                   |
| -------- | -------------------- | -------------------------------------------------------------------------------------------------------- |
| Secret   | `DEPLOY_HOST`        | SSH のホスト名または IP アドレス。例は `ssh.example.com`。スキーム、ユーザー名、ポート番号は含めません。 |
| Secret   | `DEPLOY_USER`        | `ats-deploy`                                                                                             |
| Secret   | `DEPLOY_KEY`         | 秘密鍵の全文。先頭と末尾の行、途中の改行を含めます。                                                     |
| Secret   | `DEPLOY_KNOWN_HOSTS` | 接続先を検証するための `known_hosts` 形式の行。以下を参照してください。                                  |
| Variable | `DEPLOY_PORT`        | 任意。未設定なら `22`。ポート転送を使う場合は外部から接続する番号を指定します。                          |

Secret は **Environment secrets**、Variable は **Environment variables** に登録します。

### ホスト鍵の確認

信頼できるサーバーのコンソールで次のコマンドを実行します。ホスト名を `DEPLOY_HOST` と一致させ、使用するポートの出力 1 行を `DEPLOY_KNOWN_HOSTS` に登録してください。

```bash
# ポート 22 の場合
awk '{print "ssh.example.com", $1, $2}' /etc/ssh/ssh_host_ed25519_key.pub

# ポート 2222 の場合
awk '{print "[ssh.example.com]:2222", $1, $2}' /etc/ssh/ssh_host_ed25519_key.pub
```

ここで使うのはサーバー自身のホスト公開鍵です。ワークフローは [StrictHostKeyChecking](https://man.openbsd.org/ssh_config.5#StrictHostKeyChecking) を有効にしており、鍵が一致しない場合は接続を中止します。

## 4. 初回デプロイ後に nginx を切り替える

1. ワークフローを含む PR を `main` にマージします。
2. GitHub の **Actions → Deploy static site** で `build` と `deploy` の成功を確認します。サーバーで次のコマンドを実行し、nginx の実行ユーザーがファイルを読めることを確認します。

```bash
readlink /var/www/atserver186.jp/current
sudo -u www-data test -r /var/www/atserver186.jp/current/index.html
sudo -u www-data test -r /var/www/atserver186.jp/current/errors/404.html
sudo install -m 644 deploy/nginx.conf /etc/nginx/snippets/atserver-static.conf
```

対象のドメインを配信する既存の `server { ... }` 内に以下の行を追加します。既存の `listen`、`server_name`、TLS 証明書、HTTP から HTTPS へのリダイレクト設定は維持します。重複する `root`、`index`、`location /`、`error_page` はスニペット側に一本化してください。

```nginx
include /etc/nginx/snippets/atserver-static.conf;
```

[`deploy/nginx.conf`](../deploy/nginx.conf) は [`try_files`](https://nginx.org/en/docs/http/ngx_http_core_module.html#try_files) で `/blog` に `blog.html`、記事の URL に対応する HTML を返します。該当ファイルがなければ 404 を返します。[`error_page`](https://nginx.org/en/docs/http/ngx_http_core_module.html#error_page) が元のステータスを保ったまま、400・403・404・500・502・503・504 に対応する `errors/<番号>.html` を内部配信します。

```bash
sudo nginx -t && sudo systemctl reload nginx
```

## 5. 公開結果を確認する

```bash
base=https://atserver186.jp
curl -sSI "$base/"                         # 200
curl -sSI "$base/blog"                     # 200
curl -sSI "$base/sitemap.xml"              # 200
curl -si "$base/blog/__missing__/page"     # 404 と日本語のエラーページ
curl -sSI "$base/errors/500.html"          # 内部配信用なので直接アクセスは 404
```

2 回目以降は `main` への push だけで公開先が切り替わります。`build/algolia.json` は静的ファイルとして配信されます。Algolia への登録手順は [README](../README.md#algolia-用の検索データ) を参照してください。

## 失敗時の確認と切り戻し

- **ビルド失敗** — ローカルで手順冒頭の 3 コマンドを順に実行し、失敗したステップとログを確認します。ビルドが失敗すると転送は始まりません。
- **SSH 接続失敗** — ホスト名、外部ポート、ファイアウォール、`authorized_keys` の 1 行と権限を確認します。ホスト鍵が変わった場合はサーバーのコンソールで新しい鍵を確認してからシークレットを更新します。
- **転送中断・展開失敗** — 公開中の版は維持されます。空き容量とディレクトリの所有者を確認し、Actions で最新の `main` の実行を再試行します。成果物が期限切れの場合は **Re-run all jobs** でビルドから再実行してください。

公開後に問題を見つけた場合は、原因の変更を revert して `main` に反映します。緊急時には直前の版が残っていれば、サーバーの管理者アカウントから次の手順で一時的に戻せます。

```bash
cd /var/www/atserver186.jp
readlink current
ls -d releases/site-*
# current が指していない直前の版を選び、以下の XXXXXXXX を置き換える
sudo -u ats-deploy flock -n .deploy.lock bash -ec '
  target=releases/site-XXXXXXXX
  test -s "$target/index.html"
  ln -s "$target" rollback
  mv -Tf rollback current
'
```

切り戻したら手順 5 を再確認します。次のデプロイでは `main` の内容が再び公開されます。
