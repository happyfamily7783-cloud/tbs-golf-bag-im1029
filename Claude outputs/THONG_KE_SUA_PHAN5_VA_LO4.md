# Thống kê sửa bài Long, Xuân, Tuấn (Phần 5) và bổ sung an toàn (LO4) — 23/11/2026

## Nguồn đã đối chiếu
- Bài nháp tải lại lúc 23h ngày 23/11 qua link trên Sheet. Nội dung giống bản 20h58 cùng ngày; chỉ khác định dạng khi xuất.
- `SYNTHETIC_CASE_DATA.md` và `shift_data.csv`.
- PDF bài giảng C1, C3, C4, C5 và đề cương môn. Từng số trang trích dẫn đã được mở để kiểm.
- Ghi chép thực địa: `5_11 - THU HOẠCH TBS` [6] và `Tham quan nhà máy TBS` [7].

## Kiểm số liệu
- Đã chạy lại 54 phép tính, gồm toàn bộ số có trong Phần 5 mới. Kết quả: **0 sai**.
- Riêng kết quả LCR ở ca 5 được kiểm bằng mô phỏng: AB 2,0 / CD 1,9 / EF 1,9 / GH 2,6, cho chu kỳ 2,6 phút, 145 gross và L = 19,2%.
- Chu kỳ tốt nhất với 3 trạm là 2,9 phút (đã duyệt hết các cách chia chuỗi A–H).
- Số theo từng ca khớp `shift_data.csv`: D = 22, R = 17, X = 5, Q = 693.

## Kiểm trích dẫn (đã mở từng trang PDF)

| Trích | Nội dung trang | Dùng cho |
|---|---|---|
| C1 tr. 38 | Lượng cần sản xuất Q/(1 − q) khi có tỷ lệ phế phẩm | 141 gross cho 140 tốt |
| C1 tr. 43 | Ví dụ công suất dùng thời gian vận hành thực tế 6,4 giờ/ca | T = 420(1 − d) |
| C1 tr. 46 | So nhu cầu với công suất (thời gian cần so với thời gian có) | 408,9 phút; 2.044,5 so với 2.032,8 |
| C1 tr. 50 | Hiệu suất sử dụng U = sản lượng thực / công suất | G/Gmax = 1 không phải U |
| C1 tr. 54 | Độ sẵn sàng A = (MTBF − MTTR)/MTBF | Cách ước lượng d |
| C4 tr. 28 | Điều độ: chuẩn bị WIP cho trạm sau sang ca hôm sau | Không gộp phút qua các ca |
| C5 tr. 22–23 | Hai dạng bài toán cân bằng chuyền | Ca 5 (cố định nhịp) so với B0–B1 (cố định số trạm) |
| C5 tr. 26–27 | Số trạm tối thiểu (cận dưới) | n_min |
| C5 tr. 64–72 | Quy tắc ứng viên lớn nhất (LCR) | AB/CD/EF/GH |
| C5 tr. 77 | Kỹ thuật hỗ trợ: tăng ca, thêm trạm, thêm người ở trạm nghẽn | 5.3 và bảng an toàn |
| Đề cương tr. 4 | LO.4: an toàn và môi trường vận hành | Mục 6.4 mới |

## Thống kê theo bài
Số câu do máy so khớp: giống ≥ 95% tính là giữ nguyên, 60–95% là sửa, dưới 60% là bỏ hoặc gộp. Số từ chỉ tính lời văn, không tính bảng.

| Bài | Số từ gốc → mới | Câu giữ nguyên | Câu sửa | Câu bỏ hoặc gộp | Câu thêm |
|---|---|---|---|---|---|
| Long 5.1–5.2 | 986 → 748 (−24%) | 29 | 11 | 10 (5 trong số đó là bảng hoặc chú thích hình tách câu) | 2 |
| Xuân 5.3 | 909 → 654 (−28%) | 12 | 9 | 27 | 5 |
| Tuấn 5.4 | 1.470 → 732 (−50%) | 15 | 16 | 30 | 4 |

### Long (5.1–5.2): bài sạch, chủ yếu xoá nhãn và câu rào đón

| # | Loại | Chỗ sửa |
|---|---|---|
| 1 | Xoá ghi chú | 2 dòng "CẦN XÁC MINH" trong bài và 3 nhãn trong danh mục nguồn (đã kiểm được hết) |
| 2 | R6, câu rào đón | Bỏ "It does not reconstruct a TBS sewing line: the visit evidence does not provide task times…" |
| 3 | R6 | Bỏ "these conditions have not been checked on a factory floor" |
| 4 | R6 | "excluded by model design, not shown to be absent at TBS" → "lie outside the model" |
| 5 | R6 | "not a measured productivity gain at TBS" → "within S" |
| 6 | R6 | Bỏ "not to observed output or measured utilisation" |
| 7 | Logic | "The bound alone does not prove…" → trỏ sang kết quả LCR ở 5.3 |
| 8 | Trích dẫn | Chú thích Bảng 6 thêm [9, p. 38] cho phần dự phòng phế phẩm |
| 9 | R3 | Cột "Basis" trong Bảng 6 đổi thành "Unit"; định nghĩa ký hiệu chuyển xuống chú thích bảng |
| 10 | Định dạng | Bỏ dòng chân trang "Draft for group review" và danh mục nguồn riêng; Hình 2 giữ hình và chú thích đang có trong report |

