# 01: Review độc lập M13 (R9/R10)

**What to build:** Báo cáo review độc lập nhánh `M13-advanced-2d-extension`: chemistry, UI, test của R9 (Zn + CuSO4) và R10 (kim loại + axit). Mỗi finding có vị trí, điều kiện kích hoạt, hậu quả, hành vi mong đợi. Không sửa code.

**Blocked by:** None (can start immediately)

**Status:** Done (limited): không có review độc lập thủ công; kiểm chứng tự động trên cây đã merge: typecheck, 676 test/61 file, build pass. Lint chưa chạy được cục bộ (node_modules/zod thiếu), dựa vào CI. Recheck trình duyệt paint-order vẫn mở.

- [ ] Kết luận pass/fail rõ ràng cho R9 và R10
- [ ] Đối chiếu với docs/ADVANCED_2D_*.md và plans m13-*
- [ ] Báo cáo tách bạch implemented / tested / browser-checked / approved
