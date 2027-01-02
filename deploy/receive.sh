#!/usr/bin/env bash
# Invoked by the forced command in the deployment user's authorized_keys.
set -euo pipefail
umask 022
cd -- "${1:?Missing deployment directory}"
exec 9>.deploy.lock
if ! flock -n 9; then
    echo 'Another deployment is in progress.' >&2
    exit 1
fi
if [[ -e current && ! -L current ]]; then
    echo 'Refusing to replace a non-symlink current path.' >&2
    exit 1
fi

mkdir -p releases
stage=$(mktemp -d .incoming.XXXXXXXX)
trap 'rm -rf -- "$stage"' EXIT
mkdir "$stage/site"
tar -xzf - --no-same-owner --no-same-permissions -C "$stage/site"
invalid=$(find "$stage/site" ! -type f ! -type d -print -quit)
if [[ -n "$invalid" ]]; then
    echo 'Only regular files and directories can be published.' >&2
    exit 1
fi
for file in index.html errors/{400,403,404,500,502,503,504}.html sitemap.xml algolia.json; do
    if [[ ! -s "$stage/site/$file" ]]; then
        echo "Missing or empty file: $file" >&2
        exit 1
    fi
done

# Rename on the same filesystem so nginx always sees a complete release.
previous=$(readlink current || true)
release="releases/site-${stage##*.}"
mv -T "$stage/site" "$release"
ln -s "$release" "$stage/current"
mv -Tf "$stage/current" current
echo "Published $release"

# Keep the last working release available for rollback.
for old in releases/site-????????; do
    if [[ -d "$old" && "$old" != "$release" && "$old" != "$previous" ]]; then
        rm -rf -- "$old"
    fi
done
