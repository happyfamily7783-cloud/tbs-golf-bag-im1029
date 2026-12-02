# Design — Web thuyết trình 3D cho report TBS (CC02 · Nhóm 10)

Ngày: 02/12/2026 · Trạng thái: chờ Cody duyệt
Nội dung từng scene: `../progress.md` mục 3 (S0–S10), đã chốt. Tài liệu này mô tả web; không lặp lại nội dung.

## 1. Mục đích và lý do
- Web **thay hoàn toàn slide** cho buổi thuyết trình report "TBS Manufacturing System" (IM1029, CC02, Nhóm 10), **20–25 phút**, giữ đủ **11 scene S0–S10** (~2 phút/scene).
- Một nhà máy 3D duy nhất; người nói bấm clicker, camera bay dọc dòng chảy, popup hiện số ngay tại bộ phận đang nói → khán giả hiểu bằng mắt thay vì đọc bảng.
- Ngôn ngữ trên web: **tiếng Anh**. Chạy online (được dùng mạng/CDN), không cần offline.

## 2. Mục tiêu · Không làm · Thất bại dù chạy được
**Mục tiêu**
- Mỗi con số trên web khớp report v4 (`TBS_Report_IM1029_CC02_Nhom10_v4.pdf`) và mang nhãn nguồn.
- Điều khiển trọn buổi chỉ bằng clicker (phím), không cần chuột.
- Đọc rõ trên máy chiếu lớp học; chạy mượt trên laptop GPU tích hợp.
- Cảm giác "ngầu", tối, bụi bặm kiểu nhà máy ca đêm (hướng A · Night Shift).

**Không làm (non-goals)**
- Không làm report cuộn đọc như web Cambodia; đây là bài trình chiếu theo bước.
- Không tối ưu cho điện thoại (chỉ cần không vỡ).
- Không có presenter view / speaker notes trên web (nội dung "ĐÃ LOẠI" ở progress.md để người nói tự giữ).
- Không dùng mô hình 3D tải về, ảnh thật nhà máy, logo/biểu mẫu nội bộ TBS.

**Thất bại dù chạy được (anti-goals)**
- Bất kỳ số G-01 nào trông như số đo thật của TBS.
- Màn hình sáng chói, bóng bẩy, gradient "SaaS"; hoặc vàng+đen dày đặc như biển báo công trường.
- Chữ/số quá nhỏ để đọc từ cuối lớp.
- Camera bay lâu/chóng mặt làm người nói phải chờ (> ~1.5 s mỗi chuyển cảnh).
- Có tên thương hiệu khách hàng trên màn hình.

## 3. Ràng buộc
- **Hạn: thuyết trình thứ Tư 09/12/2026** (còn 7 ngày tính từ 02/12). Mốc: dựng xong toàn bộ 11 scene trước hết ngày **06/12**; 07–08/12 = P5 (Cody duyệt chữ, kiểm số, diễn tập); không thêm tính năng sau 07/12. Hệ quả phạm vi: nhà máy low-poly đơn giản (khối hộp, ít chi tiết); S7/S8 vẽ bằng thanh/đồng hồ rõ ràng thay vì mô phỏng hạt; ưu tiên S2, S4, S6 đẹp nhất, các scene panel làm gọn.
- **Nguồn số liệu duy nhất:** report v4. Số TBS đã đối chiếu pptx gốc (progress.md mục 4).
- **Nhãn nguồn bắt buộc** trên mọi popup/khối có số hoặc khẳng định: `TBS DOC` · `FIELD` · `GROUP READING` · `MODEL G-01`.
- **Tách case thật và model bằng không gian:** chuyền G-01 nằm trong một khu riêng "MODEL BAY" (xem 5.2), có biển "MODEL G-01 — group-built illustrative data, not TBS measurements". Không đặt số G-01 vào khu nhà máy thật.
- Mô hình nhà máy là **minh hoạ**, không phải layout thật của TBS; ghi một dòng nhỏ cố định ở góc: "Illustrative 3D layout — not TBS's actual floor plan".
- Máy chiếu: thiết kế cho 1920×1080 và phải ổn ở 1280×720; tỉ lệ 16:9.
- Chữ nhỏ nhất trên màn hình ≈ 22 px ở 1080p; số chính trong popup ≥ 56 px.
- `prefers-reduced-motion`: chuyển cảnh thành cắt/fade thay vì bay.

## 4. Các cách đã cân nhắc (Approaches)
**Cấu trúc 3D**
- **A. Một nhà máy liền mạch, camera bay qua các scene** — CHỌN (Cody chọn). Thể hiện đúng thông điệp "dòng chảy"; scene nhiều chữ là panel nổi trên nền nhà máy làm mờ.
- B. 3D riêng từng scene (chỉ S2, S4, S6) — nhẹ hơn nhưng rời rạc, giống slide thường.

