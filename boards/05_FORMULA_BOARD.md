# Formula board — Phần 05: cụm may/ráp G‑01

**Cập nhật 17/11/2026.** Phần 05 dự kiến **4 trang** trong hướng **16–18 trang nội dung chính**, mốc 17 trang: đầu vào/phương pháp 1; B0/B1 1; năm ca 1; chất lượng–vật tư–khả thi 1. Bộ số S do nhóm xây dựng và **đã chốt**, giữ nguyên khi đổi độ dài report, để áp dụng bài giảng C5/C1; G‑01 là **một cụm may/ráp**, không phải toàn bộ túi golf và không phải chuyền TBS đã đo. Ghi nguồn này ở đầu phần và dưới bảng số, sau đó tập trung vào phép tính. Tab 05/08 của Google Doc và canvas có thể còn phân bổ cũ; lần cập nhật này chỉ sửa tài liệu Markdown cục bộ.

## Bài toán và ký hiệu

Tám việc theo thứ tự `A→B→C→D→E→F→G→H`, ba trạm, một người/trạm. Một ca có `T0 = 420 phút` sau nghỉ; mục tiêu `q = 140 cụm tốt/ca`. `d` là phần phút mất của **toàn chuyền trong bài toán**, không phải dừng riêng một trạm bất kỳ. Work content `W = 8,4 phút/cụm`. Đầu tuần cấp 700 bộ vật tư; mỗi cụm gross dùng một bộ. Mỗi ca đặt một cụm scrap. Rework làm ngoài ba trạm trong cùng ca; WIP đầu/cuối bằng nhau. Đây là các điều kiện tính của mô hình S đã chốt.

| Ký hiệu | Nghĩa và đơn vị |
| --- | --- |
| `t_i`, `I_j`, `s_j` | Thời gian việc i (phút/cụm), tập việc trạm j, tải trạm j (phút/cụm) |
| `T0`, `T`, `d` | Phút ca theo kế hoạch, phút khả dụng, phần phút mất cấp chuyền |
| `W`, `n`, `c`, `c*` | Tổng work content, số trạm, chu kỳ cấu hình, chu kỳ tối đa theo mục tiêu |
| `G_max`, `G`, `D`, `F`, `R`, `X`, `Q` | Năng lực gross, gross được đặt cho lịch ca, lỗi lần đầu, qua lần đầu, sửa thành công, scrap, tốt sau sửa (cụm) |
| `K`, `k`, `U`, `L` | Bộ vật tư cấp, bộ/cụm gross, bộ chưa dùng, balance delay |

Trong Google Doc, chỉ số dưới của biến được trình bày bằng định dạng subscript gốc để PDF không hiện ô vuông. Ở board Markdown, dùng dấu gạch dưới để ký hiệu rõ ràng.

## Công thức và điều kiện dùng

| Câu hỏi | Công thức | Cách đọc |
| --- | --- | --- |
| Phút chạy còn lại? | `T = T0(1−d)` | Phút/ca; d cùng phạm vi toàn chuyền. |
| Tổng nội dung việc? | `W = Σ t_i` | Cộng mọi việc của cùng một cụm, cùng đơn vị. |
| Nhịp sơ bộ? | `c* = T/q` | Phút/cụm tốt; bước đầu chưa xét scrap. |
| Cận dưới số trạm? | `n_min = ceil(W/c*)` | Cận dưới, chưa xét khả năng chia việc/máy/tay nghề. |
| Cấu hình trạm? | `s_j = Σ_{i∈I_j} t_i`; `c = max_j(s_j)` | Chu kỳ theo trạm có tải lớn nhất. |
| Năng lực gross? | `G_max = floor(T/c)` | Cụm gross/ca khi dòng ổn định, trước kiểm. |
| Mất cân bằng? | `L = (n·c−W)/(n·c) × 100%` | Dùng c của **chính phương án**; L không phải downtime. |
| Qua kiểm và sửa? | `F = G−D`; `D = R+X`; `Q = F+R = G−X` | Cùng một cohort; rework thành công không là gross mới. |
| Tỷ lệ và kế hoạch? | `FPY = F/G`; `Y_final = Q/G`; `Δ = Q−q`; `A = Q/q` | Ghi mẫu số, kỳ và đơn vị; A là đạt kế hoạch, không là utilization. |
| Vật tư? | `K = k·G+U` | Bộ vật tư; không cộng số bộ với số cụm như cùng đơn vị. |

