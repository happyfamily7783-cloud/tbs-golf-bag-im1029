# Kiểm tra bộ phân công và report mẫu TBS

Ngày kiểm: 17/11/2026. Phạm vi: bảng phân công mới, tám Docs riêng, report mẫu tiếng Anh. Đây là kiểm tra nội dung/tính toán/trình bày, không là đánh giá theo rubric giảng viên hoặc xác nhận hoạt động TBS.

## Kết quả

- Đúng tám tên/MSSV/email từ ảnh. Sheet Accounting gốc không bị sửa. Sáu người viết Phần 4–5; Đàm làm slides; Thành Khôi viết phần còn lại và tổng hợp.
- Sheet có ba tab: Phân công, Thành viên, Tài liệu chung; tám link hướng dẫn khớp đúng người. Không còn tên/phân công/link nội dung Accounting trong bảng mới.
- Native Google Docs: tám tài liệu hướng dẫn, mỗi tài liệu hai trang; đã đọc lại nội dung, kiểm heading/list/link và xem bản xuất PDF. Câu cập nhật tracker khớp quyền: các bạn báo Thành Khôi cập nhật sheet.
- Report Word và bản xuất Google Docs đều có **17 trang chính + 1 trang nguồn + 1 trang phụ lục = 19 trang**. Đã xem toàn bộ trang; không còn trang tràn chỉ có vài dòng. Hai hình tự vẽ và mười bảng có số thứ tự, đơn vị và nguồn.
- Đã cấp quyền chỉnh sửa từng Docs cho đúng người, cả nhóm xem sheet/report. Chủ sở hữu là Nguyễn Thành Khôi. Lời mời riêng cho Tuấn Khôi được gửi bằng giao diện Google Drive vì connector không hỗ trợ lời mời có thông báo cho địa chỉ này; quyền cuối đã đọc lại và xác nhận.
- Chưa có deadline, thời lượng trình bày hay phân vai thuyết trình do người dùng cung cấp. Không tự gán ngày và không tạo slides thay cho người phụ trách.

## Đối chiếu nguồn nội dung

| Luận điểm | Nguồn đã mở | Giới hạn giữ trong report |
| --- | --- | --- |
| Nhiệm vụ hệ thống thực tế/đối chiếu | Outline 2026 tr. 4, 14 | Mốc trang gốc đã được bỏ theo cập nhật người dùng 17/11 |
| Năm bước, mẫu, BOM/rập | Slide TBS 6–8 | Quy trình chung; không là routing đo cho một mã túi golf |
| IQC và phản hồi mua hàng/nhà cung cấp | Slide 9 | Quy tắc được trình bày; không là kết quả lỗi đo được |
| 20/50, inline, 100% và audit | Slide 10–11 | Không cộng mốc lồng nhau; phân biệt kiểm đơn vị với audit lô |
| Bối cảnh túi golf, mẫu/kỹ thuật, bảng kế hoạch | Ba file ghi chép gốc đã trích vào source_extracts.json | Không tự đồng nhất ghi chép với quan sát trực tiếp |
| Jobbing và hồ sơ công việc | C4 tr. 3, 11 | Tính theo yêu cầu hỗ trợ phân loại; BOM/routing riêng lẻ không đủ |
| Process design và QC hỗ trợ | C3 tr. 2–5 | Phân tích cơ chế, không chứng minh hiệu quả bàn giao |
| Nhịp, tải trạm, lower bound, balance loss | C5 tr. 18, 21, 23, 26–29 | Lower bound chưa là thiết kế triển khai khả thi |
| Capacity và utilisation | C1 tr. 40, 44, 50 | Không gán floor/quality identities như nguyên văn bài giảng |
| Tất cả số vận hành ở Phần 5 | Bộ S và CSV | Dữ liệu nhóm dựng; không là số TBS |

## Kiểm số học độc lập

W=8,4. B0 tải 2,0/3,4/3,0; c=3,4; gross=123; L=17,65%. B1 tải 2,9/2,9/2,6; c=2,9; gross=144; L=3,45%. Giữ nguyên bộ S.

