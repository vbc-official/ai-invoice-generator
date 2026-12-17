#!/usr/bin/env bash
set -euo pipefail

SKILL_SLUG="ai-invoice-generator"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

case "${1:---info}" in
  --info)
    printf 'Skill: %s\n' "${SKILL_SLUG}"
  printf '%s\n' "1. Create an itemized commercial invoice, service bill, or proforma invoice for a client"
  printf '%s\n' "2. Calculate line-item subtotals, line or invoice-level discounts, and VAT/GST/withholding taxes accurately"
  printf '%s\n' "3. Format multi-currency invoices (e.g., VND with zero decimals, USD/EUR with two decimals) and compute due dates from terms like Net 7, Net 15, or Net 30"
    ;;
  --template)
    python "${SCRIPT_DIR}/run_skill.py" --template "${2:-input-template.json}"
    ;;
  --validate)
    python "${SCRIPT_DIR}/run_skill.py" --validate "${2:?Missing JSON file}"
    ;;
  *)
    echo "Usage: bash scripts/quickstart.sh [--info | --template FILE | --validate FILE]"
    exit 1
    ;;
esac
