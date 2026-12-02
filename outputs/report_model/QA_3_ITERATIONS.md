# Rà soát 3 vòng — case S và khung report Manufacturing System 2026

> **Cập nhật kế hoạch 17/11/2026:** Người dùng xác nhận thầy chỉ bỏ giới hạn số trang. Kế hoạch hiện hành là **16–18 trang nội dung chính, mốc 17 trang**, theo `../REPORT_FRAMEWORK_2026.md` và `DETAILED_REPORT_TEMPLATE.md`; Phần 04/05 dự kiến **5/4 trang**. Bộ S và số học giữ nguyên. Các mốc 12 trang và kiểm PDF bên dưới là lịch sử của phiên bản cũ, không xác nhận bố cục bản mới. Câu hỏi cũ về tính phụ lục/nguồn vào giới hạn 12 trang không còn áp dụng; mức kỳ vọng của thầy đối với mô hình minh họa vẫn chưa có rubric để đối chiếu.

> **Cập nhật phạm vi 09/11/2026:** File này là biên bản QA của phiên bản 08/11. Phép cộng, cân bằng dòng và kết quả số của bộ S được giữ, nhưng từ 09/11 G‑01 được định nghĩa là **một cụm may/ráp**, đơn vị đầu ra là **cụm**, không phải toàn bộ túi golf; phần 04/05 đổi từ 3/4 sang **4/3 trang**. `REPORT_FRAMEWORK_2026.md`, `SYNTHETIC_CASE_DATA.md`, `DETAILED_REPORT_TEMPLATE.md` và Google Doc đã được cập nhật. QA này không xác nhận bộ số đại diện cho TBS; cần xem file mới khi trích đơn vị hoặc diễn giải.

> **Quyết định 12/11/2026, thay cho hai điểm chờ ở bản QA 08/11:** Người dùng xác nhận chuyến tham quan TBS diễn ra **05/11/2026**. Bộ số S là **mô hình do nhóm xây dựng và đã chốt để viết báo cáo**; kết quả tính của nó được dùng theo đúng đơn vị cụm G‑01. Các ghi chú 08/11 bên dưới về “chưa xác minh ngày” chỉ mô tả trạng thái tại thời điểm rà, không còn là việc chờ hiện nay.

**Ngày rà:** 08/11/2026. **Phạm vi:** `SYNTHETIC_CASE_DATA.md`, `shift_data.csv`, `DETAILED_REPORT_TEMPLATE.md`, `REPORT_FRAMEWORK_2026.md` và Google Doc nhóm (tab 00–09). Đây là QA của **bản làm việc**, không xác nhận số vận hành TBS hoặc dự đoán điểm của báo cáo.

## Vòng 1 — truy nguồn và kiểm tra logic nền

**Đối chiếu:** đề cương 2026 tr. 4/14; bài giảng C1 tr. 40–52, C3 tr. 2–5, C4 tr. 23–27, C5 tr. 16–29, C8 tr. 2–9; slide TBS 6–11; ghi chép trong folder thực địa. Các trang bài giảng và quy tắc QC trích dẫn trong khung khớp nguồn.

**Phát hiện và sửa:**

1. Sơ đồ rút gọn đã bỏ riêng bước **May mẫu**. Đã trả về đúng năm bước trong slide 6: Nhận phát triển → May mẫu → IQC → Sản xuất → Xuất hàng. Slide trình bày quy trình túi xách tổng quát; không coi là routing đã đo trên chuyền túi golf.
2. Đã tách kiểm 100% cuối chuyền (slide 10) khỏi final audit lấy mẫu AQL từng PO (slide 11). Bước phát hiện lỗi trong S là **kiểm cuối chuyền giả định**, không mô phỏng kết quả AQL.
3. Đã bỏ phép `8×5=40` lượt inline và `200` lượt/tuần: A–H là phần việc giả định, chưa chứng minh mỗi việc là một công đoạn QC. Mốc 20/50 chỉ coi là lồng nhau **nếu cùng lô/mã**.
4. Đã bỏ ngày tham quan `05/11/2026` khỏi trích dẫn. Tài liệu chuẩn bị ghi 06/11/2026 là lịch dự kiến, ghi chép ghi 5/11 nhưng chưa xác nhận năm/ngày chính thức. **This needs verification.**
5. C8 được dùng làm khung plan–actual–compare–adjust; C3 là nguồn trực tiếp hơn cho QC như hoạt động hỗ trợ. Không dùng C8 để khẳng định hiệu quả QC tại TBS.