Nguồn: C5 tr. 18–29 cho cycle time, cận dưới số trạm và balance delay; C1 tr. 40–52 cho capacity. Công thức cân bằng chất lượng/vật tư là định nghĩa của bộ S. `floor` là làm tròn xuống về số cụm nguyên, `ceil` là làm tròn lên về số trạm nguyên.

## Dữ liệu gốc và hai cách chia việc

| Việc | A | B | C | D | E | F | G | H | Tổng |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Phút/cụm | 1,4 | 0,6 | 0,9 | 1,0 | 1,5 | 0,4 | 1,2 | 1,4 | **8,4** |

| Phương án | Trạm 1 | Trạm 2 | Trạm 3 | `c` | `G_max` tại 420 phút | `L` |
| --- | --- | --- | --- | ---: | ---: | ---: |
| B0 | AB: 2,0 | CDE: 3,4 | FGH: 3,0 | 3,4 | 123 | 17,65% |
| B1 | ABC: 2,9 | DEF: 2,9 | GH: 2,6 | 2,9 | 144 | 3,45% |

Ở ca đủ phút, `c* = 420/140 = 3,00 phút/cụm tốt`; `n_min = ceil(8,4/3,00) = 3`. Ba trạm chỉ là cận dưới: B0 có trạm CDE tải 3,4 nên không đạt nhịp; B1 có tải lớn nhất 2,9 nên đạt. Chênh 21 gross/ca là chênh **năng lực lý thuyết của bộ số**, không phải mức tăng TBS. Với 1 scrap/ca, cần ít nhất 141 gross để có 140 good; nhịp gross tối đa là `420/141 = 2,98 phút/cụm`, B1 vẫn đạt.

## Năm ca, chất lượng và vật tư

Với B1, `T = 420(1−d)`; `G_max = floor(T/2,9)`; bảng **đặt** `G = G_max` để thử trường hợp chạy bằng năng lực tính toán; `Q = G−1`; `Δ = Q−140`. Không gọi `G/G_max` là utilization thực đo.

| Ca | T (phút) | Gross G | Good Q | Δ so 140 |
| --- | ---: | ---: | ---: | ---: |
| 1 | 420,0 | 144 | 143 | +3 |
| 2 | 411,6 | 141 | 140 | 0 |
| 3 | 403,2 | 139 | 138 | −2 |
| 4 | 420,0 | 144 | 143 | +3 |
| 5 | 378,0 | 130 | 129 | −11 |
| **Tổng** | **2.032,8** | **698** | **693** | **−7** |

Ở ca 5, nhịp sơ bộ `378/140 = 2,70`; `n_min = ceil(8,4/2,70) = 4`. Ba trạm không thể đạt mục tiêu nếu các điều kiện khác giữ nguyên. Xét 1 scrap, nhịp gross cần chặt hơn: `378/141 ≈ 2,68`.

Cùng 698 gross: `698 = 676 qua lần đầu + 22 lỗi`; `22 = 17 sửa thành công + 5 scrap`; `Q = 676+17 = 698−5 = 693`. Vì vậy `FPY = 676/698 = 96,85%`, `Y_final = 693/698 = 99,28%`, đạt kế hoạch `693/700 = 99,00%`. Vật tư: `700 bộ = 698 bộ dùng + 2 bộ chưa dùng`; dòng sản phẩm riêng: `698 gross = 693 good + 5 scrap`.

Mục tiêu 700 good với 1 scrap/ca cần 705 gross và 705 bộ trong năm ca, nhưng năng lực lịch B1 chỉ 698 gross và đầu tuần cấp 700 bộ. Kế hoạch đó không khả thi theo chính điều kiện bài toán. Nếu thêm một đợt bù 7 good, dự phòng 1 scrap thì cần 8 gross, `8×2,9 = 23,2 phút` chạy thuần và cấp thêm 6 bộ sau khi dùng 2 bộ còn. Chưa tính khởi động, QC, nhân lực hoặc giới hạn thiết bị.

**Điểm yếu:** dữ liệu A–H và mục tiêu được nhóm đặt, không có benchmark cho một cụm thực ở TBS. **Nguồn còn thiếu để kiểm tính tương đồng:** routing/thời gian trạm của một mã được phép công bố. **Câu hỏi tiếp theo:** khi viết bản nộp, nhóm muốn giữ ký hiệu A–H hay có tên công đoạn được xác minh mà không gây hiểu nhầm thời gian là của TBS?