Năm ca: 2.032,8 phút khả dụng; 698 gross; 22 lỗi đầu; 17 sửa thành công; 5 scrap; 693 good; mục tiêu 700; thiếu 7. FPY 96,85%; yield sau sửa 99,28%; attainment 99,00%. Tất cả cân bằng theo ca và cùng cohort đều khớp CSV.

Vật tư: 700 bộ=698 bộ dùng+2 bộ còn. 700 good với 5 scrap cần ít nhất 705 gross/705 bộ; không khả thi theo lịch. Đợt bù riêng có thêm 1 scrap cần 8 gross, 23,2 phút chạy thuần, thêm 6 bộ. Tổng sau đợt bù là 706 gross/700 good với 6 scrap; khác phạm vi với yêu cầu 705 gross trong năm ca.

Ngưỡng suy từ S: 141×2,9=408,9 phút; d tối đa khoảng 2,64%, hay 11,1 phút mất. Floor theo từng ca giữ tổng 698; không thay bằng floor sau gộp phút. Đây là phép suy từ đầu vào cũ, không thêm số đo vận hành.

## Giới hạn còn lại và tự rà nghiên cứu

**Một nhận định cần giữ yếu:** khả năng áp dụng B1 trên chuyền thật chưa được chứng minh vì thiết bị/người linh hoạt và rework ngoài chuyền là giả định mạnh.

**Một nguồn còn thiếu:** hồ sơ cùng mã liên kết mẫu duyệt, phiên bản BOM/rập, chỉ dẫn sản xuất và điều kiện máy/người. Thiếu này giới hạn đánh giá thực nghiệm, không cản trở hoàn thành mẫu theo phạm vi đã chốt.

**Một câu hỏi giúp tăng độ chắc:** chi tiết nào trong ghi chép bàn giao/bảng kế hoạch là nhóm tận mắt thấy, chi tiết nào là lời hướng dẫn? Không cần hỏi lại giới hạn trang đã được người dùng giải quyết.

Không cam kết điểm số, hiệu quả QC hay phần trăm cải thiện TBS. Report mẫu dùng nguồn học phần/công ty/ghi chép đã có; không thêm số liệu doanh nghiệp trên web hoặc sự kiện chưa kiểm.

## Rà lần hai và sửa trực tiếp — 17/11/2026

Đã đối chiếu lại nguồn gốc và sửa 20 đoạn/ô/ghi chú trong Word, Markdown và Google Docs hiện có. Trọng tâm: giới hạn suy luận jobbing, trình tự chuẩn bị BOM/vật tư, nội dung kiểm 20/50, AQL hằng ngày so với final audit, giả định WIP, lower bound theo gross có scrap, đơn vị idle station-time và phân biệt vật tư còn dư ở 698 gross với thiếu so với mục tiêu 705 gross. Không thay đầu vào bộ S; kết quả 693/700 và các phép tính chính đều được tính lại và giữ nguyên.

Bản xuất mới của cả Word và Google Docs vẫn có 17 trang chính + 1 nguồn + 1 phụ lục; nội dung hai bản khớp nhau. Chi tiết sửa, nguồn đối chiếu và giới hạn còn lại: [REVIEW_AND_CORRECTIONS_EN.md](review_second_pass/REVIEW_AND_CORRECTIONS_EN.md). Bằng chứng số học/cấu trúc: [arithmetic_and_structure_check.json](review_second_pass/arithmetic_and_structure_check.json).

## Đồng bộ hướng dẫn từng người sau rà lần hai — 17/11/2026

Đã cập nhật trực tiếp cả tám Google Docs hướng dẫn theo report sửa, gồm sáu Docs Phần 4–5, Docs tổng hợp của Thành Khôi và Docs slides của Đàm. Đã đọc lại, xác nhận đầy đủ thay thế, giữ heading/list/link sheet và thêm link report chuẩn. Bản xuất của tám Docs vẫn hai trang/tài liệu; đã xem đủ 16 trang, không tràn trang hoặc ký tự thay thế. Chi tiết và giới hạn: [SYNC_CHECK.md](guide_sync_2026-11-17/SYNC_CHECK.md).

