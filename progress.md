# PROGRESS — Web thuyết trình 3D (TBS report)

> Đọc file này ĐẦU TIÊN mỗi phiên làm web. Không đọc lại toàn bộ report:
> mọi nội dung đã chốt nằm ở mục 3. Chỉ mở report khi cần kiểm một con số cụ thể.

## 1. Thông tin gốc
- Nguồn duy nhất: `TBS_Report_IM1029_CC02_Nhom10_v4.pdf` (01/12/2026 14:36). Bản .docx: `Claude outputs/ban_sua_2026-12-01/TBS_Report_IM1029_CC02_Nhom10_v4.docx`.
- Report v4: CC02 · Nhóm 10 · GV Đường Võ Hùng · 26 trang · 2 RQ · 16 bảng · 6 hình.
- Nếu report có bản mới hơn v4 → đối chiếu lại mục 3 trước khi làm tiếp.
- Mục tiêu web: 3D interactive, thành phần + con số popup (hotspot) để khi thuyết trình chỉ vào là khán giả hiểu.

## 2. Plan tổng
| Giai đoạn | Nội dung | Trạng thái |
|---|---|---|
| P1 | Lọc & chốt nội dung từ report v4 | XONG — Cody giữ hết 11 scene (02/12) |
| P2 | Trả lời câu hỏi mở (mục 5) | XONG (02/12) — xem mục 5 |
| P3 | Thiết kế web: công nghệ, cấu trúc scene, phong cách | XONG — `web3d/DESIGN_WEB3D.md` (Cody duyệt 02/12) |
| P4 | Dựng web từng scene | XONG (02/12) — đủ 11 scene, build OK, review độc lập xong; thêm lượt chi tiết hoá + đoạn mở màn S0 (02/12, 58 test); xem mục 8 |
| P5 | Kiểm số liệu trên web khớp report + diễn tập | ĐANG LÀM — số TBS DOC/FIELD đã đối chiếu (mục 8); đã deploy https://tbs-golf-bag-system.vercel.app + script thuyết trình (doc) (02/12); còn: Cody duyệt chữ + script, chia người nói, diễn tập trên máy lớp |

## 3. Nội dung đã lọc (P1) — 11 scene (S0–S10)
Quy ước nhãn nguồn (BẮT BUỘC hiện trên mỗi popup chứa số/khẳng định):
- `TBS DOC` = tài liệu TBS [5] · `FIELD` = ghi nhận chuyến thăm 05/11 [6–7]
- `GROUP READING` = diễn giải của nhóm · `MODEL G-01` = số liệu giả định nhóm tự dựng [8], KHÔNG phải số TBS
- Mô hình 3D nhà máy là minh hoạ, không phải layout thật của TBS. Không ghi tên thương hiệu khách hàng, không tái hiện biểu mẫu nội bộ.

### S0 — Mở đầu (hook)
- Câu hỏi: How does a customer requirement become an approved sample, usable technical information, inspected materials and production instructions?
- RQ1: how info, samples & materials move from development into golf-bag production, and how QC supports the handoffs.
- RQ2: for one subassembly, how allocation affects cycle time/capacity, and is 700 good units in 5 shifts feasible?
- Bối cảnh: TBS Zone II, golf bag, visit 05/11/2026.

### S1 — Bản đồ bằng chứng (ngắn, 1 màn)
- 4 nhóm nguồn: course lectures · TBS documentation [5] · field research [6–7] · Dataset G-01 [8].
- Thông điệp: case thật và model tách riêng suốt bài. Line data chi tiết bảo mật → dùng model.

### S2 — Dòng chảy 5 giai đoạn (3D chính: đường đi qua nhà máy)
Development intake → Sample making → Incoming inspection (IQC) → Production (cutting · sewing · finishing) → Final audit & shipment.
Popup:
- Dev intake: nhận yêu cầu + PD grid, Matrix, BOM, SAF; BOM & đặt vật tư bắt đầu NGAY tại đây `TBS DOC`
- Sample making: kick-off (developer + product engineer + pattern maker); pattern trên OptiTex; PPS → sale sample → COM `FIELD`
- ~14 days/sample · 1,500–2,000 samples/month · 2 R&D centres (phạm vi: TBS Bag) `TBS DOC`
- Pattern: repeat ½–1 day vs new 1–2 days `TBS DOC`
- Planning: 12-week plan, nộp duyệt ngày 25 hằng tháng → production orders `FIELD`
- Cutting & gluing centre: máy cắt lập trình; trải vải & dán thủ công `FIELD`
- Sewing: hàng 10–14 máy; sewing group 3 = 4 clusters `FIELD`
- Packing: 100% end-of-line, barcode carton → SAP `FIELD`
- Kho thành phẩm: audit an toàn/PCCC, lưu da ở kho kiểm soát nhiệt độ chống mốc `FIELD`

