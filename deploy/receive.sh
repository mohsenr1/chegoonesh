#!/bin/bash
# Install as root-owned /usr/local/sbin/chego-receive, outside the release.
set -euo pipefail
umask 022
exec 9>/run/chego-deploy.lock
flock -n 9
cd /opt
stage=$(mktemp -d /opt/chego-stage.XXXXXXXX)
trap 'rm -rf -- "$stage"' EXIT
chown chego-upload "$stage"
runuser -u chego-upload -- tar -xzf - --no-same-owner --no-same-permissions -C "$stage"
chown root:root "$stage"
chmod 755 "$stage"
if find "$stage" ! -type d ! -type f -print -quit | grep -q .; then exit 1; fi
test -s "$stage/dist/index.html"
test -s "$stage/production.mjs"
grep -Eq '^[0-9a-f]{40}$' "$stage/dist/revision.txt"
chown -R root:root "$stage"
chmod -R u=rwX,go=rX "$stage"
swap() { mv -T --exchange "$stage" chegoonesh; }
healthy() {
  for i in {1..20}; do
    if [[ $(curl -s --max-time 2 -o /dev/null -w '%{http_code}' http://127.0.0.1:14173/account) == 403 ]] &&
       curl -fsS --max-time 4 --resolve chegoonesh.ir:443:127.0.0.1 https://chegoonesh.ir/revision.txt | cmp -s - chegoonesh/dist/revision.txt &&
       curl -fsS --max-time 4 --resolve chegoonesh.ir:443:127.0.0.1 https://chegoonesh.ir/ -o /dev/null; then
      return 0
    fi
    sleep 1
  done
  return 1
}
swap
trap - EXIT
if systemctl restart chegoonesh && healthy; then
  rm -rf -- /opt/chegoonesh.previous
  mv -T "$stage" chegoonesh.previous
  cat chegoonesh/dist/revision.txt
else
  swap
  systemctl restart chegoonesh
  echo "Restored previous release. Failed build retained at $stage" >&2
  exit 1
fi
