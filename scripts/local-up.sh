#!/usr/bin/env sh
set -eu

ROOT_DIR=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
cd "${ROOT_DIR}"

ACTION="${1:-up}"
DATA_DIR="${DITTO_DATA_DIR:-${HOME}/.local/share/ditto}"
LOG_DIR="${DATA_DIR}/logs"
LOG_FILE="${DITTO_LOG_FILE:-${LOG_DIR}/ditto.log}"
PID_FILE="${DATA_DIR}/ditto.pid"

if ! command -v node >/dev/null 2>&1; then
  echo "Error: Node.js (>= 22) is required to run Ditto natively." >&2
  exit 1
fi

NODE_MAJOR=$(node -p "process.versions.node.split('.')[0]" 2>/dev/null || echo "0")
if [ "${NODE_MAJOR:-0}" -lt 22 ]; then
  echo "Error: Node.js >= 22 is required (detected $(node -v 2>/dev/null || echo unknown))." >&2
  exit 1
fi

mkdir -p "${DATA_DIR}"
chmod 700 "${DATA_DIR}"
mkdir -p "${LOG_DIR}"

is_ditto_pid() {
  pid="$1"
  [ -n "${pid}" ] || return 1
  kill -0 "${pid}" 2>/dev/null || return 1
  cmd=$(ps -p "${pid}" -o command= 2>/dev/null || true)
  case "${cmd}" in
    *src/main.js*) return 0 ;;
    *) return 1 ;;
  esac
}

read_running_pid() {
  if [ -f "${PID_FILE}" ]; then
    pid=$(tr -d '[:space:]' < "${PID_FILE}" 2>/dev/null || true)
    if is_ditto_pid "${pid}"; then
      echo "${pid}"
      return 0
    fi
    rm -f "${PID_FILE}"
  fi
  return 1
}

resolve_effective_port() {
  DITTO_DATA_DIR="${DATA_DIR}" node --input-type=module -e "
    import { configuration } from './src/config.js';
    console.log(configuration().port);
  " 2>/dev/null || echo "${DITTO_PORT:-3217}"
}

resolve_default_host() {
  DITTO_DATA_DIR="${DATA_DIR}" node --input-type=module -e "
    import { readFileSync } from 'node:fs';
    import path from 'node:path';
    if (process.env.DITTO_HOST && process.env.DITTO_HOST.trim()) {
      console.log(process.env.DITTO_HOST.trim());
      process.exit(0);
    }
    const cfgPath = process.env.DITTO_CONFIG || path.join(process.env.DITTO_DATA_DIR, 'config.json');
    try {
      const parsed = JSON.parse(readFileSync(cfgPath, 'utf8'));
      if (typeof parsed?.host === 'string' && parsed.host.trim()) {
        console.log(parsed.host.trim());
        process.exit(0);
      }
    } catch {}
    console.log('127.0.0.1');
  " 2>/dev/null || echo "${DITTO_HOST:-127.0.0.1}"
}

stop_service() {
  if pid=$(read_running_pid); then
    kill -TERM "${pid}" 2>/dev/null || true
    i=0
    while [ "${i}" -lt 25 ]; do
      if ! kill -0 "${pid}" 2>/dev/null; then
        break
      fi
      sleep 0.2
      i=$((i + 1))
    done
    if kill -0 "${pid}" 2>/dev/null; then
      kill -KILL "${pid}" 2>/dev/null || true
    fi
    rm -f "${PID_FILE}"
    echo "Stopped Ditto (pid=${pid})."
  else
    rm -f "${PID_FILE}"
  fi
}

