#!/usr/bin/env bash
set -euo pipefail

# Quick PA rule scanner.
# Usage:
#   check_pa_rules.sh [project_root]
# Example:
#   check_pa_rules.sh /Users/luke/Desktop/02-Dev/PA-CODE-UI/pa-omni-ui

ROOT="${1:-$(pwd)}"
SRC_DIR="$ROOT/src"
PAGES_DIR="$SRC_DIR/pages"
PUBLIC_ASSETS="$ROOT/public/assets"
ROUTE_INDEX="$PAGES_DIR/index.tsx"
ROUTE_LAYOUT="$PAGES_DIR/layout.tsx"
I18N_DIR="$SRC_DIR/i18n"
REQUIRED_LOCALES=("zh-CN" "en-US" "zh-HK" "ja-JP" "fr-FR" "es-ES")

if [[ ! -d "$ROOT" ]]; then
  echo "ERROR: project root not found: $ROOT"
  exit 1
fi

HAS_RG=0
if command -v rg >/dev/null 2>&1; then
  HAS_RG=1
fi

total_checks=0
total_issues=0

print_header() {
  echo
  echo "== $1 =="
}

issue() {
  local level="$1"
  local msg="$2"
  local loc="${3:-}"
  if [[ "$level" == "ERROR" || "$level" == "WARN" ]]; then
    total_issues=$((total_issues + 1))
  fi
  if [[ -n "$loc" ]]; then
    echo "[$level] $msg :: $loc"
  else
    echo "[$level] $msg"
  fi
}

search_quiet() {
  local pattern="$1"
  local file="$2"
  if [[ "$HAS_RG" -eq 1 ]]; then
    rg -q "$pattern" "$file"
  else
    grep -qE "$pattern" "$file"
  fi
}

search_lines() {
  local pattern="$1"
  shift
  if [[ "$HAS_RG" -eq 1 ]]; then
    rg -n "$pattern" "$@" || true
  else
    grep -RInE "$pattern" "$@" 2>/dev/null || true
  fi
}

check_exists() {
  local p="$1"
  local name="$2"
  total_checks=$((total_checks + 1))
  if [[ ! -e "$p" ]]; then
    issue "ERROR" "missing required path: $name" "$p"
  fi
}

check_page_structure() {
  print_header "Page Structure and Naming"
  total_checks=$((total_checks + 1))
  if [[ ! -d "$PAGES_DIR" ]]; then
    issue "ERROR" "src/pages not found" "$PAGES_DIR"
    return
  fi

  while IFS= read -r -d '' dir; do
    local rel="${dir#"$PAGES_DIR"/}"
    local base
    base="$(basename "$dir")"
    local has_index_tsx=0
    local has_index_less=0

    [[ -f "$dir/index.tsx" ]] && has_index_tsx=1
    [[ -f "$dir/index.module.less" ]] && has_index_less=1

    # Only enforce page checks on directories that look like page folders.
    if [[ "$has_index_tsx" -eq 0 && "$has_index_less" -eq 0 ]]; then
      continue
    fi

    if [[ ! "$base" =~ ^[a-z0-9-]+$ ]]; then
      issue "WARN" "page directory should be kebab-case" "$rel"
    fi

    if [[ "$has_index_tsx" -eq 0 ]]; then
      issue "WARN" "page directory missing index.tsx" "$rel"
    fi

    if [[ "$has_index_tsx" -eq 1 && "$has_index_less" -eq 0 && "$base" != "components" ]]; then
      issue "WARN" "page directory missing index.module.less" "$rel"
    fi
  done < <(find "$PAGES_DIR" -mindepth 1 -type d -print0)
}

check_style_import_rule() {
  print_header "TSX Style Import Rule"
  total_checks=$((total_checks + 1))
  if [[ ! -d "$SRC_DIR" ]]; then 
    issue "ERROR" "src not found" "$SRC_DIR"
    return
  fi

  while IFS= read -r -d '' tsx; do
    local dir
    dir="$(dirname "$tsx")"
    local mod_less="$dir/index.module.less"
    if [[ -f "$mod_less" ]]; then
      if ! search_quiet "import\\s+s\\s+from\\s+['\"]\\./index\\.module\\.less['\"]" "$tsx"; then
        issue "WARN" "index.module.less exists but missing 'import s from ./index.module.less'" "$tsx"
      fi
    fi
  done < <(find "$SRC_DIR" -type f -name "index.tsx" -print0)
}

