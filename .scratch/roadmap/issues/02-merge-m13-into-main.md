# 02: Đưa M13 vào main sau khi giải quyết xung đột

**What to build:** `main` chạy được R9 và R10 trong app sau khi xử lý xung đột với nhánh M13.

**Blocked by:** 01 (Review độc lập M13); cần user cấp phép merge riêng cho hành động này

**Status:** Đang thực hiện qua PR từ nhánh integration/m13-roadmap (merge sạch, không xung đột); hoàn tất khi PR được merge.

- [ ] Xung đột được giải quyết, không mất thay đổi của main (thermometer, water boiling, removal)
- [ ] typecheck, lint, test, build đều pass (ghi lệnh và kết quả thực tế)
- [ ] Kiểm tra trình duyệt R9/R10 và R1–R8 không hồi quy
- [ ] Không force-push; không tự release
