# 09: Nghiệm thu giao diện phản ứng 2D (review + report, chưa sửa)

**What to build:** Báo cáo nghiệm thu giao diện 2D hiện có của các hiện tượng hoá học trong app (bọt khí, sôi, cháy/nổ, đổi màu, kết tủa), đối chiếu với điều kiện và hiện tượng của PTHH theo kiến thức và SGK hoá học phổ thông ở Việt Nam, và đánh giá chất lượng trình bày (đẹp, giống phòng lab online, phục vụ học tập/giảng dạy). Chỉ review và báo cáo; **không sửa code** trong ticket này.

**Blocked by:** None (04 đã quyết định; làm trên `main` sau khi M13 được merge).

**Status:** report delivered (2026-12-07): docs/reviews/2d-reaction-ui-review-2026-12-07.md. Không sửa code. Phần chưa kiểm chứng được liệt kê trong báo cáo.

## Phạm vi
- R1–R10 và Water Boiling V1 (sôi vật lý, không phải phản ứng). Cả Beaker và Test tube; bench, close-up và Enlarged View/Replay; EN và VI; desktop 1440×960, 390×844, 844×390.
- Ghi nhận khoảng trống: hiện tượng cháy/nổ chưa có phản ứng đăng ký nào.

## Phương pháp (không chỉ test tự động và đọc source)
- Đọc đặc tả (docs/CHEMISTRY.md, REACTION_DYNAMICS.md, ADVANCED_2D_*.md, UI_UX.md) và định nghĩa phản ứng/hiệu ứng.
- Chạy bộ test hiện có làm nền.
- QA trình duyệt bằng Playwright trên app thật (Chrome), chụp ảnh và đo giá trị tính toán (màu, số hạt bọt, animation) từng giai đoạn ban đầu/đang diễn ra/kết thúc.
- Bảng đối chiếu từng PTHH: điều kiện, hiện tượng kỳ vọng (SGK), hiện tượng app hiển thị, kết luận (đạt / cần chỉnh / thiếu), mức ưu tiên.
- Đánh giá giao diện: thẩm mỹ, độ giống phòng lab, độ rõ cho dạy/học, đáp ứng responsive, reduced-motion, khả năng truy cập.

## Acceptance criteria
- [x] Báo cáo ở docs/reviews/ có bảng đối chiếu R1–R10 + nước sôi, ảnh chứng cứ trong .agent-artifacts/2d-review/
- [x] Mỗi finding có vị trí, điều kiện tái hiện, tác động, hành vi mong đợi theo SGK
- [x] Tách bạch: đã kiểm chứng bằng trình duyệt / chỉ đọc source / chưa kiểm chứng được
- [x] Danh sách đề xuất ưu tiên cho nhánh sửa tiếp theo (chưa thực hiện)