check_module_less_class_naming() {
  print_header "CSS Module Class Naming"
  total_checks=$((total_checks + 1))
  if [[ ! -d "$SRC_DIR" ]]; then
    issue "ERROR" "src not found" "$SRC_DIR"
    return
  fi

  while IFS= read -r -d '' less; do
    # Flag kebab-case classes in module less, preference is camelCase.
    while IFS= read -r line; do
      issue "WARN" "kebab-case top-level class in *.module.less (prefer camelCase)" "$less:$line"
    done < <(search_lines "^[[:space:]]*\\.[a-z0-9]+-[a-z0-9-]+[[:space:]]*\\{" "$less")
  done < <(find "$SRC_DIR" -type f -name "*.module.less" -print0)
}

check_asset_naming() {
  print_header "Static Asset Naming"
  total_checks=$((total_checks + 1))
  if [[ ! -d "$PUBLIC_ASSETS" ]]; then
    issue "WARN" "public/assets not found; skip asset naming checks" "$PUBLIC_ASSETS"
    return
  fi

  while IFS= read -r -d '' f; do
    local name
    name="$(basename "$f")"
    if [[ ! "$name" =~ ^[a-z0-9-]+\.[a-z0-9]+$ ]]; then
      issue "WARN" "asset filename should be lowercase kebab-case" "$f"
    fi
  done < <(find "$PUBLIC_ASSETS" -type f -print0)
}

check_token_hardcode_smells() {
  print_header "Design Token Smells"
  total_checks=$((total_checks + 1))
  if [[ ! -d "$SRC_DIR" ]]; then
    issue "ERROR" "src not found" "$SRC_DIR"
    return
  fi

  local color_hits=0
  local px_hits=0
  while IFS= read -r -d '' less; do
    while IFS= read -r line; do
      if [[ "$color_hits" -ge 60 ]]; then
        continue
      fi
      issue "INFO" "hardcoded color in less (prefer token var(--...))" "$line"
      color_hits=$((color_hits + 1))
    done < <(search_lines "#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})" "$less")

    while IFS= read -r line; do
      if [[ "$px_hits" -ge 60 ]]; then
        continue
      fi
      issue "INFO" "hardcoded px in less (prefer token var(--...))" "$line"
      px_hits=$((px_hits + 1))
    done < <(search_lines "(^|[^a-zA-Z0-9-])[1-9][0-9]*px" "$less")
  done < <(find "$SRC_DIR" -type f -name "*.less" -print0)

  if [[ "$color_hits" -ge 60 || "$px_hits" -ge 60 ]]; then
    issue "INFO" "token smell output truncated; use targeted scan for full list"
  fi
}

check_route_registration() {
  print_header "Route Registration Hints"
  total_checks=$((total_checks + 1))
  local route_source=""
  if [[ -f "$ROUTE_LAYOUT" ]]; then
    route_source="$ROUTE_LAYOUT"
  elif [[ -f "$ROUTE_INDEX" ]]; then
    route_source="$ROUTE_INDEX"
  else
    issue "WARN" "route source not found; skip route registration check" "$PAGES_DIR/{layout.tsx,index.tsx}"
    return
  fi

  while IFS= read -r -d '' page_index; do
    local rel_dir="${page_index#"$PAGES_DIR"/}"
    rel_dir="${rel_dir%/index.tsx}"
    if [[ "$rel_dir" == "index.tsx" || -z "$rel_dir" ]]; then
      continue
    fi
    local route="/$rel_dir"
    route="${route//\/index/}"
    if ! search_quiet "path:\\s*['\"]${route}['\"]" "$route_source"; then
      issue "WARN" "page exists but route not found in route source" "$route"
    fi
  done < <(find "$PAGES_DIR" -type f -name "index.tsx" ! -path "$ROUTE_INDEX" -print0)
}