### S3 — 4 điểm bàn giao (handoff): "vật được chuyển" ≠ "điều kiện chấp nhận"
| Handoff | Vật chuyển | Điều kiện chấp nhận |
|---|---|---|
| Dev → Sample making | requirements, BOM, patterns, review notes | sample review + customer approval |
| Warehouse → Production | vật tư | đạt IQC |
| Tech prep → Production | approved sample + ghi chú công đoạn khó | pre-production meeting (do giám đốc điều hành zone chủ trì) |
| Production → Shipment | thành phẩm + packing info | end-of-line + final audit |
- Thông điệp: sample "nhìn đúng" chưa đủ — phải khớp pattern + BOM + material criteria cùng phiên bản. `GROUP READING`
- 3 câu hỏi handoff: nhận gì? · cái gì cho phép chuyển? · lệch thì báo ai? (IQC → purchasing; vải/da → cutting & planning)

### S4 — 7 lớp QC trên chuyền (hotspot dọc chuyền)
| Checkpoint | Số/quy tắc | Quyết định | Course rule |
|---|---|---|---|
| IQC | phụ liệu lấy 10%/lô, loại nếu ≥3% lỗi; vải/da theo four-point system; màu so chuẩn | nhận/loại lô | Rule 7, Rule 1 |
| First 20 / first 50 | 20: style + đo đầy đủ; 50: tay nghề trước khi chạy full | duyệt khởi động | Rule 3 (group reading) |
| Inline | ≥5 sp/công đoạn/ca | sửa trong lúc chạy | Rule 4 (group reading) |
| Critical areas | khu vực lỗi ảnh hưởng về sau được đánh dấu | tập trung giám sát | Rule 2, 5 (group reading) |
| 100% end-of-line | mọi sp; phân loại lỗi, sửa, truy nguyên | nhận/sửa/loại từng sp | Rule 7 |
| Final PO audit | AQL 2.5: lô 501–1,200 → mẫu 80, chấp nhận ≤5 lỗi | xuất/giữ lô PO | Rule 7 |
| Daily shelf audit | mẫu ngẫu nhiên hàng trên kệ theo AQL | — | VƯỢT rule (không rule nào cover) |
- Lưu ý trình bày: first 20 và first 50 trùng sản phẩm → KHÔNG cộng thành 70.
- Feedback route có tài liệu: IQC → giữ vật tư + purchasing làm với supplier + báo cutting/planning `TBS DOC`.
- Route đề xuất (nét đứt): lỗi trả về đúng công đoạn gây ra; lỗi lặp do phương pháp → engineering `GROUP READING`.

### S5 — Scorecard lý thuyết vs thực tế (8 dòng, dạng thẻ)
- Match (5): jobbing cho sample · chuẩn bị song song (process design) · trách nhiệm/quyền hạn (pre-production meeting) · vị trí QC (+ vượt rule nhờ shelf audit) · chia công đoạn & theo dõi tiến độ.
- Partial deviation (2): repeat sample tái dùng pattern (batch-like) · batch chạy trên chuyền product-focused (cutting tập trung = process focus).
- Control loop Ch.8: 3/4 yếu tố (thiếu bước điều chỉnh kế hoạch — nhóm không được xem).
- Kết luận phân loại: sample development = jobbing; golf-bag line = batch trên product-focused sewing lines `GROUP READING`.

### S6 — Line balancing G-01 (3D chuyền 3 trạm, có animation đổi ranh giới) `MODEL G-01`
- 8 element nối tiếp 1→8: 1.4 · 0.6 · 0.9 · 1.0 · 1.5 · 0.4 · 1.2 · 1.4 min; Σt = 8.4 min; N = 3 trạm, 1 công nhân/trạm.
- B0: 1–2 | 3–5 | 6–8 = 2.0 | 3.4 | 3.0 → TC 3.4 · Qg,max 123 · L 17.65%
- B1: 1–3 | 4–6 | 7–8 = 2.9 | 2.9 | 2.6 → TC 2.9 · Qg,max 144 · L 3.45%
- Cùng work content, cùng số trạm, chỉ đổi phân nhóm → +21 sp/ca (trần lý thuyết).
- Đường chuẩn: TC* = 420/140 = 3.00; TC,g = 420/141 ≈ 2.98 (có 1 scrap) → B0 vượt, B1 đạt.
- Công thức hiện trên web (chỉ 3): TC = max(Tsj) · Qg,max = floor(T/TC) · L = (N·TC − Σt)/(N·TC).