## Vòng 2 — tính lại và đối chiếu giữa các bản

**Kiểm tra độc lập từ CSV:** 8 việc cộng thành `W=8,4` phút/chiếc; B0 tải `2,0/3,4/3,0`, B1 `2,9/2,9/2,6`; năng lực ca đủ phút `123/144` gross; balance delay `17,65%/3,45%`. Năm ca đều thỏa `T=420(1−d)`, `G_cap=⌊T/2,9⌋`, `G_out=G_cap` **theo giả định**, `D=R+X`, `Q=G_out−X`, `Δ=Q−140`. Tổng: `G_cap=G_out=698`, `D=22`, `R=17`, `X=5`, `Q=693`, mục tiêu `700`, lệch `−7`; FPY `96,85%`, yield sau rework `99,28%`.

**Phát hiện và sửa:**

1. Không đồng nhất năng lực với output: CSV nay có `gross_capacity` và `gross_output_assumed` riêng. Trong Google Doc tab 05, `G_max` ứng với `G_cap`, còn `G` ứng với `G_out`.
2. Phương trình vật tư từng cộng trực tiếp bộ với chiếc. Nay đặt `k=1 bộ/chiếc gross`; `K_dùng=k×G_out=698 bộ`, `K_cấp=K_dùng+U=698+2=700 bộ`, với WIP đầu/cuối bằng nhau và rework không dùng thêm nguyên bộ. Dòng sản phẩm riêng là `698 gross=693 good+5 scrap`.
3. Đã định nghĩa `d` là phút mất ở cấp **toàn chuyền mô phỏng hoặc trạm giới hạn nhịp**. Không suy ảnh hưởng của dừng riêng một trạm không giới hạn nhịp bằng `T=420(1−d)`.
4. Kiểm tra khả thi trước điều độ: với 1 scrap/ca trong 5 ca, `700 good` cần ít nhất `705 gross` và `705 bộ`. Lịch B1 có năng lực `698 gross` và phân bổ ban đầu `700 bộ`. Kế hoạch S vì thế không khả thi trong 5 ca theo các giả định đã đặt; đây là điểm phân tích **của case giả định**, không phải lỗi quan sát được ở TBS.
5. Đã quét lại local/Google Doc: không còn câu khẳng định ngày tham quan 05/11/2026, phép 40/200 lượt, phương trình `K=G+U`, hoặc cách gọi mơ hồ `final QC` trong các tab đang dùng.

## Vòng 3 — xuất bản và kiểm tra trình bày

**Kiểm tra:** xuất Google Doc sang PDF và xem trực tiếp các trang công thức, bảng S1–S3 và bảng phân bổ 12 trang. Chỉ số dưới trong công thức được định dạng native; không còn ô vuông ký tự. Các bảng gốc nằm trong khổ trang, không tràn lề; S1, S2/S3 và bảng 12 trang không bị ngắt giữa các hàng cần đọc. Đã sửa một trang trắng phát sinh từ ngắt trang trước mục 5.4, rồi xuất lại. Bản Google Doc làm việc có **19 trang PDF qua nhiều tab**; con số **12 trang** là phân bổ của report sẽ viết, chưa phải độ dài hiện tại của workspace Doc.

**Kiểm tra tự động cuối:** 19 trang đều có nội dung; không có ký tự thay thế `□`/`�`; không có từ nào vượt mép trang theo bounding box của PDF. Tab 05 có 12 công thức F1–F12; tab 08 có ba bảng gốc kích thước 10×3, 3×5 và 7×5; chỉ còn một tab 05.

## Giới hạn và việc cần xác minh

- **Điểm yếu lớn nhất:** ba trạm đa dụng, người chuyển việc được và rework ngoài chuyền là giả định mạnh; không chứng minh B1 khả thi về máy, tay nghề, khoảng cách hay an toàn ở TBS.
- **Nguồn để đối chiếu thêm nếu mở rộng nghiên cứu:** routing/thời gian phần việc, phút khả dụng và số good/lỗi cùng một mã–chuyền–ca do doanh nghiệp cho phép dùng. Bộ S đã được chốt cho báo cáo hiện tại. Phạm vi áp dụng slide tổng quát trên chuyền túi golf vẫn cần ghi đúng theo nguồn.
- **Câu hỏi cho nhóm/thầy:** thầy chấp nhận tỷ trọng mô hình minh họa được gắn nhãn giả định trong report case thực tế đến mức nào, và tài liệu tham khảo/phụ lục có tính vào 12 trang không?