check_i18n_hardcoded_text() {
  print_header "i18n Hardcoded Text Hints"
  total_checks=$((total_checks + 1))
  if [[ ! -d "$PAGES_DIR" ]]; then
    issue "ERROR" "src/pages not found" "$PAGES_DIR"
    return
  fi

  # Heuristic: detect direct Chinese literals in TSX pages.
  if [[ "$HAS_RG" -eq 1 ]]; then
    local i18n_hits=0
    while IFS= read -r line; do
      if [[ "$i18n_hits" -ge 80 ]]; then
        continue
      fi
      issue "INFO" "possible hardcoded UI text in page TSX string (consider i18n key)" "$line"
      i18n_hits=$((i18n_hits + 1))
    done < <(rg -n --pcre2 --glob "**/*.tsx" "(['\"])(?:\\\\.|(?!\\1).)*[\\x{4e00}-\\x{9fa5}](?:\\\\.|(?!\\1).)*\\1" "$PAGES_DIR" || true)
    if [[ "$i18n_hits" -ge 80 ]]; then
      issue "INFO" "hardcoded text output truncated; use targeted scan for full list"
    fi
  else
    issue "INFO" "rg unavailable; skip unicode hardcoded-text check" "$PAGES_DIR"
  fi
}

check_i18n_locale_coverage() {
  print_header "i18n Locale Coverage"
  total_checks=$((total_checks + 1))
  if [[ ! -d "$I18N_DIR" ]]; then
    issue "ERROR" "src/i18n not found" "$I18N_DIR"
    return
  fi

  for locale in "${REQUIRED_LOCALES[@]}"; do
    if [[ ! -d "$I18N_DIR/$locale" ]]; then
      issue "ERROR" "required locale directory missing" "$I18N_DIR/$locale"
    fi
  done
}

check_i18n_namespace_parity() {
  print_header "i18n Namespace Parity (vs zh-CN)"
  total_checks=$((total_checks + 1))
  if [[ ! -d "$I18N_DIR/zh-CN" ]]; then
    issue "WARN" "zh-CN baseline locale missing; skip namespace parity check" "$I18N_DIR/zh-CN"
    return
  fi

  local baseline
  baseline="$(mktemp)"
  (cd "$I18N_DIR/zh-CN" && find . -type f -name "*.ts" | sort) >"$baseline"

  for locale in "${REQUIRED_LOCALES[@]}"; do
    if [[ "$locale" == "zh-CN" || ! -d "$I18N_DIR/$locale" ]]; then
      continue
    fi

    local current
    current="$(mktemp)"
    (cd "$I18N_DIR/$locale" && find . -type f -name "*.ts" | sort) >"$current"

    while IFS= read -r missing; do
      [[ -z "$missing" ]] && continue
      issue "ERROR" "missing i18n namespace file in locale $locale" "$I18N_DIR/$locale/${missing#./}"
    done < <(comm -23 "$baseline" "$current" || true)

    rm -f "$current"
  done

  rm -f "$baseline"
}

check_localhost_asset_refs() {
  print_header "Asset URL Stability"
  total_checks=$((total_checks + 1))
  if [[ ! -d "$ROOT/public" ]]; then
    issue "WARN" "public directory not found; skip asset URL stability check" "$ROOT/public"
    return
  fi

  while IFS= read -r -d '' file; do
    while IFS= read -r line; do
      issue "ERROR" "localhost/loopback resource reference found (must localize to project assets)" "$line"
    done < <(search_lines "(localhost|127\\.0\\.0\\.1)" "$file")
  done < <(find "$PAGES_DIR" "$SRC_DIR/components" "$PUBLIC_ASSETS" -type f \( -name "*.ts" -o -name "*.tsx" -o -name "*.js" -o -name "*.jsx" -o -name "*.less" -o -name "*.css" -o -name "*.scss" -o -name "*.svg" \) -print0 2>/dev/null)
}

check_svg_external_subref() {
  print_header "SVG External Sub-reference"
  total_checks=$((total_checks + 1))
  if [[ ! -d "$PUBLIC_ASSETS" ]]; then
    issue "WARN" "public/assets not found; skip SVG sub-reference check" "$PUBLIC_ASSETS"
    return
  fi

  while IFS= read -r -d '' svg; do
    while IFS= read -r line; do
      issue "WARN" "svg contains external href; key UI assets should be self-contained" "$line"
    done < <(search_lines "href=\\\"(\\./|\\.\\./|/|https?://)[^\\\"]+\\\"" "$svg")
  done < <(find "$PUBLIC_ASSETS" -type f -name "*.svg" -print0)
}

