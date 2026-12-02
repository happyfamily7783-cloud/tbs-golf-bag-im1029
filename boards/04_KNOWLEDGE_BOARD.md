# Knowledge board — Phần 04: lý thuyết và case TBS

**Cập nhật 17/11/2026.** Ngày tham quan TBS: **05/11/2026**, theo xác nhận người dùng. Thầy đã bỏ giới hạn trang; nhóm chọn hướng **16–18 trang nội dung chính**, mốc 17 trang. Phần 04 dự kiến **5 trang** (4.1: 1,25; 4.2: 1,5; 4.3: 1,5; 4.4: 0,75). Đọc cùng `REPORT_FRAMEWORK_2026.md` và `report_model/DETAILED_REPORT_TEMPLATE.md`. Tab 04 của Google Doc và canvas có thể còn phân bổ cũ; lần cập nhật này chỉ sửa tài liệu Markdown cục bộ. Đây là board lập luận, không phải bản report cuối.

## Câu hỏi của phần 04

Từ yêu cầu mẫu đến sản xuất túi golf, thông tin kỹ thuật và vật tư được bàn giao qua những bước nào? Các nguyên tắc jobbing, process design và quality control giải thích các bước ấy đến đâu? Mỗi kết luận phải nêu đúng nguồn: slide TBS, ghi chép tham quan hoặc bài giảng.

## Bản đồ một dòng công việc

`Yêu cầu khách hàng → phát triển rập/BOM → làm và duyệt mẫu → chuẩn bị vật tư/IQC → cắt/may/ráp → QC trên chuyền → kiểm cuối/đóng gói`

Sơ đồ tổng hợp slide TBS 6–11 ở cấp quy trình mảng túi xách và bối cảnh túi golf trong ghi chép. Các nhánh thông tin kỹ thuật, vật tư và sản phẩm có thể diễn ra song song; không dùng sơ đồ như routing hoặc lead time đo được của một mã. Chỉ gọi một chi tiết là **quan sát trực tiếp** khi nhóm xác nhận đã thấy.

## Ba đối chiếu chính và một cầu sang công thức

| Luận điểm | Tiêu chí bài giảng | Chứng cứ case | Kết luận và giới hạn |
| --- | --- | --- | --- |
| **4.1 Phát triển mẫu mang đặc điểm jobbing** | C4 tr. 3, 11: công việc theo yêu cầu riêng, tài liệu cho từng job, định tuyến linh hoạt. | Slide 7–8: yêu cầu mẫu, BOM, rập, may mẫu, duyệt mẫu; ghi chép nói thêm về nhóm mẫu và kỹ thuật. | Có sự tương đồng về chuyển yêu cầu thành sản phẩm/tài liệu cụ thể. Chưa biết Q của từng lệnh mẫu, nên không khẳng định mọi job có Q=1 hay toàn TBS là jobbing. |
| **4.2 Mẫu trở thành đầu vào sản xuất** | C3 tr. 4–5: process design xét cấu trúc sản phẩm, chất lượng, thiết bị, sản lượng; C4 tr. 11: BOM/routing và hồ sơ job. | Slide 6–10 và ghi chép: mẫu được duyệt, BOM/rập, kế hoạch/vật tư, IQC, khu sản xuất. | Phân tích thông tin nào là tiêu chuẩn của bước sau và ai xử lý sai lệch. Không suy R&D quyết định mọi máy/layout hoặc đã đo thời gian bàn giao. |
| **4.3 Kiểm chất lượng và phản hồi** | C3 tr. 3: QC là hoạt động hỗ trợ trong hệ thống. | Slide 9–11: IQC; kiểm 20/50 đầu; inline ít nhất 5/công đoạn/ca; kiểm 100% cuối chuyền; final audit AQL theo PO. | Có thể giải thích chức năng từng bước kiểm và luồng báo lỗi. Đây là quy tắc được trình bày, chưa có tỷ lệ lỗi trước–sau để chứng minh hiệu quả. |
| **4.4 Câu hỏi cân chuyền** | C5 tr. 18–29: thời gian việc, tải trạm, cycle time, balance delay. | Ghi chép cho biết có khu sản xuất túi golf; không có thời gian trạm cùng mã. | Nêu dữ liệu cần có để tính cho chuyền thực. Phần 05 giải một bài toán **cụm may/ráp do nhóm dựng**, không xác định bottleneck TBS. |

Chương 8 tr. 2 chỉ phù hợp cho vòng **kế hoạch → thực tế → so sánh → điều chỉnh** nếu ghi chép về bảng kế hoạch/thực tế ở khu sản xuất được phân loại nguồn. Việc IQC so vật tư với tiêu chuẩn tự nó chưa chứng minh toàn bộ vòng điều hành đó.

## Cách viết đủ chiều sâu trong năm trang

1. Mở mỗi mục bằng một quyết định cụ thể: mẫu cần những tài liệu gì, ai nhận gì khi chuyển sang sản xuất, lỗi ở một bước kiểm quay về đâu.
2. Nêu một tiêu chí bài giảng và trích đúng trang/slide. Đối chiếu điểm phù hợp, điểm khác hoặc chưa rõ; giải thích vì sao nó quan trọng cho luồng việc.
3. Kết thúc bằng một câu kết luận có mức chắc chắn đúng với nguồn. “Có BOM/SAP” không tự chứng minh phối hợp hiệu quả; “kiểm 100%” không có nghĩa là không có lỗi.
4. Dùng bảng cuối phần tối đa ba cột: **Nguyên tắc bài giảng | Nguồn case | Kết luận/giới hạn**. Viết ngắn trong từng ô, không nhét số yield của phần 05 vào cột TBS.

## Nguồn chính và câu hỏi mở

- Đề cương 2026 tr. 4, 14; C3 Process Design tr. 2–5; C4 Jobbing and Batch tr. 3, 11, 23–27; C5 Mass Production tr. 18–29; C8 Costs Management tr. 2 nếu dùng.
- `tài liệu thực địa/tbs-gioi-thieu-sinh-vien.pptx`, slide 6–11; ghi chép tham quan trong cùng folder. Slide là điều công ty trình bày, không tự động là bằng chứng thực hiện trên đúng chuyền nhóm đã xem.
- Slide 8 nêu khoảng **14 ngày trung bình làm một mẫu**; slide 7 cho lịch mẫu N+. Không ghép hai phạm vi hoặc tự phân rã MLT thành thời gian xử lý/chờ khi thiếu mốc của cùng job.

**Điểm yếu còn lại:** ghi chép chưa tách nhất quán quan sát với lời hướng dẫn. **Nguồn còn thiếu:** nhật ký gốc ghi khu và người cung cấp từng thông tin. **Câu hỏi giúp kiểm:** bảng kế hoạch/thực tế trong ghi chép đã được nhóm tận mắt thấy hay nghe giới thiệu?