### S7 — 5 ca: thời gian quyết định `MODEL G-01`
| Ca | λ | T (min) | Gross | Good | vs 140 |
|---|---|---|---|---|---|
| 1 | 0% | 420.0 | 144 | 143 | +3 |
| 2 | 2% | 411.6 | 141 | 140 | 0 |
| 3 | 4% | 403.2 | 139 | 138 | −2 |
| 4 | 0% | 420.0 | 144 | 143 | +3 |
| 5 | 10% | 378.0 | 130 | 129 | −11 |
| Tổng | — | 2,032.8 | 698 | 693 | −7 |
- Ngưỡng: cần 141 × 2.9 = 408.9 min/ca → λ ≤ 2.64% (mất tối đa 11.1 min).
- Ca 5: 3 × 378 = 1,134 < 1,184.4 work-min cần → phải 4 trạm (1–2|3–4|5–6|7–8, TC 2.6, 145 gross, L 19.2%).
- Ca 3 cũng cần 4 trạm (2.86 < 2.9) — để speaker note.
- λ (mất thời gian chạy chuyền) ≠ L (balance loss).

### S8 — Vì sao 693 chứ không 700 `MODEL G-01`
- Dòng chảy chất lượng: 698 gross → 22 lỗi lần đầu (17 sửa được + 5 scrap) → 693 good.
- FPY 96.85% · final yield 99.28% · plan attainment 99.00% · rework recovery 77.27%.
- Yield cao vẫn thiếu 7 sp → yield ≠ attainment.
- Kit: 700 = 698 dùng + 2 dư; dù đủ thời gian, 700 kit chỉ cho tối đa 695 good.
- Cần cho 700 good: 705 gross · 2,044.5 min · 705 kit → thiếu 7 gross / 11.7 min / 5 kit (kit là điều kiện riêng, không cộng dồn).
- Recovery run: 8 gross · 23.2 min chạy · 8 kit (2 dư + 6 thêm) → 700 good (chỉ là kiểm khả thi).

### S9 — Đề xuất
- Handoff checklist 5 trường: sample reference · technical release (pattern/BOM/WI cùng phiên bản) · material readiness (IQC) · acceptance criteria · exception contact.
- Planning check 5 bước: gross hay good? → gross theo scrap → phút khả dụng đúng phạm vi → so station time với cycle cần → kiểm kit & rework.
- QC feedback: trả lỗi về công đoạn gây ra; lỗi lặp → engineering.
- Ghi mỗi lần điều chỉnh 12-week plan lên bảng plan-vs-actual (hoàn thiện vòng Ch.8).
- Safety check trước khi áp dụng: dời ranh giới trạm (đào tạo, guarding) · thêm trạm 4 (lối đi, chỗ WIP) · tăng ca (giới hạn giờ làm) · khu rework (không chắn lối thoát hiểm).

### S10 — Kết luận
- 3 bài học: (1) thông tin là một phần của handoff; (2) lý thuyết giải thích phần lớn, chỗ lệch mới đáng học; (3) đọc mỗi checkpoint qua quyết định nó phục vụ.
- Câu chốt: specify what is transferred, how it is accepted and which constraints must hold before judging a plan feasible.
- Giới hạn: 1 chuyến thăm; phân loại là group reading; số G-01 không phải số TBS.

### ĐÃ LOẠI khỏi web (chỉ để speaker note/hỏi đáp)
Abstract, mục lục, bảng ký hiệu (Table 6), bảng công thức đầy đủ (Table 8), Nmin & bài toán loại 1/loại 2, rounding scope (pooled 700), MTBF availability, biến thể recovery không scrap & 25.8 phút elapsed, bảng phân loại từng ca (Appendix A — có thể để popup phụ), chi tiết pilot (6.4), 6.6 trade-off, phân công thành viên.