check_meeting_nav_unification_hints() {
  print_header "Meeting Nav Unification Hints"
  total_checks=$((total_checks + 1))
  if [[ ! -d "$PAGES_DIR/meeting" ]]; then
    return
  fi

  while IFS= read -r -d '' page; do
    if ! search_quiet "MeetingNav" "$page"; then
      issue "WARN" "meeting page does not reference MeetingNav; confirm nav is unified" "$page"
    fi
  done < <(find "$PAGES_DIR/meeting" -type f -name "index.tsx" -print0)
}

check_single_screen_scroll_contract() {
  print_header "Single-screen Scroll Contract"
  total_checks=$((total_checks + 1))
  if [[ ! -f "$PAGES_DIR/layout.tsx" ]]; then
    issue "WARN" "layout.tsx not found; skip allowScroll contract check" "$PAGES_DIR/layout.tsx"
    return
  fi

  local routes_file
  routes_file="$(mktemp)"
  search_lines "path:\\s*'/.+'|allowScroll:\\s*false" "$PAGES_DIR/layout.tsx" >"$routes_file"

  local current_path=""
  while IFS= read -r line; do
    if [[ "$line" =~ path:[[:space:]]*\'([^\']+)\' ]]; then
      current_path="${BASH_REMATCH[1]}"
      continue
    fi
    if [[ "$line" =~ allowScroll:[[:space:]]*false ]] && [[ -n "$current_path" ]]; then
      local page_less="$PAGES_DIR${current_path}/index.module.less"
      if [[ -f "$page_less" ]]; then
        if ! search_quiet "overflow\\s*:\\s*hidden|height\\s*:\\s*100vh|min-height\\s*:\\s*100vh" "$page_less"; then
          issue "INFO" "allowScroll=false route should verify page-level non-scroll css (overflow/100vh)" "$page_less"
        fi
      else
        issue "INFO" "allowScroll=false route missing index.module.less; verify non-scroll behavior manually" "$PAGES_DIR${current_path}"
      fi
      current_path=""
    fi
  done <"$routes_file"

  rm -f "$routes_file"
}

check_mobile_preview_system_bar_hints() {
  print_header "Mobile Preview System Bar Hints"
  total_checks=$((total_checks + 1))
  if [[ ! -d "$PAGES_DIR" ]]; then
    issue "ERROR" "src/pages not found" "$PAGES_DIR"
    return
  fi

  while IFS= read -r -d '' tsx; do
    while IFS= read -r line; do
      issue "INFO" "page imports StatusBar; confirm it is not duplicating workbench preview system bar" "$line"
    done < <(search_lines "import\\s+StatusBar\\s+from\\s+['\"].*StatusBar['\"]" "$tsx")

    while IFS= read -r line; do
      issue "INFO" "page imports HomeIndicator; confirm it is not duplicating workbench preview system bar" "$line"
    done < <(search_lines "import\\s+HomeIndicator\\s+from\\s+['\"].*HomeIndicator['\"]" "$tsx")
  done < <(find "$PAGES_DIR" -type f -name "*.tsx" -print0)

  if [[ -f "$PAGES_DIR/layout.tsx" ]]; then
    while IFS= read -r line; do
      issue "INFO" "route uses previewBackground; confirm top system bar area needs preview-layer background continuity" "$line"
    done < <(search_lines "previewBackground\\s*:" "$PAGES_DIR/layout.tsx")
  fi
}

main() {
  echo "PA quick rule scan"
  echo "Project root: $ROOT"

  check_exists "$ROOT" "project root"
  check_exists "$SRC_DIR" "src directory"

  check_page_structure
  check_style_import_rule
  check_module_less_class_naming
  check_asset_naming
  check_token_hardcode_smells
  check_route_registration
  check_i18n_hardcoded_text
  check_i18n_locale_coverage
  check_i18n_namespace_parity
  check_localhost_asset_refs
  check_svg_external_subref
  check_meeting_nav_unification_hints
  check_single_screen_scroll_contract
  check_mobile_preview_system_bar_hints

  echo
  echo "Checks run: $total_checks"
  echo "Findings:  $total_issues"
  if [[ "$total_issues" -eq 0 ]]; then
    echo "Result: PASS (no issues found by heuristic checks)"
    exit 0
  fi

  echo "Result: REVIEW NEEDED"
  echo "Note: this script is heuristic and may report false positives."
  exit 1
}

main "$@"