ensure_runtime() {
  if [ ! -d "${ROOT_DIR}/node_modules/playwright" ]; then
    echo "Installing Ditto Node.js dependencies..."
    if [ -n "${DITTO_NPM_REGISTRY:-}" ]; then
      PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 npm ci --omit=dev --ignore-scripts --no-fund --no-audit --registry "${DITTO_NPM_REGISTRY}"
    else
      PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 npm ci --omit=dev --ignore-scripts --no-fund --no-audit
    fi
  fi

  BROWSER_CHECK=$(DITTO_DATA_DIR="${DATA_DIR}" node --input-type=module -e "
    import { existsSync } from 'node:fs';
    import { chromium } from 'playwright';
    import { configuration } from './src/config.js';
    const cfg = configuration();
    if (cfg.chromiumPath) {
      console.log(existsSync(cfg.chromiumPath) ? 'ok' : 'missing-custom:' + cfg.chromiumPath);
    } else {
      const bin = chromium.executablePath();
      console.log(bin && existsSync(bin) ? 'ok' : 'install-playwright');
    }
  ")

  case "${BROWSER_CHECK}" in
    ok) ;;
    missing-custom:*)
      echo "Error: Configured DITTO_CHROMIUM_PATH does not exist (${BROWSER_CHECK#missing-custom:})." >&2
      exit 1
      ;;
    install-playwright)
      echo "Installing dedicated Playwright Chromium (one-time download)..."
      npx playwright install chromium
      ;;
  esac
}

start_service() {
  ensure_runtime
  stop_service

  PORT=$(resolve_effective_port)
  BIND_HOST=$(resolve_default_host)

  DITTO_DATA_DIR="${DATA_DIR}" \
  DITTO_LOG_FILE="${LOG_FILE}" \
  DITTO_HOST="${BIND_HOST}" \
  nohup node "${ROOT_DIR}/src/main.js" >>"${LOG_FILE}" 2>&1 </dev/null &
  NEW_PID=$!
  echo "${NEW_PID}" > "${PID_FILE}"

  PROBE_HOST="${BIND_HOST}"
  if [ "${PROBE_HOST}" = "0.0.0.0" ] || [ "${PROBE_HOST}" = "::" ]; then
    PROBE_HOST="127.0.0.1"
  fi

  i=0
  while [ "${i}" -lt 30 ]; do
    if ! kill -0 "${NEW_PID}" 2>/dev/null; then
      break
    fi
    HEALTH=$(curl -fsS "http://${PROBE_HOST}:${PORT}/health" 2>/dev/null || true)
    case "${HEALTH}" in
      *'"browserReady":true'*)
        echo "Ditto is running in the background (pid=${NEW_PID})."
        echo "Console & Extension Endpoint: http://${PROBE_HOST}:${PORT}"
        echo "Logs: ${LOG_FILE}"
        return 0
        ;;
    esac
    sleep 1
    i=$((i + 1))
  done

  echo "Error: Ditto did not become ready within 30s. Recent logs (${LOG_FILE}):" >&2
  tail -n 30 "${LOG_FILE}" >&2 || true
  exit 1
}

show_status() {
  PORT=$(resolve_effective_port)
  BIND_HOST=$(resolve_default_host)
  PROBE_HOST="${BIND_HOST}"
  if [ "${PROBE_HOST}" = "0.0.0.0" ] || [ "${PROBE_HOST}" = "::" ]; then
    PROBE_HOST="127.0.0.1"
  fi
  if pid=$(read_running_pid); then
    HEALTH=$(curl -fsS "http://${PROBE_HOST}:${PORT}/health" 2>/dev/null || echo '{"ok":false}')
    echo "Ditto running (pid=${pid}) at http://${PROBE_HOST}:${PORT}"
    echo "${HEALTH}"
  else
    echo "Ditto is not running."
    exit 1
  fi
}

case "${ACTION}" in
  up|start|restart)
    start_service
    ;;
  down|stop)
    stop_service
    ;;
  status)
    show_status
    ;;
  logs)
    tail -n 50 "${LOG_FILE}"
    ;;
  *)
    echo "Usage: sh scripts/local-up.sh [up|down|restart|status|logs]" >&2
    exit 1
    ;;
esac
