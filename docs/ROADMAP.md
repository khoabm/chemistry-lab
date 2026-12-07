# Web Chemistry Lab — Roadmap Map (wayfinder, bản nháp)

> Bản đồ lộ trình dạng local-markdown (repo chưa cấu hình issue tracker; chưa tạo GitHub issue nào). Tổng hợp ngày 2026-12-07 từ `docs/MILESTONES.md`, `plans/*.md`, các doc đặc tả và nhánh remote. **Không phải phê duyệt phạm vi**: mọi bước tiếp theo cần user duyệt (xem `AGENTS.md`, `docs/MILESTONES.md`).

## Cập nhật 2026-12-07

Tiến độ thực thi ticket (xem `.scratch/roadmap/issues/`): 01–03 và 05 đã làm trên nhánh `integration/m13-roadmap` (M13 R9/R10 gộp vào main qua PR; đồng bộ tài liệu; danh sách thuật ngữ). 06 đã đổi yêu cầu: bản dịch tiếng Việt do Claude soạn, bỏ qua phản hồi giáo viên (chưa được duyệt). 04 và 07 là quyết định của user, chưa thực hiện. 08 QA trình duyệt: xem báo cáo ticket.

## Destination (đề xuất, cần user xác nhận)

Một bản phát hành giảng dạy ổn định trên `main` gồm: MVP R1–R8 + nhiệt kế/nước sôi/Dropper/mount (đã có), cộng các hiện tượng 2D nâng cao đã chọn (R9/R10), và nội dung tiếng Việt đã được giáo viên/SGK duyệt. Mỗi bước vẫn là quyết định được duyệt riêng, không tự nâng milestone.

## Notes

- Tiếng Việt ngắn gọn; giữ nguyên ID/công thức. Kiến trúc: Presentation → State → Simulation → Domain; không thêm dependency/state manager.
- Trạng thái "đã làm / đã test / đã duyệt / đã merge" phải báo tách bạch.
- Milestone label ≠ tên nhánh Git.

## Tiến độ hiện có (đã tổng hợp)

| Hạng mục | Nguồn | Trạng thái |
| --- | --- | --- |
| M0–M6 nền tảng, mix R1–R6, hiển thị, đèn cồn, heat R7–R8 | MILESTONES, plans m0–m6 | Hoàn tất, MVP feature-complete sau M6 |
| M7 Teaching UX, M8 Polish | plans m7, m8 | Hoàn tất (trên `main`) |
| M9 Reaction Dynamics + Replay | plans m9 | Hoàn tất (CI: 311 test) |
| M10 Localization EN/VI | plans m10-*, LOCALIZATION | Hoàn tất phần hạ tầng; **nội dung hoá học tiếng Việt còn chờ duyệt giáo viên/SGK** |
| M11 Dropper + render polish (mount-only heating) | plans m11-*, M11_CLOSEOUT | Hoàn tất; là mốc đánh số cuối cùng được ghi nhận |
| Thermometer B+ (+ observation/Replay) | plans/thermometer-bplus | Đã merge `main` (PR #3, #5); mô hình danh nghĩa, **chưa có cổng khoa học/giáo viên/release** |
| Remove equipment/material | plans/feature-equipment-material-removal | Đã merge (PR #4) |
| Water Boiling V1 | plans/feature-water-boiling | Đã merge (PR #6); giới hạn: không có bay hơi/nhiệt hoá hơi/hỗn hợp |
| Tooling Codex (benchmark, ngữ cảnh) | docs/CODEX_CONTEXT_BENCHMARK | Đã merge (PR #7) |
| **M13 R9 (Zn + CuSO4) / R10 (kim loại + axit)** | nhánh `origin/M13`, `origin/M13-advanced-2d-extension` (docs/ADVANCED_2D_*.md, plans m13-*) | **Chưa merge `main`**; MILESTONES trên `main` không nhắc tới. Đã QA cục bộ; chờ review độc lập + cấp phép merge. C1 (hoà tan) và C2 (ngưng tụ R8) bị hoãn |
| `origin/tooling/codex-browser-qa` | git | Chưa rõ trạng thái/merge |

Lưu ý lệch tài liệu: `main` ghi M11 là mốc cuối và không có M12; M13 tồn tại chỉ trên nhánh. Plans thermometer/water-boiling mang nhiều đoạn lịch sử ("chưa merge") đã lỗi thời so với Git.

## Decisions so far

- M11 là mốc đánh số cuối cùng; không tự nâng (MILESTONES).
- Heat chỉ khi mount + đèn sáng; overlap hình học không còn là nguồn nhiệt (render polish).
- Nhiệt kế B+/nước sôi là mô hình giáo dục danh nghĩa, không phải mô phỏng hiệu chuẩn; nước sôi không phải R9, không Replay.
- Chất phản ứng dư/giới hạn, tiêu thụ chất, chuỗi phản ứng: **hoãn**, chờ tham vấn giáo viên (LOCALIZATION §14).
- M13: B2 R10-only được duyệt; C1 và C2 hoãn riêng (plans m13-advanced-2d-extension).

## Frontier — ticket đề xuất (mỗi cái = một quyết định, ~1 phiên)

1. **[grilling] Tình trạng M13/R9/R10 và cách đưa vào `main`** — review độc lập cuối, xử lý xung đột với `main` (đã có 17 commit lệch, có commit "fix: merge conflict"), có chấp nhận merge không? *Mở khoá mọi thứ sau.*
2. **[task] Đồng bộ tài liệu với Git** — làm rõ nhánh `tooling/codex-browser-qa`, đánh dấu phần lịch sử lỗi thời của các plan, ghi M12 bị bỏ qua hay không. (Chỉ docs, cần cấp phép.)
3. **[grilling] Đánh số milestone tiếp theo** — M12 có tồn tại không? M13 có là mốc kế tiếp sau M11 không? Xác nhận mốc nào user phê duyệt.
4. **[research/task, HITL] Duyệt thuật ngữ & văn bản hoá học tiếng Việt với giáo viên/SGK** — 11 chất, R1–R8(+R9/R10), hiệu ứng, chú thích (danh sách ở LOCALIZATION). Cần người thật quyết định.
5. **[grilling] Cổng khoa học/giáo viên cho mô hình nhiệt** — Thermometer B+ và nước sôi có được nâng từ "danh nghĩa" lên "đã duyệt giảng dạy" không, và điều kiện release.
6. **[task] Xác nhận QA đa trình duyệt/thiết bị** — chưa có thiết bị cảm ứng thật, screen reader, reduced-motion emulation (nhiều plan ghi giới hạn này); gồm Playwright nếu cần.

## Not yet specified (sương mù)

- Chất dư/giới hạn, tiêu thụ chất, sản phẩm dùng lại/chuỗi phản ứng (phụ thuộc kết quả tham vấn giáo viên; mở khoá sau ticket 4).
- C1 hoà tan vật lý và C2 ngưng tụ R8 (sau khi M13 vào `main`).
- Thêm chất/thiết bị/phản ứng mới sau R10 (phụ thuộc phạm vi sản phẩm mà user chọn).
- Release/deploy và hosting (frontend-only; chưa có quyết định).
- Polish còn hoãn: nhấn mạnh Dropper đã nạp, slosh/tilt chất lỏng, va chạm thiết bị/focus overlap, âm thanh.

## Out of scope

- 3D, mô phỏng chất lỏng/va chạm, động học/định lượng thật (mol, mL, g), backend/tài khoản/lưu trữ, hệ quản lý bài học, dịch máy làm nội dung hoá học chính thức.
