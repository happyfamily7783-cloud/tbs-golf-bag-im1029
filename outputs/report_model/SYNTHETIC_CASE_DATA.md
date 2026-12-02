# Bộ số liệu S — cụm may/ráp G‑01

**Chốt cho báo cáo 12/11/2026.** Đây là bộ số **do nhóm xây dựng để áp dụng công thức**, không phải dữ liệu TBS đo hoặc công bố. G‑01 là **một cụm công đoạn may/ráp**, không phải toàn bộ túi golf. Các tham số và kết quả bên dưới là phiên bản nhóm dùng thống nhất trong report. Quy trình và quy tắc QC của TBS được dùng riêng trong phần case từ slide `tài liệu thực địa/tbs-gioi-thieu-sinh-vien.pptx` 6–11.

## A. Cấu hình và các điều kiện tính

- Một chuyền cho cụm G‑01, tám việc `A→B→C→D→E→F→G→H`, ba trạm, một người/trạm. Các trạm dùng thiết bị đa dụng và người có thể chuyển ranh giới việc theo điều kiện của mô hình.
- `T0 = 420 phút/ca` sau nghỉ theo kế hoạch; mục tiêu `q = 140 cụm tốt/ca`; năm ca liên tiếp. `d` là phần phút mất ở cấp toàn chuyền hoặc trạm giới hạn nhịp của bài toán.
- Đầu tuần cấp `K = 700 bộ` vật tư; `k = 1 bộ/cụm gross`. Rework không dùng thêm **nguyên bộ**; linh kiện lẻ chưa mô hình hóa. WIP đầu/cuối bằng nhau, nên chỉ cân bằng dòng ròng; không tính thời gian lấp đầy/xả chuyền.
- Trong bộ số, lỗi được phát hiện tại bước kiểm đầu ra của cụm, rework hoàn tất ngoài ba trạm trong cùng ca, mỗi ca có đúng **1 cụm scrap**. Bước final audit AQL do TBS trình bày là bước khác, không nằm trong phép tính.

## S1. Thời gian việc và precedence

| Việc | A | B | C | D | E | F | G | H | Tổng W |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `t_i` (phút/cụm) | 1,4 | 0,6 | 0,9 | 1,0 | 1,5 | 0,4 | 1,2 | 1,4 | **8,4** |

Mỗi việc thuộc một trạm đúng một lần; precedence là chuỗi tuyến tính A→H. Các nhãn A–H không đại diện routing đã xác nhận ở TBS. `W = Σt_i = 8,4 phút/cụm`.

## S2. Hai cách chia ba trạm

| Cấu hình | Trạm 1 | Trạm 2 | Trạm 3 | `c` (phút/cụm) | `G_max` tại 420 phút | `L` |
| --- | --- | --- | --- | ---: | ---: | ---: |
| B0 | AB: 2,0 | CDE: 3,4 | FGH: 3,0 | 3,4 | 123 gross | 17,65% |
| B1 | ABC: 2,9 | DEF: 2,9 | GH: 2,6 | 2,9 | 144 gross | 3,45% |

`c = max(s_j)`, `G_max = floor(T/c)`, `L = (n·c−W)/(n·c)×100%`, với `n = 3`. B0 và B1 giữ cùng W, thứ tự A→H và số trạm. Tỷ lệ L dùng **chu kỳ thực của chính cấu hình**; việc B0 không đạt nhịp mục tiêu là phép kiểm riêng. Với ca đủ phút, `c* = 420/140 = 3,00` và `n_min = ceil(8,4/3,00) = 3`, chỉ là cận dưới. Dự phòng 1 scrap/ca làm nhịp gross cần đạt `420/141 = 2,98 phút/cụm`.

## S3. Năm ca theo B1

`T = 420(1−d)` phút/ca. `G_max = floor(T/2,9)` gross/ca; bảng **đặt** gross output `G = G_max` trong mỗi ca để thử trường hợp chạy bằng năng lực tính toán. `F = G−D`, `D = R+X`, `Q = F+R = G−X`, `Δ = Q−140`. Không tính utilization bằng `G/G_max`, vì tỷ số đó bằng 100% theo cách đặt số.

