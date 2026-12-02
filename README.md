# TBS Golf-Bag Manufacturing System — IM1029 · CC02 · Nhóm 10

Repo bàn giao cho chat/phiên khác làm tiếp. Dự án gồm 2 phần:

1. **Report** môn Manufacturing Systems (IM1029, HK261), case nhà máy túi golf TBS Zone II (đi thực tế 05/11/2026). Bản chốt: `TBS_Report_IM1029_CC02_Nhom10_v4.pdf` (+ `.docx` trong `Claude outputs/ban_sua_2026-12-01/`).
2. **Web thuyết trình 3D** thay slide (thuyết trình thứ Tư 09/12/2026, 20–25 phút, 11 scene S0–S10): thư mục `web3d/`.

## Đọc theo thứ tự này

| # | File | Để biết |
|---|---|---|
| 1 | `CLAUDE.md` + `AGENTS.md` | Quy tắc làm việc, bối cảnh từ Codex |
| 2 | `progress.md` | **Trạng thái hiện tại**: plan P1–P5, nội dung 11 scene đã chốt (mục 3), checklist, bảng đối chiếu số (mục 8), nhật ký từng phiên |
| 3 | `web3d/DESIGN_WEB3D.md` | Thiết kế web đã duyệt |
| 4 | `web3d/docs/plans/2026-12-02-web3d-presentation.md` | Kế hoạch dựng chi tiết |
| 5 | `web3d/.superpowers/sdd/progress.md` | Sổ quyết định kỹ thuật (Ruling), review, lỗi nhỏ để sau |

Chỉ mở report PDF khi cần kiểm một con số cụ thể — nội dung đã lọc sẵn trong `progress.md`.

## Link đang chạy

- Web: https://tbs-golf-bag-system.vercel.app (mặc định Day Shift; `?theme=paper` tương phản cao, `?theme=night` bản tối gốc; nhảy bước: `#S6.3`)
- Script thuyết trình (Claude doc): https://claude.ai/artifact/4pP7FGPqKRy3QejaVCWtMV

## Chạy web3d

```bash
cd web3d
npm install
npm run dev        # http://localhost:5183
npx vitest run     # 73 test: số G-01, dữ liệu scene, điều hướng, popup, theme, co chữ, cảm ứng
npm run build      # ra web3d/dist
```

Deploy lại (Vercel, cần đăng nhập Vercel CLI): build, chép `web3d/dist/*` vào `web3d/.deploy/tbs-golf-bag-system/`, trong thư mục đó chạy `vercel deploy --prod --yes`. Thư mục `.deploy/` không có trong repo — tạo mới là được, Vercel sẽ hỏi link project `tbs-golf-bag-system`.

Phím khi chiếu: → / Space = tiếp · ← = lùi · `.`/`b` màn đen · `f` toàn màn hình · `t` đổi theme · `1`–`9`, `0` nhảy scene. Điện thoại: nút ‹ ›, vuốt, chạm thanh scene, nút ◐ đổi theme.

## Cấu trúc web3d/src

- `data/scenes.js` — toàn bộ chữ + số trên màn hình, từng bước của 11 scene, nhãn nguồn.
- `model/g01.js` — mô hình G-01 (cân bằng chuyền, 5 ca, chất lượng); số được **tính**, không gõ tay.
- `world/` — nhà máy 3D (`zones.js`, `props.js`, `campus.js`, `bay.js`, `layout.js` = vị trí camera/anchor).
- `stage/` — renderer, ánh sáng, camera bay; `theme.js` — 3 theme màu (day mặc định / paper / night); `ui/style.css` — biến màu theo `html[data-theme]`, footer, panel tự co chữ (`ui/fit.js`).
- `ui/` — tiêu đề, panel, popup, điều khiển cảm ứng; `nav/` — phím, hash URL.

## Quy tắc nội dung (bắt buộc)

- Mọi số trên web khớp report v4. Mỗi popup có số/khẳng định mang nhãn nguồn: **TBS DOC · FIELD · GROUP READING · MODEL G-01**.
- Số G-01 là mô hình nhóm tự dựng — **không bao giờ** trình bày như số của TBS.
- Không tên thương hiệu khách hàng, không tái hiện biểu mẫu nội bộ TBS, không mặt người. Mô hình 3D là minh hoạ, không phải mặt bằng thật.
- Không commit/push/deploy khi chủ dự án chưa yêu cầu.

## Việc còn lại (xem checklist trong `progress.md`)

- Thử Day Shift trên máy chiếu thật của lớp; nếu vẫn mờ thì bấm `t` sang Paper.
- Nhóm điền cột "Người nói" trong script, diễn tập bấm giờ trên máy lớp.
- Thử trên điện thoại thật (mới kiểm bằng giả lập).

## Ghi chú về repo

- Repo **public** (Cody chọn 02/12/2026 để cả nhóm tải về không cần tài khoản): tải ZIP tại https://github.com/happyfamily7783-cloud/tbs-golf-bag-im1029/archive/refs/heads/main.zip. Repo có tài liệu công ty phát cho sinh viên, ghi chú thực địa và chat cũ trong `_codex_import/` — không thêm thông tin cá nhân (email, SĐT, mã truy cập) vào đây.
- Không có trong repo: `node_modules/`, `web3d/dist/`, `web3d/.deploy/`, `tmp/` (bản sao lưu Obsidian cũ), file nháp mockup.
- Đường dẫn gốc trên máy chủ dự án: `D:\học\manufactoring system`. Các đường dẫn tuyệt đối trong `CLAUDE.md`/`progress.md` là theo máy đó; trong repo thì tính từ thư mục gốc.
