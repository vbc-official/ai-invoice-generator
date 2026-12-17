#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
  "slug": "ai-invoice-generator",
  "title": "AI Invoice Generator - Generate itemized commercial invoices with tax/VAT calculations, payment terms, and print HTML | Tạo bảng kê hóa đơn thương mại chuyên nghiệp với tính thuế tự động và điều khoản thanh toán",
  "description": "Generate itemized commercial invoices with tax/VAT calculations, payment terms, and print HTML. Tạo bảng kê hóa đơn thương mại chuyên nghiệp với tính thuế tự động và điều khoản thanh toán. Target: Freelancers, SMEs, Finance / Doanh nghiệp nhỏ, Freelancer.",
  "prompts": [
    "Create an itemized commercial invoice, service bill, or proforma invoice for a client",
    "Calculate line-item subtotals, line or invoice-level discounts, and VAT/GST/withholding taxes accurately",
    "Format multi-currency invoices (e.g., VND with zero decimals, USD/EUR with two decimals) and compute due dates from terms like Net 7, Net 15, or Net 30"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