## 4. Checklist
- [x] Xác định report mới nhất (v4)
- [x] Lọc nội dung → 11 scene (S0–S10) + danh sách loại bỏ
- [x] Cody duyệt nội dung mục 3: giữ hết scene (02/12)
- [x] Trả lời câu hỏi mở mục 5 (02/12)
- [x] Kiểm 2 con số TBS với pptx gốc `tài liệu học/tài liệu thực địa/tbs-gioi-thieu-sinh-vien.pptx` slide 8: "~14 ngày trung bình cho một mẫu", "1.500–2.000 mẫu mỗi tháng", "2 trung tâm R&D túi xách", rập ½–1 ngày (lặp) / 1–2 ngày (mới) → KHỚP; phạm vi TBS Bag. Cũng khớp: IQC 10%/≥3% & 4 điểm (slide 9), AQL 2.5 lô 501–1.200 → 80 mẫu, ≤5 (slide 11).
- [x] P3 thiết kế web — design doc + plan `web3d/docs/plans/2026-12-02-web3d-presentation.md`
- [x] P4 dựng web: 11 scene, điều khiển clicker, hash `#S6.3`, MODEL BAY tách riêng (02/12)
- [x] Đối chiếu mọi số TBS DOC/FIELD trên web với report v4 (mục 8) — sửa 3 chỗ ở S4
- [x] Chi tiết hoá 8 khu nhà máy + đoạn mở màn S0 cổng → đường cọ → sảnh (02/12)
- [ ] Cody xem lại S0 mở màn và các khu đã chi tiết hoá
- [ ] Cody duyệt chữ trên web (mục 8, danh sách P5)
- [ ] Diễn tập trên máy/máy chiếu thật của lớp (FPS, clicker, font)
- [x] Deploy Vercel theo yêu cầu Cody (02/12): https://tbs-golf-bag-system.vercel.app — công khai. Deploy lại: `npm run build`, chép `dist/*` vào `web3d/.deploy/tbs-golf-bag-system/`, trong thư mục đó chạy `vercel deploy --prod --yes`
- [x] Script thuyết trình dạng doc (02/12): https://claude.ai/artifact/4pP7FGPqKRy3QejaVCWtMV — 52 bước, ~22 phút, có hỏi đáp dự phòng
- [ ] Nhóm điền cột "Người nói" trong script, diễn tập bấm giờ

## 5. Câu hỏi mở — ĐÃ TRẢ LỜI (02/12/2026)
1. Thời lượng: 20–25 phút, giữ hết 11 scene (~2 phút/scene).
2. Web THAY slide (không chạy song song) → web phải tự đủ: điều hướng bàn phím, full-screen, đọc rõ trên máy chiếu.
3. Ngôn ngữ trên web: tiếng Anh.
4. Chia scene theo người thuyết trình: chưa cần.
5. Chạy offline: không cần (được phép dùng CDN/mạng).

## 7. Quyết định thiết kế P3 (02/12/2026)
- KHÔNG dùng `Claude outputs/DESIGN.md` ("Factory Floor Editorial") — Cody đã bỏ hướng đó từ đầu.
- Cấu trúc 3D: phương án A — MỘT nhà máy 3D liền mạch, camera bay dọc chuyền qua các scene; scene nhiều chữ (S1, S5, S9, S10) = panel nổi trên nền nhà máy làm mờ.
- Điều khiển: nhận phím clicker (←/→, PageUp/PageDown).
- Tham khảo phong cách: https://cambodia-postcovid-report.vercel.app/ (nền tối ấm gần đen, tiêu đề serif kem, accent đồng/cam, hairline, số lớn, chú thích "FIG. 0X —", TOC bên trái có thanh tiến độ, chữ hiện dần khi cuộn). Yêu cầu: sáng tạo/độc đáo/NGẦU hơn bản tham khảo; tone tối kiểu công ty manufacturing, vibe bụi bặm (gritty), KHÔNG sáng chói/hào nhoáng.
- HƯỚNG HÌNH ẢNH ĐÃ CHỌN: **A · Night Shift** (mockup `web3d/.superpowers/brainstorm/1358-1796178451/content/visual-direction-v2.html`): nhà máy ca đêm dưới đèn sodium; nền gần đen + hạt nhiễu (grain); accent vàng-cam sodium #F0A422; tiêu đề Big Shoulders Display viết hoa; dữ liệu IBM Plex Mono; vạch hazard dùng tiết chế (lối đi, nhãn nguồn); quầng đèn chiếu từ trên; tháp trạm cao = station time, mặt phẳng nét đứt = cycle cần đạt; thanh tiến độ S0–S10 dưới đáy. Lưu ý: không lạm dụng vàng+đen kẻo thành biển báo công trường.

