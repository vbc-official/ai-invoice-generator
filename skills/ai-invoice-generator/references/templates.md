# Templates & Examples: AI Invoice Generator

## 1. English Example: Commercial Service Invoice (USD)

**Invoice Number**: `INV-2026-0412` | **Issue Date**: `2026-04-12` | **Terms**: `Net 15` | **Due Date**: `2026-04-27`

| From (Seller) | Bill To (Client) |
| :--- | :--- |
| **Apex Digital Studio LLC**<br>Tax ID: `[EIN-XX-XXXXXXX]`<br>120 Market St, Austin, TX<br>billing@apexstudio.example | **Northstar Logistics Inc.**<br>Tax ID: `[Client Tax ID]`<br>450 Harbor Blvd, Seattle, WA<br>ap@northstar.example |

### Itemized Charges

| # | Description | Qty / Unit | Unit Price | Discount | Line Total |
| :---: | :--- | :---: | :---: | :---: | :---: |
| 1 | UX Discovery & Conversion Audit | 1 fixed | \$2,500.00 | \$0.00 | \$2,500.00 |
| 2 | Landing Page Design & Build (6 templates) | 40 hrs | \$120.00 | \$300.00 | \$4,500.00 |
| 3 | HubSpot CRM & GA4 Event Integration | 1 fixed | \$1,000.00 | \$0.00 | \$1,000.00 |

### Financial Summary
- **Gross Subtotal**: \$8,000.00
- **Invoice Discount**: \$0.00
- **Tax (0% - US B2B Service / Exempt)**: \$0.00
- **Less Deposit Paid**: -\$3,200.00
- **Total Balance Due**: **\$4,800.00 USD**

**Payment Instructions**:
- **Bank / ACH / Wire**: `[Bank Name]`, Routing: `[XXXXXXXXX]`, Account: `[XXXXXXXXXXXX]`
- **Payment Reference**: Please include `INV-2026-0412` in the transfer memo.

---

## 2. Ví dụ Tiếng Việt: Hóa đơn dịch vụ thương mại (VND - VAT 8%)

**Số hóa đơn**: `INV-2026-0412-VN` | **Ngày xuất**: `12/04/2026` | **Điều khoản**: `Net 15` | **Hạn thanh toán**: `27/04/2026`

| Bên bán (Nhà cung cấp) | Bên mua (Khách hàng) |
| :--- | :--- |
| **Công ty TNHH Giải pháp Số Minh Anh**<br>MST: `[031XXXXXXX]`<br>Tầng 5, 123 Nguyễn Huệ, Q.1, TP.HCM<br>ketoan@minhanh.example | **Công ty Cổ phần Thương mại Sao Việt**<br>MST: `[010XXXXXXX]`<br>88 Láng Hạ, Đống Đa, Hà Nội<br>finance@saoviet.example |

### Bảng kê chi tiết

| STT | Nội dung hàng hóa / dịch vụ | SL / ĐVT | Đơn giá | Chiết khấu | Thành tiền (VND) |
| :---: | :--- | :---: | :---: | :---: | :---: |
| 1 | Tư vấn & Chuẩn hóa kịch bản AI | 1 gói | 10.000.000 | 0 | 10.000.000 |
| 2 | Triển khai Chatbot đa kênh & CRM | 1 gói | 25.000.000 | 2.000.000 | 23.000.000 |
| 3 | Đào tạo vận hành & Bàn giao | 2 buổi | 2.500.000 | 0 | 5.000.000 |

### Tổng hợp thanh toán
- **Cộng tiền hàng (Chưa VAT)**: 38.000.000 VND
- **Thuế GTGT (VAT 8%)**: 3.040.000 VND
- **Tổng tiền thanh toán**: **41.040.000 VND**
- **Bằng chữ**: *Bốn mươi mốt triệu không trăm bốn mươi nghìn đồng.*

**Thông tin chuyển khoản**:
- **Ngân hàng**: `[Tên Ngân hàng - Chi nhánh]` | **Số tài khoản**: `[XXXXXXXXXXXX]` | **Chủ TK**: `CONG TY TNHH GIAI PHAP SO MINH ANH`
- **Nội dung chuyển khoản**: `Thanh toan INV-2026-0412-VN` (Quét mã VietQR hoặc chuyển khoản nhanh 24/7).

### Print-Ready HTML Snippet (Minimal A4 Layout)
```html
<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><style>
  @page { size: A4; margin: 18mm; }
  body { font-family: Arial, sans-serif; color: #111; font-size: 13px; }
  table { width: 100%; border-collapse: collapse; margin-top: 16px; }
  th, td { border-bottom: 1px solid #ddd; padding: 8px; text-align: left; }
  .right { text-align: right; }
</style></head>
<body><!-- Insert Header, Line-Items Table, and Totals Summary here --></body>
</html>
```
