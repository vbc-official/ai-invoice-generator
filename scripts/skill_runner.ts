import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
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

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