### Xuân (5.3): đúng số, nhưng ký hiệu trùng, thiếu trích dẫn trong câu, có đoạn lặp

| # | Loại | Chỗ sửa |
|---|---|---|
| 1 | Ký hiệu | q = 1/141 trùng với q = 140 của 5.1 → "a scrap rate of 1/141" + [9, p. 38] |
| 2 | Logic | "Four is a lower bound, not proof…" → kết quả LCR (2,6 phút, 145 gross, L = 19,2%) và trường hợp ca 3 (cận dưới 3 trạm nhưng cần 4) |
| 3 | Lặp | Phép tách 4,03 + 2,97 chỉ giữ ở 5.4 |
| 4 | Lặp | Ghi chú utilisation dưới Bảng 8 chuyển sang 5.4 (Tuấn cũng viết ý này) |
| 5 | Trích dẫn | Bài gốc không có [n] trong câu. Đã thêm [9, pp. 38, 43, 46, 54], [4, pp. 22–23, 26–27, 64–72, 77] và [3, p. 28] |
| 6 | R6 | Bỏ 4 câu: "not plant measurements", "not operational data from the factory", "not observed breakdowns…", "G represents the assumed theoretical capacity ceiling…" |
| 7 | R5 | Bỏ đoạn "Question." và đoạn "Conclusion and limits"; thay bằng 1 câu nối sang 5.4 |
| 8 | Chuyển ý | Các kỹ thuật hỗ trợ (tăng ca, thêm người) được đưa sang Phần 6 cùng phần an toàn |
| 9 | Xoá ghi chú | 1 nhãn "CẦN XÁC MINH" trong danh mục nguồn |

### Tuấn (5.4): đúng số, nhưng dài gấp đôi, sai một nguồn, một bảng ghi nhầm nhãn

| # | Loại | Chỗ sửa |
|---|---|---|
| 1 | Sai nguồn | [4] cho phép so thời gian cần với thời gian có → [9, p. 46] |
| 2 | Sai nhãn | Bảng 11 ghi "Net running time 2.032,8"; đây là số phút có sẵn, còn thời gian chạy thực của 698 gross là 2.024,2. Đã bỏ Bảng 11 và đưa số chính vào lời văn |
| 3 | Đánh số | Bảng 9–11 trùng với Bảng 9 (6.2) và Bảng 10 (Phụ lục) → đánh số lại toàn bài |
| 4 | Ký hiệu | Bỏ câu so với q = 1/141 |
| 5 | R6 | Bỏ "not TBS operating data", "They do not describe TBS performance…", "This ceiling is derived for S and assumes…" |
| 6 | R5 | Đoạn "The run is conditional in several ways" (6 câu) rút còn 3 câu; bỏ ý 12,5% |
| 7 | R3 | Lời văn Bảng 9 đơn giản hơn ("Passed first check", "Repaired", "Kits left") |
| 8 | Định dạng | Bỏ dòng đầu "Section 5.4 (draft)", đoạn "Question.", nhãn "CẦN XÁC MINH" |

## Thay đổi khác trong report
- Toàn bộ Phần 5 hiện tại (bản mẫu) được thay bằng bản tích hợp ở trên.
- Đánh số lại bảng: Phần 5 dùng Bảng 5–10; checklist ở 6.2 thành Bảng 11; bảng an toàn mới là Bảng 12; Phụ lục A thành Bảng 13.
- Cập nhật số trang trong tài liệu tham khảo:
  - [3]: pp. 3, 11, 13–16, 28, 30, 33–37
  - [4]: pp. 7, 18–29, 64–77, 80–81
  - [9]: pp. 38–54
- Phụ lục A: bỏ 2 đoạn cuối vì đã có trong 5.4.

## Bổ sung an toàn (LO4)
- **Căn cứ thực tế có trong ghi chép:**
  - Kho thành phẩm được audit về an toàn lao động và phòng cháy chữa cháy, điều kiện lưu kho và tuân thủ lao động [6].
  - Hàng da được để trong phòng có nhiệt độ phù hợp để tránh mốc [7].
- **Căn cứ môn học:** chỉ có LO.4 trong đề cương (tr. 4). Các chương C1–C5 không có nội dung riêng về an toàn; đã tìm "safe/hazard/environment" trong cả 5 PDF. Vì vậy phần an toàn được viết dưới dạng **đề xuất của nhóm**, gắn với các kỹ thuật hỗ trợ ở C5 tr. 77.
- **Không đưa vào:** con số giới hạn giờ tăng ca theo luật lao động. Muốn đưa số thì phải tra văn bản pháp luật hiện hành và thêm một nguồn mới.

## Ảnh hưởng độ dài
- Phần 5 tăng từ 1.730 lên khoảng 2.810 từ (tính cả bảng), tức thêm khoảng 2 trang.
- Phần an toàn thêm khoảng 0,5 trang.
- Phần chính dự kiến dài khoảng 19–20 trang, so với 17 trang hiện tại.