## 6. Nhật ký phiên
- 2026-12-02: Lập progress.md; lọc nội dung từ report v4 thành 11 scene (S0–S10). Chưa bắt đầu thiết kế.
- 2026-12-02 (2): Cody trả lời 5 câu hỏi (20–25p, giữ hết scene, web thay slide, tiếng Anh, không cần offline). Kiểm pptx slide 8/9/11: số TBS khớp. Sửa đường dẫn pptx. Kế tiếp: P3 thiết kế.
- 2026-12-02 (3): Bắt đầu P3. Chốt: bỏ DESIGN.md cũ, phương án A (nhà máy 3D liền), clicker, tham khảo web Cambodia + tone tối bụi bặm. Kế tiếp: mockup hướng hình ảnh.
- 2026-12-02 (4): Làm 3 mockup (A Night Shift / B Control Room / C Foundry). Cody chọn A. Kế tiếp: chốt cách điều khiển + công nghệ → design doc.
- 2026-12-02 (5): Viết design doc `web3d/DESIGN_WEB3D.md`, qua builder check (5 điểm Claude tự quyết, ghi trong doc). Hạn thuyết trình: thứ Tư 09/12/2026 → dựng xong trước 06/12, 07–08/12 kiểm số + diễn tập. Chờ Cody duyệt doc.
- 2026-12-02 (6): P4 xong. Dựng web3d (Vite + three + gsap), đủ 11 scene; S6 có camera gần riêng (`bay_near`), biển MODEL G-01 dời ra mép sau bay. Sửa lỗi bấm → khi camera đang bay làm dừng render. Đối chiếu số TBS DOC/FIELD với v4: sửa S4 Critical areas (nguồn FIELD, nội dung theo Bảng 4), "accessory lot", "workmanship". 49 test pass, build OK, preview 1920×1080 không lỗi console. Kế tiếp: Cody duyệt chữ (mục 8) + diễn tập.

