---
name: ai-invoice-generator
description: "Generate itemized commercial invoices with tax/VAT calculations, payment terms, and print HTML. Tạo bảng kê hóa đơn thương mại chuyên nghiệp với tính thuế tự động và điều khoản thanh toán."
metadata:
  title: "AI Invoice Generator"
  group: "Global Bilingual"
  target_users: "Freelancers, SMEs, Finance / Doanh nghiệp nhỏ, Freelancer"
  menu_categories: ["Business", "Documents"]
  version: "1.0.0"
---

# AI Invoice Generator

Generate accurate, audit-ready itemized commercial invoices with verified line-item arithmetic, discount and VAT/tax calculations (8%, 10%, or custom), multi-currency formatting (VND/USD), payment instructions (Bank, VietQR, SWIFT), and optional print-ready HTML.
Tạo bảng kê hóa đơn thương mại chuẩn xác, kiểm tra chặt chẽ phép tính từng dòng, chiết khấu và thuế VAT (8%, 10% hoặc tùy chỉnh), hỗ trợ đa tiền tệ (VND/USD), hướng dẫn thanh toán (Chuyển khoản, VietQR, SWIFT) và xuất mã HTML sẵn sàng in ấn.

Language Rule / Quy tắc ngôn ngữ: Respond in the user's language (English or Vietnamese) or bilingually when requested.

## Khi nào kích hoạt (When to Use)

Activate this skill when the user asks to:
- Create an itemized commercial invoice, service bill, or proforma invoice for a client.
- Calculate line-item subtotals, line or invoice-level discounts, and VAT/GST/withholding taxes accurately.
- Format multi-currency invoices (e.g., VND with zero decimals, USD/EUR with two decimals) and compute due dates from terms like Net 7, Net 15, or Net 30.
- Generate a clean, print-ready HTML invoice layout alongside a readable Markdown summary.
- Convert rough billing notes or timesheet rows into a formal payment request.

Kích hoạt kỹ năng này khi người dùng muốn:
- Lập hóa đơn thương mại chi tiết, bảng kê thanh toán dịch vụ hoặc hóa đơn chiếu lệ (proforma invoice) gửi khách hàng.
- Tính toán chính xác thành tiền từng hạng mục, chiết khấu theo dòng hoặc tổng đơn và thuế VAT/thuế nhà thầu.
- Định dạng hóa đơn đa tiền tệ (VND không thập phân, USD/EUR 2 chữ số thập phân) và tự động tính hạn thanh toán theo điều khoản (Net 7, Net 15, Net 30).
- Tạo giao diện hóa đơn HTML sẵn sàng in PDF kèm bảng tóm tắt Markdown dễ kiểm tra.
- Chuyển đổi ghi chú công việc hoặc bảng chấm công (timesheet) thành đề nghị thanh toán chuyên nghiệp.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Collect or infer these fields:
- **Seller & Buyer Details (Bên bán & Bên mua)**: Legal/business name, address, tax ID (MST / EIN / VAT ID), contact email.
- **Invoice Metadata (Thông tin hóa đơn)**: Invoice number (default: `INV-YYYYMMDD-001`), issue date (default: today or user-specified date), payment terms (default: `Net 15`).
- **Line Items (Chi tiết hàng hóa / dịch vụ)**: Description, quantity, unit (hours, milestones, pcs), unit price, and optional line discount.
- **Tax & Currency (Thuế & Tiền tệ)**: Currency (`VND`, `USD`, etc.) and tax rate (e.g., `0%`, `8%`, `10%`, or custom; default: `10%` VAT for VN domestic unless specified, `0%` export/US unless specified - label clearly).
- **Payment Channels (Thông tin thanh toán)**: Local bank transfer / VietQR details, or international SWIFT/IBAN/Wise instructions.
- **Output Format (Định dạng đầu ra)**: Markdown invoice + calculation summary (always), plus standalone print-ready HTML when requested or helpful for PDF export.

Use `[Placeholder]` tags for missing tax IDs or bank account numbers; never invent fake bank accounts or tax IDs.

### Multi-Currency & Tax Rules (Quy tắc Đa tiền tệ & Thuế)
- **VND (Vietnamese Dong)**: Format with dot or comma thousands separators consistently (e.g., `10.000.000 VND`), zero decimal places, and include Amount in Words (Bằng chữ) for formal VN invoices.
- **USD / EUR / SGD**: Format with 2 decimal places (e.g., `$1,250.00`), state currency code explicitly in the Total Due line.
- **Tax Order**: Always apply line-item discounts before summing the Gross Subtotal, then apply invoice-level discounts before calculating VAT/GST.
- **Vietnam VAT Note**: Support `8%` (reduced VAT policy), `10%` (standard VAT), or `0%` (export/exempt), and note e-invoice (Hóa đơn điện tử) issuance timing.

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

1. **Invoice Numbering & Due-Date Math (Đánh số hóa đơn & Tính hạn thanh toán)**:
   - Assign or validate sequential invoice ID (e.g., `INV-2026-0412`).
   - Compute exact `Due Date = Issue Date + Terms Days` (e.g., Net 15, Net 30, or "Due on Receipt").

2. **Line-Item Arithmetic & Discount Order (Tính toán từng dòng & Thứ tự chiết khấu)**:
   - For each line: `Line Subtotal = Qty x Unit Price - Line Discount`.
   - Sum all lines to `Gross Subtotal`, then subtract any `Invoice-Level Discount` to get `Taxable Subtotal`.