**Hướng hình ảnh** (mockup: `.superpowers/brainstorm/1358-1796178451/content/visual-direction-v2.html`)
- **A · Night Shift** — CHỌN (Cody chọn).
- B · Control Room (wireframe, xanh phosphor) — quá "tech/hacker".
- C · Foundry Floor (gỉ sét, serif, phấn) — giống sa bàn, kém ngầu.

**Công nghệ** (Cody đồng ý)
- **Three.js thuần + GSAP, chữ/popup bằng HTML overlay, build bằng Vite thành web tĩnh** — CHỌN. Hình học dựng bằng code (khối low-poly), không tải model; ít phụ thuộc.
- React Three Fiber — thêm React không cần thiết.
- 2.5D SVG — không có camera bay thật.

## 5. Những gì đã quyết

### 5.1 Hình ảnh (A · Night Shift)
- Nền gần đen (#0B0B0A–#121110), hạt nhiễu (film grain) phủ toàn màn, sương/bụi nhẹ trong không khí (fog + hạt bụi trôi chậm trong quầng đèn).
- Ánh sáng: đèn sodium vàng-cam chiếu từ trên thành quầng (spotlight cone) vào khu đang nói; phần còn lại chìm tối.
- Accent duy nhất: vàng-cam sodium **#F0A422** (đậm hơn #C98A1E cho chữ nhỏ). Không màu nhấn thứ hai, trừ một màu cảnh báo cho "thiếu/không đạt" (đỏ gỉ trầm, ví dụ #C4472B) dùng tiết chế.
- Chữ: tiêu đề **Big Shoulders Display** (900, viết hoa); dữ liệu/nhãn **IBM Plex Mono**. Load từ Google Fonts.
- Vạch hazard chỉ dùng cho: lối đi trong nhà máy, viền MODEL BAY, và nền nhãn nguồn `MODEL G-01`.
- Khối 3D: mặt tối, mặt trên sáng hơn; đối tượng đang nói có mặt trên vàng-cam.
- Bố cục khung hình theo mockup: tiêu đề + 1 câu ở góc trên trái; popup số ở phải; thanh tiến độ S0–S10 dưới đáy (scene đã qua = nâu, đang ở = vàng-cam).

### 5.2 Thế giới 3D (một nhà máy, đi theo dòng chảy)
Các khu xếp theo đường đi, đúng thứ tự 5 giai đoạn của S2:
1. **Development office / R&D** (bàn, bảng tài liệu: PD grid, Matrix, BOM, SAF dưới dạng khối tờ giấy không chữ thật).
2. **Sample room** (bàn rập, máy may mẫu).
3. **Warehouse + IQC bench** (kệ cuộn vải/da, bàn kiểm).
4. **Technical prep & planning office** (cạnh lối vào xưởng; bàn họp pre-production, bảng 12-week plan / plan-vs-actual). Hai luồng **hội tụ** tại lối vào xưởng: thông tin kỹ thuật từ Sample room → Tech prep, và vật tư đạt IQC từ Warehouse. Đây không phải hành lang thẳng một chiều. *(Quyết định của Claude.)*
5. **Production hall**: cutting & gluing centre → các hàng máy may (10–14 máy/hàng) → finishing/packing.
6. **Finished-goods warehouse + shipping dock** (pallet, thùng carton).
7. **MODEL BAY** (khu riêng, viền hazard, biển "MODEL G-01"): chuyền 3 trạm; chiều cao tháp trạm = station time; mặt phẳng nét đứt = cycle cần đạt (3.00 / 2.98). Dùng cho S6–S8.

- **4 cổng handoff (S3)** là 4 khung cổng vật lý giữa các khu: Dev→Sample, Warehouse→Production, Tech prep→Production, Production→Shipment. Khi tới mỗi cổng: hiện "vật được chuyển" ở một bên, "điều kiện chấp nhận" ở bên kia.
- **7 điểm QC (S4)** là đèn hiệu (beacon) đặt dọc đường đi tại đúng vị trí: IQC, First 20/50, Inline, Critical areas, 100% end-of-line, Final PO audit, Daily shelf audit. Shelf audit được đánh dấu "beyond course rules". First 20 và first 50 dùng chung một beacon, không cộng thành 70.
- Đường phản hồi lỗi: tuyến có tài liệu (IQC → purchasing, báo cutting/planning) vẽ nét liền; tuyến đề xuất (lỗi về đúng công đoạn gây ra, lỗi lặp → engineering) vẽ nét đứt, nhãn `GROUP READING`.

### 5.3 Scene → vị trí camera
| Scene | Camera / hình | Ghi chú |
|---|---|---|
| S0 Hook | Toàn cảnh nhà máy từ trên cao, tối, đèn bật dần dọc đường đi | Câu hỏi chính + RQ1, RQ2 |
| S1 Evidence map | Nhà máy mờ phía sau; panel 4 nguồn; MODEL BAY sáng tách riêng | Thông điệp case thật vs model |
| S2 Flow | Camera đi dọc 5 khu, dừng mỗi khu | Popup theo progress.md S2 |
| S3 Handoffs | Dừng ở 4 cổng | Bảng "transferred ≠ accepted" |
| S4 QC | Đi dọc 7 beacon, rồi lùi xa thấy toàn bộ + đường phản hồi | |
| S5 Scorecard | Nhà máy mờ; 8 thẻ (5 match, 2 partial, 1 control loop) | Kết luận phân loại `GROUP READING` |
| S6 Line balancing | Bay vào MODEL BAY; tháp B0 → đổi ranh giới → B1 | 3 công thức hiện trên màn |
| S7 5 shifts | MODEL BAY; 5 ca hiện thành 5 lượt chạy/đồng hồ thời gian khả dụng | Ngưỡng λ ≤ 2.64%; ca 5 cần trạm thứ 4 |
| S8 693 vs 700 | MODEL BAY; dòng 698 gross → 22 lỗi (17 sửa + 5 scrap) → 693 good; kit 700 | yield ≠ attainment |
| S9 Proposals | Quay lại nhà máy thật; mỗi đề xuất gắn vào đúng chỗ nó áp dụng (cổng, kế hoạch, QC) | Checklist an toàn |
| S10 Conclusion | Kéo xa toàn cảnh, đèn tắt dần | 3 bài học + giới hạn |

Số liệu chi tiết từng popup: lấy đúng từ progress.md mục 3.

### 5.4 Điều khiển
- Mỗi scene gồm nhiều **bước**; một lần "next" = một bước (camera di chuyển, hiện popup, đổi tháp…). Hết bước → sang scene sau.
- Phím: → / PageDown / Space / Enter = next; ← / PageUp = back; `1`–`9`, `0` = nhảy scene S1–S9, S10 (S0 = Home); `F` = full-screen; `B` = màn đen; `R` = về đầu scene hiện tại.
- Chuột: bấm hotspot để mở/đóng popup (dùng khi hỏi đáp); kéo nhẹ để xoay quanh vị trí hiện tại, nhả ra thì camera về lại góc chuẩn.
- Back phải trả đúng trạng thái bước trước (không để lại popup thừa).
- Vị trí scene/bước lưu trên URL (hash) → lỡ bấm F5/reload vẫn quay đúng chỗ; `Esc` thoát full-screen không làm mất vị trí; phím `.` (clicker hay gửi) = màn đen như `B`. *(Quyết định của Claude.)*
- Danh sách bước của từng scene: người dựng soạn theo thứ tự ý trong progress.md mục 3 (mục tiêu 3–6 bước/scene); Cody chỉnh khi diễn tập. *(Quyết định của Claude.)*
- Hiệu năng: tự giảm chất lượng (tắt bóng đổ/hạt bụi, giảm độ phân giải render) nếu FPS thấp, để chạy được trên cả laptop nhóm lẫn máy lớp. *(Quyết định của Claude.)*
- Chuyển cảnh ≤ ~1.5 s; bấm next khi đang bay thì nhảy ngay tới đích.

### 5.5 Dữ liệu và kiểm chứng
- Toàn bộ chữ và số của 11 scene nằm trong **một file dữ liệu** (scenes data), mỗi mục số có trường `source` ∈ {TBS DOC, FIELD, GROUP READING, MODEL G-01}. Code không chứa số rải rác.
- Có kiểm tra tự động: mọi mục có số đều có `source`; mọi số G-01 (ở bất kỳ scene nào, kể cả RQ2 ở S0 "700 good units in 5 shifts") mang nhãn `MODEL G-01`; không popup G-01 nào được gắn vào vật thể của khu nhà máy thật (chỉ gắn vào MODEL BAY hoặc panel nổi). Đề xuất ở S9 (planning check) viết dạng quy trình, không kèm số G-01. *(Quyết định của Claude.)*
- **Chữ tiếng Anh:** lấy nguyên văn hoặc sát văn report v4 (report đã viết tiếng Anh), không tự diễn đạt mạnh hơn report; Cody duyệt toàn bộ chữ một lượt trong P5 trước diễn tập. *(Quyết định của Claude.)*
- Các số tính được của G-01 (TC, Qg,max, L, tổng 5 ca, FPY…) được tính lại bằng code test từ dữ liệu gốc (8 element times, λ từng ca, lỗi/sửa/scrap) và so với số hiển thị.

### 5.6 Triển khai
- Code ở `D:\học\manufactoring system\web3d\`. Build ra web tĩnh.
- Đưa lên link công khai (Vercel hoặc Netlify) **chỉ sau khi Cody xác nhận**.

## 6. Để người dựng tự quyết
- Hình khối cụ thể, kích thước, bố trí chi tiết từng khu; easing; số hạt bụi.
- Cấu trúc thư mục, cách chia module, thư viện test.
- Cách vẽ S7 (đồng hồ hay thanh thời gian) và S8 (dòng chảy hạt hay thanh) miễn đúng số và đọc rõ.
- Sắc độ phụ trong bảng màu, miễn giữ một accent và tương phản đủ đọc.