| Ca | `d` | `T` phút | `G_max` | `G` | Lỗi `D` | Sửa `R` | Scrap `X` | Tốt `Q` | `Δ` |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 0% | 420,0 | 144 | 144 | 5 | 4 | 1 | 143 | +3 |
| 2 | 2% | 411,6 | 141 | 141 | 4 | 3 | 1 | 140 | 0 |
| 3 | 4% | 403,2 | 139 | 139 | 4 | 3 | 1 | 138 | −2 |
| 4 | 0% | 420,0 | 144 | 144 | 5 | 4 | 1 | 143 | +3 |
| 5 | 10% | 378,0 | 130 | 130 | 4 | 3 | 1 | 129 | −11 |
| **Tổng** | | **2.032,8** | **698** | **698** | **22** | **17** | **5** | **693** | **−7** |

Ở ca 5, nhịp sơ bộ `378/140 = 2,70` và cận dưới `ceil(8,4/2,70) = 4` trạm. Ba trạm không đạt mục tiêu chỉ bằng cách đổi ranh giới việc khi điều kiện khác giữ nguyên. Dự phòng 1 scrap cần `378/141 ≈ 2,68 phút/cụm gross`, còn chặt hơn.

## S4. Chất lượng và vật tư trong cùng cohort

`698 gross = 676 qua kiểm lần đầu + 22 lỗi`; `22 lỗi = 17 sửa thành công + 5 scrap`; `693 tốt = 676+17 = 698−5`.

| Chỉ tiêu | Phép tính | Kết quả | Cách đọc |
| --- | --- | ---: | --- |
| First-pass yield | `676/698` | 96,85% | Qua ngay lần kiểm đầu ra của bài toán |
| Yield sau sửa | `693/698` | 99,28% | Cùng 698 gross, đã tính 17 sửa thành công |
| Đạt kế hoạch | `693/700` | 99,00% | So mục tiêu, không là utilization |

Vật tư: `K = k·G+U = (1 bộ/cụm)×698 cụm + 2 bộ = 700 bộ`. Dòng sản phẩm riêng: `698 gross = 693 tốt + 5 scrap`. Không cộng số bộ và số cụm như cùng một đơn vị. Quy tắc QC slide TBS 9–11 (20/50 đầu, inline, cuối chuyền, AQL) không phải nguồn của tỷ lệ lỗi S; A–H cũng không mặc nhiên là tám công đoạn QC.

## S5. Tính khả thi của mục tiêu và lịch bù

Nếu đúng 1 scrap mỗi ca, 700 tốt trong năm ca cần ít nhất `705 gross` và `705 bộ`; năng lực theo lịch B1 chỉ `698 gross`, còn cấp đầu tuần `700 bộ`. Do đó mục tiêu không khả thi theo bộ điều kiện hiện tại. Đây là phép kiểm tính nhất quán của bài toán, không phải lỗi TBS.

Nếu có một đợt ngắn sau ca 5, cùng B1 và dự phòng 1 scrap, cần `8 gross` để lấy `7 tốt`. Thời gian chạy thuần `8×2,9 = 23,2 phút`; cần 8 bộ, hiện còn 2 bộ nên cấp thêm **6 bộ**. Nếu đợt bù không có scrap: 7 gross, 20,3 phút và thêm 5 bộ. Chưa tính khởi động, nhân lực, thiết bị, QC hoặc vận chuyển vật tư.

## Kiểm tra và giới hạn

- Từng ca: `G = F+D`, `D = R+X`, `Q = G−X`.
- Năm ca: `143+140+138+143+129 = 693`; `5×140 = 700`; `700 bộ = 698 bộ dùng + 2 bộ chưa dùng`.
- `G_max` là năng lực gross lý thuyết; `G` được đặt bằng `G_max` trong S3; good `Q` là đại lượng khác. Các đầu ra này không là số đo bottleneck, downtime, yield hoặc hiệu suất của TBS.
- **Giới hạn diễn giải:** khả năng chuyển việc, thiết bị đa dụng, rework ngoài chuyền và con số mục tiêu là điều kiện do nhóm chọn. Giữ tên việc A–H trung tính trong bản nộp để người đọc nhận ra đây là mô hình S.
