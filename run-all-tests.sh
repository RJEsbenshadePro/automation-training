#!/usr/bin/env bash
#
# Runs every suite in the repo back-to-back - Python first, then TypeScript -
# and prints a single summary at the end. This is the local mirror of what
# .github/workflows/ci.yml does on push.
#
#   ./run-all-tests.sh              # everything
#   ./run-all-tests.sh --python     # Python suites only
#   ./run-all-tests.sh --typescript # TypeScript suites only
#   ./run-all-tests.sh --quick      # skip the browser-driven phases
#
# Phase 3 (Selenium) is not included: it drives a non-headless Firefox and is
# excluded from CI for the same reason. Run it directly if you need it.

set -uo pipefail
cd "$(dirname "$0")"

PYTHON_PHASES=(phase1-python phase2-playwright phase4-api)
TS_PHASES=(phase1-typescript phase2-playwright-ts phase4-api-ts)
BROWSER_PHASES=(phase2-playwright phase2-playwright-ts)

RUN_PYTHON=true
RUN_TS=true
SKIP_BROWSERS=false

for arg in "$@"; do
  case "$arg" in
    --python)     RUN_TS=false ;;
    --typescript) RUN_PYTHON=false ;;
    --quick)      SKIP_BROWSERS=true ;;
    # Prints the header comment block, so help can't drift out of sync with it.
    -h|--help)    awk 'NR>1 && /^#/ {sub(/^# ?/, ""); print; next} NR>1 {exit}' "$0"; exit 0 ;;
    *) echo "Unknown option: $arg (try --help)" >&2; exit 2 ;;
  esac
done

if [ -t 1 ]; then
  BOLD=$'\033[1m'; GREEN=$'\033[32m'; RED=$'\033[31m'; DIM=$'\033[2m'; RESET=$'\033[0m'
else
  BOLD=""; GREEN=""; RED=""; DIM=""; RESET=""
fi

RESULTS=()
FAILED=0

is_browser_phase() {
  local p
  for p in "${BROWSER_PHASES[@]}"; do [ "$p" = "$1" ] && return 0; done
  return 1
}

record() { # phase, status, note
  RESULTS+=("$1|$2|$3")
  [ "$2" = "FAIL" ] && FAILED=1
  return 0
}

banner() { printf '\n%s==> %s%s\n' "$BOLD" "$1" "$RESET"; }

# --- Python ------------------------------------------------------------------
if $RUN_PYTHON; then
  if ! command -v pytest >/dev/null 2>&1; then
    banner "Python suites"
    echo "${RED}pytest not found.${RESET} Activate your virtualenv first:"
    echo "  python -m venv .venv && source .venv/bin/activate"
    echo "  pip install -r requirements.txt"
    for p in "${PYTHON_PHASES[@]}"; do record "$p" "SKIP" "pytest unavailable"; done
  else
    for phase in "${PYTHON_PHASES[@]}"; do
      if $SKIP_BROWSERS && is_browser_phase "$phase"; then
        record "$phase" "SKIP" "--quick"
        continue
      fi
      banner "Python: $phase"
      if (cd "$phase" && pytest -q); then
        record "$phase" "PASS" ""
      else
        record "$phase" "FAIL" "see output above"
      fi
    done
  fi
fi

# --- TypeScript --------------------------------------------------------------
if $RUN_TS; then
  if ! command -v npm >/dev/null 2>&1; then
    banner "TypeScript suites"
    echo "${RED}npm not found.${RESET} Install Node 22+ and re-run."
    for p in "${TS_PHASES[@]}"; do record "$p" "SKIP" "npm unavailable"; done
  else
    for phase in "${TS_PHASES[@]}"; do
      if $SKIP_BROWSERS && is_browser_phase "$phase"; then
        record "$phase" "SKIP" "--quick"
        continue
      fi
      banner "TypeScript: $phase"

      if [ ! -d "$phase/node_modules" ]; then
        echo "${DIM}node_modules missing - running npm ci${RESET}"
        if ! (cd "$phase" && npm ci --no-fund --no-audit); then
          record "$phase" "FAIL" "npm ci failed"
          continue
        fi
      fi

      if ! (cd "$phase" && npm run --silent typecheck); then
        record "$phase" "FAIL" "typecheck"
        continue
      fi

      if (cd "$phase" && npm test --silent); then
        record "$phase" "PASS" ""
      else
        record "$phase" "FAIL" "see output above"
      fi
    done
  fi
fi

# --- Summary -----------------------------------------------------------------
printf '\n%s%s%s\n' "$BOLD" "──────── Summary ────────" "$RESET"
for row in "${RESULTS[@]}"; do
  IFS='|' read -r phase status note <<<"$row"
  case "$status" in
    PASS) printf '  %sPASS%s  %-22s %s\n' "$GREEN" "$RESET" "$phase" "$note" ;;
    FAIL) printf '  %sFAIL%s  %-22s %s\n' "$RED"   "$RESET" "$phase" "$note" ;;
    *)    printf '  %sSKIP%s  %-22s %s\n' "$DIM"   "$RESET" "$phase" "$note" ;;
  esac
done
echo

if [ "$FAILED" -ne 0 ]; then
  echo "${RED}${BOLD}Some suites failed.${RESET}"
  exit 1
fi
echo "${GREEN}${BOLD}All suites passed.${RESET}"