## 8. Web3d — cách chạy, đối chiếu số, việc P5 (02/12/2026)
**Chạy:** trong `web3d/`: `npm install` (lần đầu) → `npm run dev` (http://localhost:5183) hoặc `npm run build` + `npm run preview`. Test: `npx vitest run`.
**Điều khiển:** → / ↓ / PageDown / Space / Enter = tiếp · ← / ↑ / PageUp = lùi · `.` hoặc `b` = màn đen (đang đen thì → / ← chỉ bật lại màn, không chuyển bước) · `f` = toàn màn hình · `r` = về bước đầu scene · `1`–`9` = scene 1–9, `0` = S10, Home = S0. Kéo chuột để nhìn quanh (tự bật về).

**Đối chiếu số TBS DOC / FIELD trên web với report v4** (dòng v4.txt ≈ số trang trong PDF):
| Scene | Trên web | Nguồn | Report v4 | Kết quả |
|---|---|---|---|---|
| S0/S1 | site visit 5 Nov 2026, Zone II | FIELD | Hình 1, mục 1; ref [6] | Khớp |
| S2 | ~14 days/sample; 1,500–2,000 samples/month; 2 R&D centres | TBS DOC | mục 4.1 [5] | Khớp (phạm vi TBS Bag) |
| S2 | pattern ½–1 day (repeat) / 1–2 days (new) | TBS DOC | mục 4.1 [5] | Khớp |
| S2 | 12-week plan, submit ngày 25 hằng tháng → production orders | FIELD | mục 4.2, 4.4 [5–6] | Khớp |
| S2 | sewing row 10–14 machines; group 3 = 4 clusters | FIELD | Bảng 2, mục 4.4 [6–7] | Khớp |
| S2 | 100% end-of-line; carton scan liên kết SAP | FIELD | Bảng 2 | Khớp |
| S3 | gate 3: pre-production meeting do zone executive director chủ trì | FIELD | mục 4.2 [6] | Khớp |
| S4 | IQC 10% mỗi lô phụ liệu, loại khi 3% lỗi; 4-point; màu so chuẩn | TBS DOC | Bảng 4 | Đã sửa "trim lot" → "accessory lot" |
| S4 | First 20 (style, workmanship, đo đủ) / first 50; không cộng thành 70 | TBS DOC | Bảng 4 + đoạn sau | Đã thêm "workmanship" |
| S4 | Inline ≥ 5 sản phẩm/công đoạn/ca | TBS DOC | Bảng 4 | Khớp |
| S4 | Critical areas | FIELD | Bảng 4 [6]: "floor areas whose errors would affect later areas are marked" | ĐÃ SỬA: trước ghi TBS DOC + nội dung họp PP |
| S4 | 100% end-of-line; AQL 2.5, lô 501–1,200 → mẫu 80, nhận ≤ 5 lỗi | TBS DOC | Bảng 4, mục 4.3 [5] | Khớp |
| S5 | 3 of 4 elements of control loop | GROUP READING | mục 4.4 | Khớp |
Số G-01 (123/144, 17.65%/3.45%, 698/693, 22 lỗi/17 sửa/5 scrap, 96.85%…) được tính trong `web3d/src/model/g01.js` và test so với số trong report (`tests/g01.test.js`).

**Việc P5 cho Cody:**
- Duyệt chữ tiếng Anh trên web, nhất là: tiêu đề từng scene; S4 Critical areas (nội dung mới); S9 đề xuất (5 trường checklist, 5 bước planning check); S10 câu kết.
- Diễn tập trên máy/máy chiếu thật: FPS (máy yếu tự giảm chất lượng sau 2 s < 30 FPS), clicker gửi đúng phím →/←, font tải được.
- Quyết định có deploy (Vercel/Netlify) hay chạy local bằng `npm run preview`.
- 2026-12-02 (7): Review độc lập toàn bộ code: chấp nhận. Sửa thêm: → khi màn đen chỉ bật lại màn; nhãn thanh tiến độ S8 "693 vs 700" → "Output gap" (số G-01 không có nhãn nguồn); clicker gửi ↓/↑ cũng chạy; chữ 3D chờ đúng font. 52 test pass. 7 lỗi nhỏ để sau (ghi trong `web3d/.superpowers/sdd/progress.md`). Kế tiếp: Cody yêu cầu làm chi tiết các khu nhà máy cho giống thật.
- 2026-12-02 (8): Cody chọn "cả hai": (1) chi tiết hoá 8 khu bằng hình khối tự dựng, gộp theo vật liệu (`src/world/batch.js`, `props.js`, `zones.js`) — showroom tủ kính + túi mẫu, bàn rập/plotter/máy may mẫu, kệ cuộn vải + khu HOLD + máy soi vải đèn nền, máy cắt tự động + máy chặt + bàn trải + bàn quét keo có chụp hút, 4 hàng × 12 máy may có người, băng con lăn + bàn kiểm cuối, kệ thành phẩm + xe nâng + phòng da có máy lạnh; (2) S0 mở màn: ngoài cổng nhìn dọc đường cọ → trước sảnh kính "ZONE II" → bay lên toàn cảnh (`src/world/campus.js`, shot `campus_gate`/`lobby`, bay thấp & chậm qua `flightPlan`). Ảnh thực địa chỉ dùng hình khối, màu giữ Night Shift; không mặt người/logo khách hàng/nội dung slide TV. Đèn trần nâng lên 13.6 m, bỏ hàng cột trước (che khung gần). 58 test pass, build OK; mỗi khung vẽ 7–11 ms ở 2011×1056 (máy này). Kế tiếp: Cody xem S0 + các khu, diễn tập trên máy lớp.
- 2026-12-02 (9): Sửa 7 điểm review lượt chi tiết hoá (vòm trời 240, dời campus +8 m z để mái sảnh không lọt vào gate2/qc_iqc, shot cổng/sảnh đi giữa làn phải, đèn nền y 0.13, Euler 'XYZ', barie nâng lên, khung sảnh không đè tiêu đề). 58 test pass, build OK. Deploy Vercel: https://tbs-golf-bag-system.vercel.app (đã kiểm 200, hash #S6.3, không lỗi console). Viết script thuyết trình vào doc https://claude.ai/artifact/4pP7FGPqKRy3QejaVCWtMV. Kế tiếp: nhóm duyệt script + diễn tập.
- 2026-12-02 (10): Cody báo không thao tác được trên mobile. Thêm: nút ‹ › + bộ đếm bước (hiện trên màn cảm ứng hoặc rộng ≤ 760px), vuốt trái/phải trên khung 3D, chạm thanh scene để nhảy; bố cục điện thoại dọc (tiêu đề trên, panel/popup thành thẻ dưới cuộn được, panel tự cuộn tới dòng mới); xoay ngang chữ nhỏ hơn; fov tự mở rộng khi màn dọc. Desktop giữ nguyên. 64 test pass. Đã deploy lại cùng link. Chưa thử trên điện thoại thật.
- 2026-12-02 (11): Cody lo máy chiếu không thấy nền tối → thêm 2 theme sáng: Day Shift (sáng ấm) và Paper (trắng/navy/cam, tương phản cao); Night Shift vẫn là mặc định. Đổi bằng phím `t` (giữ bước đang chiếu), nút ◐ trên điện thoại, hoặc link `?theme=day` / `?theme=paper`; máy nhớ lựa chọn. Màu 3D + CSS gom về `src/theme.js`. 68 test pass, đã deploy lại, đã ghi vào script. Kế tiếp: Cody thử 3 theme trên máy chiếu thật rồi chọn một.
- 2026-12-02 (12): Đưa toàn bộ project lên GitHub (repo **private**) để chat khác làm tiếp: https://github.com/happyfamily7783-cloud/tbs-golf-bag-im1029 — đọc `README.md` trước. Loại khỏi repo: `node_modules`, `dist`, `.deploy`, `.vercel`, settings cục bộ, 1 file chat cũ có link Canva ký sẵn. Commit bằng email noreply GitHub. Kế tiếp: như (11).
- 2026-12-02 (13): Cody chọn chuyển repo sang **public** để nhóm tải về (ZIP không cần đăng nhập, đã thử: 200). Quét cuối thấy email cá nhân trong 2 file `_codex_import` → đã thay bằng `[email đã ẩn]` trong toàn bộ lịch sử và push đè. Kế tiếp: như (11).
- 2026-12-02 (14): Cody chốt **Day Shift làm mặc định** + yêu cầu sửa chữ tràn, thanh tiến độ lem màu, phối màu chống chói cho máy chiếu. Đã làm: theme mặc định day (key lưu mới `tbs-theme-v2` để bỏ lựa chọn cũ); panel tự co chữ vừa khung (`ui/fit.js`, sàn 0.72, quá nữa thì cuộn), panel S6 dock-left không đè tiêu đề, popup nổi không chạm đáy; thanh tiến độ + disclaimer gom vào **footer màu than đặc** (bỏ text-shadow halo gây lem), màn ≤1199px chỉ hiện số scene; bảng màu Day: nền off-white #f7f3ec (không trắng tinh), chữ #17140f, chữ phụ #4a4237, số lớn amber đậm #a85a00 (4.6:1), chữ thân weight 500; vệt mờ nền sau tiêu đề; cảnh 3D giảm sáng (exposure 0.9). Soát tự động mọi bước ở 1920×950, 1280×720, 1024×768: không tràn/đè; xem mắt điện thoại, Paper, Night. 73 test pass, đã deploy Vercel, đã sửa script doc. Kế tiếp: thử trên máy chiếu thật.
- 2026-12-02 (15): Theo Cody, bỏ câu "G-01 numbers are not TBS numbers" khỏi mục Limits ở S10.2 (web + script). Nhãn MODEL G-01 trên từng số, biển MODEL BAY và câu rào ở S1.1/S6.0 vẫn giữ. Đã deploy.
- 2026-12-02 (16): Theo Cody, bỏ hết các câu rào "G-01 không phải số TBS": biển 3D trong MODEL BAY (bỏ cả biển + 2 cột, giữ đèn sáng ở S1.1), dòng Dataset G-01 ở S1 (giờ: "Group-built line dataset for the quantitative part"); script: S1.1, S6.0, S8.3, ghi chú chung S6–S8, mục Nhãn nguồn. Vẫn giữ: nhãn MODEL G-01 trên từng số, disclaimer sơ đồ nhà máy ở footer, bảng hỏi đáp. Đã deploy.
- 2026-12-02 (17): Theo Cody, bỏ thêm: dòng "Illustrative 3D layout — not TBS's actual floor plan" ở footer (footer giờ chỉ còn thanh tiến độ) + câu tương ứng ở S0.1 trong script; xoá 3 dòng hỏi đáp mang câu rào (Why not use TBS's real line data? / Is 140 TBS's target? / Is this 3D model the real plant?). Nhãn nguồn MODEL G-01 vẫn giữ. Đã deploy.