3. **Tax / VAT & Grand Total Calculation (Tính thuế VAT & Tổng thanh toán)**:
   - Apply tax rate (`8%`, `10%`, or custom) on `Taxable Subtotal` (or per-item if mixed tax rates apply).
   - Format currency properly: VND rounded to nearest integer (`1,500,000 VND`), USD/EUR to 2 decimal places (`$1,500.00`).
   - `Grand Total = Taxable Subtotal + Tax Amount - Withholding/Deposit (if any)`.

4. **Payment Instructions & Legal Notes (Hướng dẫn thanh toán & Lưu ý)**:
   - Include exact transfer reference note (e.g., `Payment for INV-2026-0412`), Bank Name, Account Name, Account Number, and VietQR / SWIFT / Routing codes as applicable.
   - Add late-payment or e-invoice issuance note (e.g., VAT e-invoice issued upon payment confirmation).

5. **Print-Ready HTML Generation (Tạo mã HTML sẵn sàng in ấn - khi cần)**:
   - Provide clean, self-contained HTML with `@media print` CSS, A4/Letter page sizing, crisp table alignment, and zero external dependencies.
   - Ensure long descriptions wrap cleanly and totals never split awkwardly across page breaks.

### Arithmetic Verification Rules (Quy tắc kiểm tra phép tính)
- Recompute every line total independently before summing the Gross Subtotal.
- Double-check discount signs (`-`) and deposit deductions so `Total Due` never overcharges or undercharges.
- If the user provides a tax-inclusive gross amount, back-calculate `Net = Gross / (1 + TaxRate)` and show both Net and Tax lines clearly.
- When multiple currencies appear in notes (e.g., USD contract paid in VND), state the exact exchange rate and source date used.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Deliver the invoice in this structured format:
1. **Invoice Header & Parties (Tiêu đề & Thông tin hai bên)**: Invoice #, Issue Date, Due Date, Status, Seller block, Bill-To block.
2. **Itemized Line-Items Table (Bảng kê chi tiết hạng mục)**: `# | Description | Qty / Unit | Unit Price | Discount | Line Total`.
3. **Financial Summary Box (Bảng tổng hợp tài chính)**: Gross Subtotal, Discount, Taxable Amount, Tax/VAT (rate %), Deposit/Paid, **Total Due**, and Amount in Words (optional/recommended for VND).
4. **Payment Instructions & Terms (Hướng dẫn thanh toán & Điều khoản)**: Bank/VietQR/SWIFT details, transfer memo, and terms.
5. **Print-Ready HTML Block (Mã HTML in PDF)**: Included in a fenced `html` code block when requested or for immediate browser print-to-PDF use.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Verify every calculation and detail before finalizing:
- [ ] Every line item math (`Qty x Unit Price - Discount = Line Total`) is 100% exact.
- [ ] Sum of line totals matches Subtotal, and Tax % applied to Taxable Subtotal matches Total Due.
- [ ] Currency formatting is consistent throughout (integer for VND, 2 decimals for USD/EUR).
- [ ] Issue Date + Payment Terms = exact Due Date.
- [ ] Missing sensitive fields (bank account, Tax ID) use explicit `[Placeholder]` markers rather than fabricated numbers.
- [ ] Transfer memo matches the exact Invoice Number to simplify reconciliation.
- [ ] English and Vietnamese layouts follow [references/templates.md](./references/templates.md).

## Quy chuẩn Kỹ thuật Trình bày Văn bản & Hợp đồng Chuẩn Nhà nước (Nghị định 30/2020/NĐ-CP)

Khi soạn thảo hoặc xuất bản in văn bản hành chính, hợp đồng, hồ sơ thủ tục hành chính, bắt buộc tuân thủ **Phụ lục I Nghị định 30/2020/NĐ-CP**:

| Thành phần kỹ thuật | Quy chuẩn bắt buộc |
| :--- | :--- |
| **Khổ giấy** | Khổ **A4 (210 mm x 297 mm)**, mặc định trình bày theo chiều dài (portrait); chỉ xoay ngang (landscape) khi có bảng, biểu rộng không làm phụ lục riêng. |
| **Định lề trang** | Lề trên: **20-25 mm** - Lề dưới: **20-25 mm** - Lề trái: **30-35 mm** - Lề phải: **15-20 mm**. |
| **Phông chữ & Bảng mã** | Phông **Times New Roman**, bảng mã **Unicode (TCVN 6909:2001)**, chữ **màu đen**. |
| **Cỡ chữ nội dung chính** | Cỡ **13 hoặc 14** (kiểu chữ đứng); lùi đầu dòng đoạn 1 cm hoặc 1,27 cm; khoảng cách đoạn tối thiểu 6 pt; giãn dòng đơn đến 1,5 lines. |
| **Đánh số trang** | Đánh bằng **chữ số Ả Rập** (cỡ 13-14, kiểu chữ đứng), **canh giữa lề trên** và **ẩn số trang 1**. |
| **Thể thức đầu trang** | Quốc hiệu (12-13 pt in hoa đậm) & Tiêu ngữ (13-14 pt đậm, gạch chân liền); Tên cơ quan (12-13 pt in hoa đậm, gạch dưới 1/3-1/2); Số/ký hiệu (13 pt đứng); Địa danh, ngày tháng năm (13-14 pt nghiêng). |

Mẫu HTML/CSS in A4 chuẩn được đính kèm tại `templates/mau-van-ban-a4-nd30.html`.
