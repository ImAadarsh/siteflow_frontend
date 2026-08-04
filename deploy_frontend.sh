#!/usr/bin/env bash
# Deploy MakeMyOps marketing frontend (TanStack Start) to Zaam Hostinger VPS.
#
# Site: https://makemyops.com
# Edge: Traefik (:80/:443) → PM2 Nitro node-server on :4005
# Auth: ~/.ssh/id_ed25519_hostinger (no password)
#
# Usage (from frontend/):
#   ./deploy_frontend.sh
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$SCRIPT_DIR"

ssh_user="${SSH_USER:-root}"
ssh_host="${SSH_HOST:-153.92.209.187}"
ssh_key="${SSH_KEY:-$HOME/.ssh/id_ed25519_hostinger}"
app_dir="${APP_DIR:-/var/www/makemyops-frontend}"
git_repo="${GIT_REPO:-git@github.com:ImAadarsh/siteflow_frontend.git}"
branch="${BRANCH:-main}"
process_name="${PROCESS_NAME:-makemyops-frontend}"
api_port="${PORT:-4005}"
domain="${WEB_DOMAIN:-makemyops.com}"
traefik_dir="${TRAEFIK_DIR:-/docker/traefik-xtyj}"

ssh_target="${ssh_user}@${ssh_host}"
ssh_base_opts=(-o StrictHostKeyChecking=accept-new -o ConnectTimeout=20 -i "$ssh_key" -o IdentitiesOnly=yes -o BatchMode=yes)

log() { printf '==> %s\n' "$*"; }
die() { printf 'ERROR: %s\n' "$*" >&2; exit 1; }

[[ -f "$ssh_key" ]] || die "SSH key not found: ${ssh_key}"

remote() {
  ssh "${ssh_base_opts[@]}" "$ssh_target" "$@"
}

ensure_traefik_proxy() {
  log "Ensuring Traefik routes https://${domain} → 127.0.0.1:${api_port}…"
  # Quoted heredoc so Host(`…`) backticks are not expanded by the remote shell.
  remote "set -euo pipefail
mkdir -p '${traefik_dir}/dynamic'
cat > '${traefik_dir}/dynamic/makemyops-frontend.yml' <<'YAML'
http:
  routers:
    makemyops-frontend:
      rule: Host(\`${domain}\`) || Host(\`www.${domain}\`)
      entryPoints:
        - websecure
      tls:
        certResolver: letsencrypt
      service: makemyops-frontend
      priority: 10
    makemyops-frontend-http:
      rule: Host(\`${domain}\`) || Host(\`www.${domain}\`)
      entryPoints:
        - web
      middlewares:
        - makemyops-frontend-https-redirect
      service: makemyops-frontend
      priority: 10
  middlewares:
    makemyops-frontend-https-redirect:
      redirectScheme:
        scheme: https
        permanent: true
  services:
    makemyops-frontend:
      loadBalancer:
        servers:
          - url: http://127.0.0.1:${api_port}
YAML
cd '${traefik_dir}'
docker compose up -d
"
}

ensure_git_checkout() {
  log "Ensuring ${app_dir} is a git clone of ${git_repo} (${branch})…"
  remote "set -euo pipefail
export GIT_TERMINAL_PROMPT=0
if [ -d '${app_dir}/.git' ]; then
  cd '${app_dir}'
  git remote set-url origin '${git_repo}' || true
  git fetch --prune origin
  git checkout '${branch}'
  git reset --hard \"origin/${branch}\"
  echo \"Updated to \$(git rev-parse --short HEAD)\"
  exit 0
fi
ts=\$(date +%Y%m%d%H%M%S)
tmp=\"${app_dir}.git-new.\$ts\"
bak=\"${app_dir}.pre-git.\$ts\"
git clone --branch '${branch}' --single-branch '${git_repo}' \"\$tmp\"
if [ -d '${app_dir}' ]; then
  [ -f '${app_dir}/.env' ] && cp -a '${app_dir}/.env' \"\$tmp/.env\" || true
  [ -d '${app_dir}/.output' ] && mv '${app_dir}/.output' \"\$tmp/.output\" || true
  [ -d '${app_dir}/node_modules' ] && mv '${app_dir}/node_modules' \"\$tmp/node_modules\" || true
  mv '${app_dir}' \"\$bak\"
fi
mv \"\$tmp\" '${app_dir}'
echo \"Cloned fresh at ${app_dir}\"
"
}

ensure_server_env() {
  log "Writing production .env on server…"
  remote "set -euo pipefail
cat > '${app_dir}/.env' <<EOF
NODE_ENV=production
PORT=${api_port}
NITRO_PORT=${api_port}
NITRO_HOST=0.0.0.0
HOST=0.0.0.0
PUBLIC_BASE_URL=https://${domain}
EOF
grep -E '^(NODE_ENV|PORT|NITRO_|HOST|PUBLIC_BASE_URL)=' '${app_dir}/.env'
"
}

build_and_restart() {
  log "Building Nitro node-server and restarting PM2 (${process_name})…"
  remote "set -euo pipefail
cd '${app_dir}'
export NVM_DIR=\"\$HOME/.nvm\"
# shellcheck disable=SC1091
[ -s \"\$NVM_DIR/nvm.sh\" ] && . \"\$NVM_DIR/nvm.sh\"
nvm use 22
hash -r
node -v
npm -v
# Lockfile may lag bun.lock; use install (not ci) for this Lovable/TanStack app.
npm install
npm run build
test -f .output/server/index.mjs || { echo 'Missing .output/server/index.mjs after build' >&2; ls -la .output 2>/dev/null || true; find .output -maxdepth 3 -type f 2>/dev/null | head -40; exit 1; }
mkdir -p logs

NODE22=\$(command -v node)
if pm2 describe '${process_name}' >/dev/null 2>&1; then
  pm2 delete '${process_name}' >/dev/null || true
fi
PORT='${api_port}' PROCESS_NAME='${process_name}' NODE_BIN=\"\$NODE22\" pm2 start ecosystem.config.cjs
pm2 save
"
}

health_checks() {
  log "Waiting for local health on :${api_port}…"
  remote "set -e
for i in \$(seq 1 60); do
  code=\$(curl -sS -o /dev/null -w '%{http_code}' --connect-timeout 2 'http://127.0.0.1:${api_port}/' || echo 000)
  case \"\$code\" in
    200|301|302|307|308) echo \"Local OK (HTTP \$code)\"; exit 0 ;;
  esac
  sleep 1
done
echo 'Local web failed to become ready' >&2
pm2 logs '${process_name}' --lines 50 --nostream || true
exit 1
"

  log "Checking public HTTPS https://${domain}/ …"
  sleep 5
  code="$(curl -sS -o /dev/null -w '%{http_code}' --connect-timeout 25 "https://${domain}/" || echo 000)"
  case "$code" in
    200|301|302|307|308) log "Public HTTPS OK (HTTP ${code})." ;;
    *) log "WARN: public HTTPS returned HTTP ${code} (cert may still be issuing)." ;;
  esac

  log "Web deploy complete."
  log "Site: https://${domain}"
}

[[ "${1:-}" == "--help" ]] && { sed -n '2,14p' "$0"; exit 0; }

ensure_traefik_proxy
ensure_git_checkout
ensure_server_env
build_and_restart
health_checks
