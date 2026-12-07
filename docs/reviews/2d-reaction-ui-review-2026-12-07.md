# Báo cáo nghiệm thu giao diện phản ứng 2D — 2026-12-07

**Phạm vi:** review và báo cáo, **chưa sửa code**. Nguồn: ticket `.scratch/roadmap/issues/09-2d-reaction-ui-acceptance-review.md`. Cây kiểm tra: `main` tại `9d7e0e5` (đã gồm M13 R9/R10).
**Mục tiêu người dùng:** giao diện thật đẹp như một phòng lab online; trải nghiệm học tập/giảng dạy là chính; hiện tượng phải khớp điều kiện PTHH theo kiến thức/SGK Việt Nam.

## 1. Phương pháp và bằng chứng

| Lớp kiểm chứng | Thực hiện | Kết quả |
| --- | --- | --- |
| Test tự động | `npm test` | 676 test / 61 file pass (cục bộ, và CI của PR #8) |
| Typecheck / lint / build | cục bộ trong bản clone sạch + CI | pass (không cảnh báo) |
| Browser QA (Playwright, Chrome 158 headless, app thật qua Vite) | Beaker và Test tube; R1–R6, R9, R10 (Mix), R7, R8, nước (Heat); chụp trước/sau + 4–8 mốc thời gian; Enlarged View/Replay | Có ảnh và số liệu DOM |
| Responsive | 1440×960, 390×844, 844×390 | Một phần (R5, R9, R10) |
| Ngôn ngữ | EN đầy đủ; VI cho Enlarged View R5 và R9 | Một phần |
| Reduced-motion | R5 chạy với `reducedMotion: reduce` | Đã chụp, **chưa phân tích chi tiết** |

Ảnh và JSON nằm ở `.agent-artifacts/2d-review/` (không theo dõi bởi Git): `sheet-<R>-en-desk.png` (Mix), `sheet-<R>-heat-en.png` (Heat), `dlg-*` (Enlarged View), `*-report*.json`. Driver script ở scratchpad của phiên (ngoài repo). Console: mọi lần chạy chỉ có **1 lỗi 404 `/favicon.ico`**, không có lỗi JavaScript.

## 2. Đối chiếu từng phản ứng với PTHH/SGK

Kỳ vọng SGK dựa trên kiến thức hoá học phổ thông Việt Nam, **chưa đối chiếu trực tiếp văn bản SGK** (chưa có tài liệu SGK trong tay).

| ID | PTHH | Điều kiện | Hiện tượng kỳ vọng | App hiển thị (quan sát bằng trình duyệt) | Kết luận |
| --- | --- | --- | --- | --- | --- |
| R1 | AgNO₃ + NaCl → AgCl↓ + NaNO₃ | Trộn dung dịch | Kết tủa trắng (vón cục) | Đám mây trắng rồi lắng thành lớp trắng; dung dịch trên trong | Đúng; tương phản kém (xem F3) |
| R2 | CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄ | Trộn dung dịch | Kết tủa xanh lam dạng keo | Kết tủa xanh lam, dung dịch phía trên trở nên trong | Đúng màu; dạng hạt tròn, không giống keo (F3) |
| R3 | FeCl₃ + 3NaOH → Fe(OH)₃↓ + 3NaCl | Trộn dung dịch | Kết tủa nâu đỏ | Dung dịch vàng nâu → kết tủa nâu đỏ, dung dịch trong | Đúng (F3) |
| R4 | CaCl₂ + Na₂CO₃ → CaCO₃↓ + 2NaCl | Trộn dung dịch | Kết tủa trắng | Giống hệt R1 về hình ảnh | Đúng; không phân biệt được với R1 (F3) |
| R5 | HCl + NaHCO₃ → NaCl + H₂O + CO₂↑ | Trộn (chất rắn + axit) | Sủi bọt khí mạnh, chất rắn tan | Chất rắn biến mất, khoảng 6–9 bọt nhỏ trong ~8 s rồi kết thúc | Đúng loại hiện tượng; mức "mạnh" bị thể hiện yếu (F4) |
| R6 | HCl + NaOH → NaCl + H₂O | Trộn | Thường không quan sát được; nhận biết bằng quỳ tím/phenolphtalein; toả nhiệt nhẹ | Biểu tượng nhiệt kế + mũi tên, không đổi màu | Đúng và trung thực; thiếu chất chỉ thị (F9) |
| R7 | Cu₂CO₃(OH)₂ → 2CuO + CO₂↑ + H₂O | Đun nóng | Bột xanh lục → đen; khí CO₂; hơi nước ngưng tụ thành giọt ở thành ống | Xanh lục → đen sau ~63 s (mốc 350°C danh nghĩa); khí ít (thấy ở Test tube, **chưa thấy ở Beaker**); không có giọt nước | Đúng màu; chờ lâu không phản hồi (F5); thiếu ngưng tụ (F8) |
| R8 | CuSO₄·5H₂O → CuSO₄ + 5H₂O | Đun nóng | Tinh thể xanh → bột trắng; hơi nước | Xanh → trắng sau ~25 s | Đúng màu; trạng thái cuối quá nhạt (F6); không có hơi nước (F8) |
| R9 | Zn + CuSO₄ → ZnSO₄ + Cu | Trộn (Zn rắn + dung dịch) | Cu đỏ bám lên Zn; dung dịch xanh nhạt dần | Mảng nâu đỏ phủ lên kẽm; dung dịch nhạt dần; Enlarged View rất rõ | **Tốt nhất trong bộ** |
| R10 | Zn + 2HCl → ZnCl₂ + H₂↑ | Trộn | Sủi bọt khí không màu trên Zn, Zn tan dần | Bọt nhỏ bám/rời viên kẽm rồi dừng sau 8 s; kẽm không nhỏ đi (đã công bố là giới hạn); có cảnh báo H₂ dễ cháy | Đúng loại; bọt nhỏ, ít (F4) |
| Nước | H₂O (vật lý) | Đun đến 100°C | Sôi, bọt lớn dần, hơi nước | "Heating" → "Boiling" ở ~24 s; vài bọt nhỏ, vài vệt hơi mảnh | Đúng nhưng yếu (F4) |
| Cháy/nổ | — | — | Ví dụ H₂ cháy/nổ nhỏ, Mg cháy | **Không có phản ứng đăng ký nào**; chỉ có ngọn lửa đèn cồn | Khoảng trống tính năng (F7) |
| Không phản ứng | NaCl + CuSO₄ | Trộn | Dung dịch xanh nhạt đồng nhất | "No observable reaction"; lớp xanh/trong vẫn tách tầng sau 9.5 s | Đúng thông điệp; hình ảnh chưa hoà trộn (F10) |

## 3. Phát hiện (ưu tiên: P1 cao → P3 thấp)

**F1 — P1: Sân khấu bàn thí nghiệm quá nhỏ và trống.** Ở 1440×960, Beaker chỉ rộng ~90 px trong vùng bench ~1085×1000 gần như trống (chỉ có lưới). Bọt, kết tủa chỉ đọc rõ khi mở Enlarged View. Điều này ảnh hưởng trực tiếp tới mục tiêu "phòng lab online đẹp". *Mong đợi:* dụng cụ lớn hơn, bố cục bàn/giá/kệ có chiều sâu, hoặc tự phóng đại khi có phản ứng. *Chứng cứ:* `dlg-R5-en-reduced-page.png`.

**F2 — P2: Ký hiệu PTHH thiếu chỉ số dưới.** Bảng Phương trình/Sản phẩm hiển thị `NaHCO3`, `H2O`, `CO2↑`, `ZnSO4`, trong khi danh mục hoá chất dùng chỉ số dưới (NaHCO₃). SGK Việt Nam viết chỉ số dưới. *Mong đợi:* hiển thị đồng nhất với chỉ số dưới (không đổi dữ liệu/ID, chỉ trình bày). EN và VI đều bị.

**F3 — P2: Kết tủa là các hạt tròn, R1 và R4 giống hệt nhau, trắng trên nền sáng khó thấy.** Cu(OH)₂ và Fe(OH)₃ là kết tủa keo/bông; AgCl vón cục. Hiện chỉ có "hạt bi" và lớp mỏng. *Mong đợi:* dạng bông/keo/vón cục khác nhau, viền hoặc bóng tăng tương phản cho kết tủa trắng.

**F4 — P2: Bọt khí và sôi thể hiện yếu so với SGK ("sủi bọt mạnh", "sôi").** R5 chỉ ~6–9 bọt nhỏ nét mảnh; R10 và nước tương tự; hơi nước chỉ vài vệt. *Mong đợi:* mật độ/kích thước/nhịp bọt theo cường độ đã đăng ký (R5 mạnh hơn R7/R10), tăng độ đọc ở kích thước bench. (Không đổi ngữ nghĩa chemistry.)

**F5 — P2: Đun R7 chờ ~63 s, R8 ~25 s mà chỉ có nhãn "Heating".** Không có phản hồi tiến trình (ví dụ chỉ báo nóng dần). Thời gian xuất phát từ mô hình nhiệt danh nghĩa, đã quyết định **giữ nguyên**; đề xuất chỉ bổ sung phản hồi giao diện. *Chưa xác minh:* tính đột ngột của chuyển màu R7 (khoảng giữa hai ảnh 55 s và 63 s).

**F6 — P2: Trạng thái cuối R8 trông như "rỗng".** Bột CuSO₄ khan trắng hiển thị gần như chỉ còn nét viền trên nền sáng. *Mong đợi:* bột trắng có khối/bóng đủ đọc.

**F7 — P3 (khoảng trống tính năng): chưa có hiện tượng cháy/nổ.** Không có loại hiệu ứng cháy, nổ hay tiếng nổ nhỏ; chỉ đèn cồn. Thêm cần quyết định phạm vi, đăng ký phản ứng mới và khung an toàn (không phải lỗi).

**F8 — P3: Thiếu giọt nước ngưng tụ/hơi nước ở R7, R8.** Đây là hiện tượng SGK điển hình khi nhiệt phân/mất nước; C2 (ngưng tụ R8) đã được hoãn trước đây.

**F9 — P3: Thiếu chất chỉ thị (quỳ tím, phenolphtalein)** cho trung hoà R6 và các bài đổi màu cơ bản; SGK thường dùng. Cần quyết định phạm vi.

**F10 — P2: Chất lỏng không hoà trộn sau Mix khi không phản ứng.** NaCl + CuSO₄ giữ nguyên lớp xanh trên/trong dưới đến 9.5 s, dễ gợi ý "chưa trộn". *Mong đợi:* hoà đồng nhất (hoặc giải thích rõ).

**F11 — P2: Enlarged View ở 844×390 (ngang thấp) chỉ hiển thị một phần.** Nội dung cao 980 px so với khung 340 px; bình bị cắt nửa dưới cần cuộn. Mobile 390×844: dialog dùng được và không tràn ngang (335/335), nhưng bảng "Equipment & Chemicals" mở che mất sân khấu/kết quả cho tới khi tự thu gọn (cần xác nhận thêm trên thiết bị thật).

**F12 — P3: Chi tiết nhỏ.** `/favicon.ico` trả 404 (lỗi console duy nhất); tiêu đề kết quả kết thúc bằng dấu chấm ("Zinc displaces copper."); khi Mix xong, nút "Enlarge selected sample" ẩn và chỉ còn "View reaction" (đúng thiết kế nhưng gây lúng túng khi tự động hoá).

## 4. Điểm tốt đã xác nhận bằng trình duyệt

- R9 và R10 rất rõ ở Enlarged View, bám sát khái niệm "kim loại đẩy kim loại" và "sủi bọt H₂ quanh kẽm"; có cảnh báo H₂ dễ cháy.
- Hiệu ứng hữu hạn: sau thời gian định sẵn, bọt/kết tủa chuyển về trạng thái cuối; animation chạy về 0.
- Chuyển ngôn ngữ giữ trạng thái; VI trong Enlarged View đọc tự nhiên (R5).
- Beaker và Test tube nhất quán; không lỗi JavaScript.

## 5. Chưa được kiểm chứng (không khẳng định đã đạt)

- Khí R7 ở Beaker; chuyển màu R7/R8 giữa các mốc chụp; R7/R8 ở VI; VI đầy đủ cho R1–R4, R6, R10 và Heat.
- Phân tích chi tiết reduced-motion, thiết bị cảm ứng thật, screen reader, trình duyệt khác (chỉ Chrome).
- Dropper, thermometer/Replay thermal, nhiều thiết bị cùng lúc, hiệu năng.
- Đối chiếu văn bản SGK (chỉ dùng kiến thức hoá học phổ thông).

## 6. Đề xuất cho nhánh sửa tiếp theo (chưa thực hiện, cần user duyệt)

1. **Nâng chất lượng sân khấu bench (F1)**, gồm kích thước dụng cụ, bố cục bàn lab, tự phóng đại khi phản ứng.
2. **Ký hiệu hoá học đúng SGK (F2)**: chỉ số dưới trong PTHH/sản phẩm.
3. **Trình bày hiện tượng (F3, F4, F6)**: kết tủa keo/bông/vón cục, bọt và sôi sinh động hơn theo cường độ đã đăng ký, bột trắng R8 đủ khối.
4. **Phản hồi khi chờ đun (F5)** và hoà trộn chất lỏng (F10).
5. **Responsive (F11)** cho Enlarged View ngang thấp.
6. **Quyết định phạm vi riêng:** giọt ngưng tụ/hơi nước (F8), chất chỉ thị (F9), cháy/nổ có khung an toàn (F7).
7. Mở một nhánh mới (đúng quyết định của user) cho phần sửa; M13 đã đóng.

## 8. Remediation status (branch `feature/2d-ui-polish`, TDD, 2026-12-07)

| Finding | Status | How it was verified |
| --- | --- | --- |
| F1 bench too small/empty | **Partly addressed**: lit tabletop and contact shadows (CSS). Enlarging the drawings was attempted and **reverted**: it couples to mount/thermometer geometry and ~50 pixel-pinned tests. Needs its own coordinated change | CSS contract test; browser screenshot |
| F2 equation subscripts | Done | unit + component tests (EN/VI); browser |
| F3 precipitate form/contrast | Done: `texture` per reaction (curdy / gelatinous / flocculent / powdery), clump signatures, outlines | engine, renderer tests; browser screenshots |
| F4 bubbles/boiling | Done: density scaled by registered intensity | pure-function and DOM-count tests; browser screenshots |
| F5 heating wait feedback | Done: accessible progress bar from thermal state | pure-function and component tests |
| F6 R8 final state | Done: strong outline and shaded base for pale solids | component tests; browser screenshot |
| F7 combustion/explosion | Not done (needs scope and safety framing) | — |
| F8 condensation/vapor (R7/R8) | Not done (C2 remains deferred) | — |
| F9 indicators | Done: litmus and phenolphthalein, R11–R14; three-substance mixtures (e.g. indicator + acid + base) remain unsupported | engine, renderer, copy (EN/VI) and flow tests; browser screenshots |
| F10 liquid blending | Done after "no observable reaction" Mix | unit and component tests; browser screenshot |
| F11 short-landscape Enlarged View | Done: vessel stays beside the explanation at 844×390 | CSS contract test; browser screenshot |
| F12 favicon and heading period | Done | static asset and component tests |

Automated: `npm run typecheck`, `npm run lint` and `npm test` (748 tests / 70 files) pass locally. Browser (Chrome via Playwright, English): R1–R5, R9, R10, no-reaction, R8 heat, indicators R11–R13, landscape Enlarged View. **Not re-verified:** Vietnamese indicator visuals in the browser, 390×844 after the changes, reduced-motion, R7 gas in a Beaker, Test tube indicator copy, touch devices and screen readers.

