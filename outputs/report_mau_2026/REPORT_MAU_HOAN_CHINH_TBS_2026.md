# Phân tích bàn giao từ phát triển mẫu đến sản xuất túi golf tại TBS

Manufacturing System 2026 · Bản mẫu nội dung · Ngày tham quan 05/11/2026

## 1 Mở đầu

Chuyến tham quan TBS ngày 05/11/2026 đặt ra một vấn đề cụ thể về tổ chức sản xuất: một yêu cầu của khách hàng phải được chuyển thành mẫu được duyệt, tài liệu kỹ thuật, vật tư phù hợp và hướng dẫn thực hiện trước khi tạo ra sản phẩm hoàn chỉnh. Báo cáo này phân tích các điểm bàn giao đó trong bối cảnh túi golf, dựa trên tài liệu doanh nghiệp trình bày và ghi chép của nhóm. Thay vì xem từng phòng ban riêng lẻ, nhóm theo dõi mối liên hệ giữa phát triển mẫu, chuẩn bị vật tư, sản xuất và kiểm soát chất lượng. [5–7]

Câu hỏi nghiên cứu là: **Thông tin kỹ thuật, mẫu được duyệt và vật tư được chuyển từ phát triển mẫu đến sản xuất như thế nào; các bước kiểm tra hỗ trợ việc bàn giao ra sao? Khi có đầy đủ dữ liệu thời gian cho một cụm may/ráp, cách phân việc ảnh hưởng thế nào đến chu kỳ và số cụm tốt?** Câu hỏi thứ nhất được trả lời bằng case TBS; câu hỏi thứ hai bằng bộ dữ liệu S do nhóm xây dựng cho cụm G‑01. Các kết quả định lượng của G‑01 chỉ thuộc mô hình này. [8]

Theo đề cương môn học, báo cáo nhóm cần nghiên cứu một hệ thống thực tế và so sánh lý thuyết với thực hành. Vì vậy, trọng tâm của bài là đối chiếu nguyên tắc tổ chức công việc với chứng cứ từ case. Phần tính toán bổ sung một ví dụ có thể kiểm tra về cân chuyền và lập kế hoạch, trong điều kiện doanh nghiệp không cung cấp dữ liệu vận hành chi tiết của chuyền. [1, tr. 4, 14]

## 2 Nguồn tài liệu và phương pháp

Báo cáo sử dụng bốn nhóm nguồn với vai trò khác nhau. Đề cương và bài giảng cung cấp yêu cầu nghiên cứu, khái niệm và công thức. Slide TBS cung cấp quy trình cùng các quy tắc kiểm tra do doanh nghiệp trình bày. Ghi chép tham quan bổ sung bối cảnh phòng phát triển, phòng mẫu, kho và khu sản xuất túi golf. Bộ S cung cấp các đầu vào do nhóm đặt để thực hành phân tích. [1–8]

Nhóm thực hiện ba bước. Trước hết, hệ thống hóa luồng công việc và phân biệt luồng thông tin với luồng vật tư, sản phẩm. Tiếp theo, đối chiếu case với Chương 3 về thiết kế quá trình, Chương 4 về jobbing và hồ sơ công việc. Cuối cùng, áp dụng Chương 5 cho hai cách phân cùng tám phần việc vào ba trạm, rồi kiểm tra đầu ra tốt và vật tư qua năm ca. [2–4]

Trong cách sử dụng chứng cứ, “TBS trình bày” chỉ một nội dung trên slide; “ghi chép của nhóm nêu” chỉ thông tin được ghi sau chuyến đi; “phân tích của nhóm” chỉ cách giải thích bằng lý thuyết. Ghi chép chưa phân biệt nhất quán điều tận mắt thấy với lời hướng dẫn, nên báo cáo không tự chuyển các nội dung ấy thành quan sát đã xác nhận. Các bảng số trong Phần 5 đều ghi nguồn là mô hình S. Những giới hạn này xác định mức độ kết luận có thể bảo vệ, thay vì được dùng để điền thêm thông tin chưa có.

<!-- PAGEBREAK -->

## 3 Hệ thống được nghiên cứu tại TBS

### 3.1 Phạm vi case và luồng công việc

Đối tượng nghiên cứu là quá trình liên kết từ phát triển mẫu đến sản xuất trong bối cảnh túi golf được nhóm ghi nhận. Slide doanh nghiệp giới thiệu quy trình mảng túi xách ở mức tổng quát, gồm năm bước: nhận phát triển, may mẫu, kiểm vật tư đầu vào, sản xuất và xuất hàng. Sơ đồ dưới đây tái dựng năm bước đó; các luồng chi tiết là sự tổng hợp từ slide 6–11. Sơ đồ không phải routing đã được đo của một mã túi golf cụ thể. [5, slide 6–11; 6]

{{PROCESS_FIGURE}}

Hình 1. Năm bước và các luồng bàn giao. Nhóm tự vẽ từ tài liệu TBS [5, slide 6–11]; bối cảnh túi golf từ ghi chép [6–7]. Các nhánh thể hiện quan hệ công việc, không biểu thị thời lượng hay mọi bước diễn ra tuần tự.

### 3.2 Từ yêu cầu khách hàng đến mẫu được duyệt

Ở bước nhận phát triển, TBS trình bày việc tiếp nhận yêu cầu và tài liệu kỹ thuật, phát hành BOM và đặt vật tư. BOM là bảng xác định các vật tư, thành phần cần cho mã sản phẩm. Ở bước may mẫu, yêu cầu được triển khai thành rập, mock-up và mẫu hoàn chỉnh để gửi khách hàng duyệt. Slide 8 liệt kê PD grid, Matrix, BOM, phiếu duyệt mẫu và các hồ sơ nội bộ như rập giấy, bảng kiểm chi tiết, phiếu review và bảng swatch vật tư. [5, slide 6–8]

Các tài liệu này phục vụ những quyết định khác nhau. Rập cụ thể hóa hình dạng và kích thước chi tiết; BOM xác định thành phần vật tư; mẫu và hồ sơ review ghi nhận yêu cầu cần đối chiếu khi hoàn thiện thiết kế. Về mặt phân tích, đầu ra của phát triển mẫu vì thế gồm cả vật thể mẫu và thông tin có thể chuyển giao. Nếu chỉ chuyển mẫu mà thiếu phiên bản tài liệu tương ứng, bộ phận tiếp theo có thể thiếu căn cứ để xác định chi tiết nào đã được chốt. Đây là rủi ro vận hành được nhóm suy ra từ quan hệ tài liệu, chưa phải sự cố đã được ghi nhận tại TBS. [3, tr. 11; 5, slide 8]

Slide 8 nêu khoảng 14 ngày trung bình cho một mẫu; slide 7 trình bày riêng một lịch triển khai đơn mẫu với các mốc N+. Hai thông tin chưa được xác nhận có cùng loại lệnh và cùng điểm bắt đầu, kết thúc. Báo cáo giữ nguyên phạm vi nguồn, không cộng các mốc thành một lead time mới hoặc suy ra tỷ trọng chờ trong 14 ngày. [5, slide 7–8]

<!-- PAGEBREAK -->

### 3.3 Chuẩn bị vật tư và kiểm tra đầu vào

Trong sơ đồ IQC của TBS, vật tư về kho được chuyển sang kiểm tra trước khi cấp cho sản xuất. Với vật tư không đạt, slide quy định IQC thông báo bộ phận mua hàng kèm mẫu lỗi để làm việc với nhà cung cấp; kết quả được ghi theo PO, tức đơn đặt hàng. Với vải và da, slide cũng nêu việc chuyển kết quả cho bộ phận cắt và kế hoạch. Như vậy, đầu ra IQC gồm cả quyết định xử lý vật tư và thông tin cho bộ phận sử dụng. [5, slide 9]

Slide 9 trình bày các tiêu chí khác nhau cho phụ liệu, vải, da và màu sắc. Ví dụ, tài liệu nêu lấy mẫu 10% mỗi lô phụ liệu và loại lô khi tỷ lệ lỗi từ 3%; phần vải, da có kiểm theo hệ thống 4 điểm. Đây là quy tắc được giới thiệu trong tài liệu, không phải số liệu lỗi của một lô nhóm kiểm tra. Báo cáo không dùng các ngưỡng này để tính tỷ lệ phế phẩm hay số thành phẩm tốt của TBS. [5, slide 9]

Ghi chép tham quan đề cập việc đối chiếu vật tư với mẫu chuẩn, kế hoạch cấp vật tư và thông tin BOM. Do chưa có hồ sơ một đơn hàng xuyên suốt từ BOM đến phiếu cấp phát, nhóm chỉ sử dụng các nội dung này để bổ sung bối cảnh bàn giao; chưa đánh giá được độ chính xác tồn kho hoặc thời gian đáp ứng vật tư. [6–7]

### 3.4 Sản xuất và các điểm kiểm soát chất lượng

TBS trình bày bước sản xuất gồm cắt, may, hoàn thiện và kiểm soát chất lượng trên chuyền. Slide 10 bắt đầu bằng họp tiền sản xuất để nhận diện công đoạn khó và lỗi tiềm ẩn từ mẫu PP. Sau đó là kiểm 20 sản phẩm đầu về kiểu dáng, tay nghề và thông số; kiểm 50 sản phẩm đầu để duyệt tay nghề; kiểm inline hằng ngày ít nhất 5 sản phẩm mỗi công đoạn mỗi ca; kiểm 100% cuối chuyền và hoạt động audit lấy mẫu. [5, slide 6, 10]

Những điểm kiểm này cho thấy tài liệu bố trí việc đối chiếu yêu cầu ở nhiều thời điểm. Kiểm sản phẩm đầu hướng đến vấn đề xuất hiện khi triển khai ban đầu; inline theo dõi trong quá trình; kiểm cuối chuyền xử lý sản phẩm trước khi chuyển tiếp. Tuy nhiên, số lần hoặc phạm vi kiểm chưa cho biết có bao nhiêu lỗi được phát hiện, bao nhiêu lỗi tái diễn và bao nhiêu sản phẩm thoát lỗi. Muốn đánh giá các kết quả đó cần hồ sơ thực tế cùng mã, lô và kỳ. [5, slide 10; phân tích của nhóm]

### 3.5 Kiểm hàng cuối và bàn giao xuất hàng

Ở bước xuất hàng, TBS trình bày final audit lấy mẫu theo AQL trên từng PO, kiểm kiểu dáng, tay nghề, thông số và đóng gói. Sau đó là phân thùng theo đích, xác nhận thông tin, booking vận chuyển, nhập kho thành phẩm và xuất hàng. Final audit là bước riêng với kiểm 100% cuối chuyền; báo cáo không gộp hai bước này thành một phép kiểm hoặc xem kết quả lấy mẫu là bằng chứng mọi sản phẩm đều không có lỗi. [5, slide 10–11]

Xuyên suốt năm bước, vấn đề nghiên cứu là sự khớp nhau giữa mẫu, yêu cầu kỹ thuật, vật tư và sản phẩm theo đơn hàng. Các bước hỗ trợ như kiểm tra, lưu hồ sơ và phản hồi cần được phân tích cùng công việc gia công, bởi chúng cung cấp căn cứ để quyết định có chuyển đầu vào hoặc sản phẩm sang bước tiếp theo hay không. [2, tr. 2–3; 5, slide 6–11]

<!-- PAGEBREAK -->

## 4 Đối chiếu lý thuyết với thực tế

### 4.1 Phát triển mẫu và đặc điểm của jobbing

Chương 4 mô tả jobbing qua sản lượng rất nhỏ, sản phẩm ít tiêu chuẩn hóa và đáp ứng yêu cầu riêng; đồng thời nhấn mạnh hồ sơ routing, BOM, phiếu công việc và yêu cầu nguồn lực. Dùng các tiêu chí này cho case cần chọn đúng đơn vị phân tích. Báo cáo xem xét một công việc phát triển mẫu, thay vì xếp toàn bộ nhà máy vào một loại hình sản xuất. [3, tr. 3, 11]

Điểm tương đồng thứ nhất nằm ở đầu vào theo yêu cầu. Trong slide TBS, công việc bắt đầu từ yêu cầu và tài liệu khách hàng, sau đó mới phát triển rập, kiểm mock-up và điều chỉnh mẫu. Trình tự này phù hợp với đặc điểm xử lý một yêu cầu cụ thể hơn là chỉ lặp lại sản phẩm đã hoàn toàn ổn định. Ghi chép cũng nêu vai trò phối hợp giữa PD, người phát triển rập và kỹ thuật sản phẩm. [5, slide 7–8; 6, giai đoạn 1–2]

Điểm tương đồng thứ hai là vai trò của hồ sơ công việc. C4 không chỉ mô tả jobbing bằng số lượng nhỏ mà còn đề cập việc xác định vật tư, công cụ, lao động và thiết bị cần thiết. Trong case, BOM, rập, bảng kiểm chi tiết và phiếu review tạo thành những đầu vào khác nhau để triển khai mẫu. Sự phù hợp nằm ở cơ chế chuyển một yêu cầu riêng thành tài liệu có thể thực hiện và kiểm tra, thay vì chỉ ở việc có một phòng mẫu. [3, tr. 11; 5, slide 8]

Điểm thứ ba là yêu cầu phản hồi trong khi phát triển. Slide 8 có review mock-up, hoàn thiện rập theo góp ý, may mẫu hoàn chỉnh và review hằng ngày. Các bước review cho phép nhận diện yêu cầu cần sửa trước khi mẫu được dùng làm căn cứ tiếp theo. Về vận hành, điều này đặt ra yêu cầu quản lý thay đổi: người nhận tài liệu cần biết rập và BOM nào tương ứng với mẫu đang được duyệt. Nguồn hiện có mô tả các hồ sơ và hoạt động review, nhưng chưa cho biết cơ chế khóa phiên bản hoặc tỷ lệ sai lệch tài liệu tại TBS. [5, slide 8; phân tích của nhóm]

Cũng có hai giới hạn khi áp dụng khái niệm jobbing. Thứ nhất, tài liệu bài giảng lấy Q = 1 làm một đặc trưng, trong khi nguồn case chưa xác định số lượng của từng lệnh mẫu. Một loại mẫu hoặc đơn gửi nhiều đích có thể khác với một sản phẩm đơn chiếc. Thứ hai, một số tài liệu và thao tác làm mẫu có thể được tái sử dụng; slide 8 còn phân biệt thời gian làm rập mẫu lặp lại với mẫu mới. Vì vậy, không thể mặc định mỗi job đều hoàn toàn mới hoặc không có tiêu chuẩn hóa. [3, tr. 3; 5, slide 7–8]

Nhận định có thể rút ra là **phát triển mẫu của TBS có những đặc điểm tương đồng với jobbing ở yêu cầu riêng, nhu cầu phối hợp và hồ sơ cho từng công việc**. Kết luận này không xác lập Q = 1 cho mọi lệnh và không phân loại toàn bộ hệ thống sản xuất. Bài học vận hành là tính linh hoạt ở giai đoạn mẫu cần đi cùng việc ghi rõ đầu vào, kết quả review và phiên bản đầu ra; nếu không, linh hoạt có thể làm tăng số cách hiểu khi bàn giao.

<!-- PAGEBREAK -->

### 4.2 Chuyển mẫu được duyệt thành đầu vào sản xuất

Theo Chương 3, thiết kế quá trình cần cân nhắc cấu trúc sản phẩm, chất lượng, thiết bị và sản lượng; các quyết định liên quan còn gồm chọn quá trình, bố trí phương tiện và hoạch định nhân lực. Chương 4 bổ sung rằng hồ sơ routing phải giúp xác định nguồn lực để hoàn thành các phần việc. Từ đó, mẫu được duyệt mới là một phần của điều kiện sẵn sàng sản xuất. [2, tr. 4–5; 3, tr. 11]

Trong case TBS, mối liên hệ thể hiện qua việc phát hành BOM, phát triển rập, hoàn thiện mẫu và kiểm vật tư trước sản xuất. Slide 7 còn nhắc upload BOM và routing trong một lịch chạy mẫu cụ thể; ghi chép giai đoạn phòng mẫu nêu việc kỹ thuật sản phẩm lập bảng quy trình. Những nguồn này hỗ trợ nhận định rằng quá trình phát triển tạo ra thông tin để công việc có thể chuyển sang bước sau. Chúng chưa đủ để khẳng định bộ phận R&D tự quyết định toàn bộ máy, mặt bằng hoặc nhân lực của chuyền. [5, slide 7–9; 6, giai đoạn 2]

Có thể phân tích bàn giao qua ba câu hỏi. **Bộ phận tiếp theo nhận gì?** Với kỹ thuật, đó là mẫu, rập và thông tin yêu cầu tương ứng; với vật tư, đó là mã, đặc tính và nhu cầu từ BOM; với chất lượng, đó là tiêu chí đối chiếu. **Điều kiện nào cho phép chuyển tiếp?** Slide thể hiện việc duyệt mẫu, kiểm vật tư và họp tiền sản xuất. **Ai nhận thông tin khi có lệch?** Slide IQC xác định mua hàng làm việc với nhà cung cấp, đồng thời chuyển kết quả liên quan cho cắt và kế hoạch. [5, slide 6–10]

Điểm phù hợp với lý thuyết là sản phẩm được triển khai thông qua các đầu vào có cấu trúc. Một mẫu đạt hình thức chưa tự giải quyết được việc vật tư đã đúng loại hay người vận hành đã có yêu cầu kỹ thuật tương ứng. Chẳng hạn, nếu vật tư khác mẫu màu chuẩn, chỉ có BOM về số lượng là chưa đủ để quyết định sử dụng; cần thêm đối chiếu chất lượng và cách xử lý. Đây là ví dụ phân tích của nhóm về chức năng các hồ sơ, không phải một lô lỗi tại TBS. [2, tr. 5; 5, slide 8–9]

Điểm chưa xác định là cách bảo đảm tính đồng bộ giữa các đầu vào. Slide và ghi chép nhắc nhiều tài liệu, nhưng nhóm chưa có bộ hồ sơ cùng một mã để đối chiếu phiên bản, thời điểm phát hành và người nhận. Vì thế, “có BOM”, “có routing” hoặc “có hệ thống quản lý” chưa đủ để kết luận bàn giao hiệu quả. Để kiểm nhận định này cần một vết theo dõi cho phép nối yêu cầu, mẫu duyệt, rập, BOM và lệnh sử dụng thực tế; không nhất thiết phải tiếp cận số liệu toàn nhà máy.

Từ đối chiếu trên, bài học là **điểm bàn giao phải có đầu ra xác định và điều kiện chấp nhận rõ**. Nhóm đề xuất kiểm tra đồng bộ mẫu–rập–BOM–tiêu chuẩn trước khi triển khai một mã. Đây là hướng tăng khả năng kiểm chứng của việc bàn giao; chưa có dữ liệu để dự báo mức giảm lỗi hoặc giảm thời gian. Đề xuất cũng không hàm ý TBS đang thiếu quy trình đó, bởi nguồn hiện tại chưa khảo sát đầy đủ việc thực hiện.

<!-- PAGEBREAK -->

### 4.3 Chất lượng như hoạt động hỗ trợ và phản hồi

Chương 3 xem kiểm soát chất lượng là một hoạt động hỗ trợ trong hệ thống sản xuất, bên cạnh bảo trì, cung cấp công cụ và vận chuyển vật tư. Cách nhìn này giúp giải thích tại sao phân tích hệ thống không dừng ở cắt, may hoặc ráp: các hoạt động kiểm tra cung cấp thông tin để quyết định đầu vào và đầu ra có thể tiếp tục được sử dụng hay không. [2, tr. 3]

Trong tài liệu TBS, các điểm kiểm được bố trí ở đầu vào, khi bắt đầu sản xuất, trong quá trình và trước xuất hàng. Bảng 1 tóm tắt chức năng theo vị trí, đồng thời phân biệt điều nguồn mô tả với kết quả chưa đo. [5, slide 9–11]

Bảng 1. Chức năng các điểm kiểm được TBS trình bày

| Điểm kiểm | Đối tượng và chức năng | Chứng cứ còn thiếu để đánh giá kết quả |
| --- | --- | --- |
| IQC | Vật tư trước cấp phát; đối chiếu tiêu chí đầu vào | Hồ sơ lô, kết quả kiểm và xử lý vật tư |
| 20 và 50 sản phẩm đầu | Kiểu dáng, tay nghề, thông số; duyệt trước chạy đại trà | Mã/lô, lỗi phát hiện và quyết định xử lý |
| Inline | Kiểm trong quá trình; ít nhất 5 sản phẩm/công đoạn/ca theo slide | Nhật ký kiểm, tỷ lệ phát hiện và tái diễn |
| Kiểm 100% cuối chuyền | Sàng lọc đầu ra, chuyển xử lý và truy nguyên nhân | Số kiểm, lỗi, sửa và scrap cùng kỳ |
| Final audit theo PO | Lấy mẫu kiểm thành phẩm và đóng gói trước xuất hàng | Kế hoạch lấy mẫu, kết quả và quyết định lô |

Nguồn: nhóm tổng hợp từ [5, slide 9–11]. Cột cuối là yêu cầu chứng cứ do nhóm đề xuất, không phải kết luận doanh nghiệp thiếu hồ sơ.

Điểm có thể phân tích rõ nhất về phản hồi là IQC: vật tư không đạt đi kèm thông báo cho mua hàng và mẫu lỗi để xử lý với nhà cung cấp. Trường hợp này cho thấy kiểm tra cần dẫn đến một quyết định và một đầu mối hành động, thay vì chỉ tạo kết quả đạt/không đạt. Ở cuối chuyền, slide nhắc xử lý hàng lỗi và truy nguyên nhân, nhưng chưa chỉ ra toàn bộ đường đi của phản hồi cho từng loại lỗi. Vì vậy, việc phân công kỹ thuật xử lý lỗi phương pháp hoặc PD xử lý lệch yêu cầu được xem là đề xuất của nhóm. [5, slide 9–10]

Các con số kiểm tra cũng cần được đọc đúng. “20 sản phẩm đầu” và “50 sản phẩm đầu” có thể có phần trùng nếu cùng một lô; nguồn chưa đủ để cộng thành 70 sản phẩm khác nhau. Quy tắc inline không được nhân với tám nhãn A–H của mô hình S, vì A–H chưa được xác định là tám công đoạn QC thực tế. Kiểm 100% mô tả phạm vi kiểm cuối chuyền, không đồng nghĩa xác suất bỏ lọt bằng không. [5, slide 10; 8]

Kết luận của mục này là **TBS trình bày một thiết kế kiểm soát ở nhiều điểm cùng một số đầu mối phản hồi cụ thể**. Muốn chuyển từ mô tả thiết kế sang đánh giá hiệu quả cần kết quả kiểm có thể truy theo mã, lô và thời gian. Chỉ số “kiểm nhiều” chưa đủ thay thế bằng chứng về lỗi được ngăn, được sửa hoặc tái diễn.

<!-- PAGEBREAK -->

### 4.4 Phạm vi kết luận và câu hỏi cân chuyền

Các đối chiếu trên cho thấy lý thuyết giúp giải thích tổ chức công việc ở cấp yêu cầu, hồ sơ, bàn giao và kiểm tra. Tuy nhiên, tài liệu hiện có chưa cung cấp thời gian từng phần việc, tải từng trạm và phút khả dụng của cùng một mã–chuyền–ca. Nhóm vì vậy chưa thể xác định trạm giới hạn nhịp hoặc balance loss của một chuyền TBS. Việc ghi chép có nêu phân cụm sản xuất không thay thế được dữ liệu thời gian và ràng buộc thực hiện. [4, tr. 18–29; 6, giai đoạn 5]

Bảng 2. Kết quả đối chiếu và giới hạn theo từng nguyên tắc

| Nguyên tắc bài giảng | Nguồn case | Nhận định có thể bảo vệ |
| --- | --- | --- |
| Jobbing và hồ sơ công việc C4 tr. 3, 11 | TBS slide 7–8; ghi chép phòng mẫu | Có đặc điểm xử lý yêu cầu riêng; chưa biết Q từng lệnh mẫu |
| Thiết kế quá trình C3 tr. 4–5 | TBS slide 6–10; ghi chép kỹ thuật | Mẫu, rập, BOM và vật tư là đầu vào liên kết; chưa kiểm được tính đồng bộ từng mã |
| QC hỗ trợ quá trình C3 tr. 3 | TBS slide 9–11 | Có quy tắc kiểm ở nhiều điểm; chưa đo hiệu quả giảm lỗi |
| Chu kỳ và cân chuyền C5 tr. 18–29 | Ghi chép khu sản xuất; chưa có bộ thời gian trạm | Nêu được câu hỏi cần đo; chưa chẩn đoán mất cân bằng thực tế |

Nguồn: nhóm đối chiếu [2–7]. Các số tính từ bộ S không được dùng để bổ sung kết quả vận hành cho cột case.

Một giới hạn khác liên quan đến tiến độ. Ghi chép giai đoạn sản xuất có nêu bảng so sánh kế hoạch với thực tế, nhưng chưa phân loại rõ đây là bảng nhóm trực tiếp xem hay thông tin được giới thiệu. Báo cáo sử dụng nó như nội dung ghi chép, chưa kết luận về tần suất cập nhật, tốc độ điều chỉnh hoặc tác động lên giao hàng. Tương tự, mức trung bình 14 ngày làm mẫu không đủ để phân rã thành thời gian gia công, chờ, vận chuyển và kiểm tra khi thiếu mốc của cùng một job. [5, slide 8; 6, giai đoạn 5]

Những giới hạn này dẫn tới một câu hỏi định lượng hẹp hơn: **nếu có tám phần việc với thứ tự và thời gian xác định, giữ nguyên ba trạm thì việc đổi ranh giới phân việc làm chu kỳ thay đổi ra sao; chu kỳ mới có đủ đáp ứng kế hoạch good output hay chưa?** Đây là bài toán thích hợp với C5 về cân chuyền khi số trạm đã cho. [4, tr. 23]

Phần 5 trả lời bằng bộ số S do nhóm xây dựng. Việc đặt một cụm may/ráp, thay vì toàn bộ túi golf, giúp giữ nhất quán phạm vi của tổng thời gian 8,4 phút/cụm. Tuy nhiên, nhóm chưa có benchmark thực tế để chứng minh các thời gian này tương đồng với một cụm TBS. Giá trị của mô hình là cho thấy cách tính và cách kiểm tra một kế hoạch khi đầu vào được xác định; nó không thay cho việc đánh giá chuyền thực. [8]

<!-- PAGEBREAK -->

## 5 Phân tích định lượng cụm may ráp G‑01

### 5.1 Dữ liệu và điều kiện tính

**Nguồn toàn bộ Phần 5 là bộ S do nhóm xây dựng, đã thống nhất cho báo cáo.** G‑01 là một cụm may/ráp giả định; A–H là nhãn trung tính, không đại diện routing đã xác nhận tại TBS. Bài toán có ba trạm, một người mỗi trạm; thiết bị được giả định đa dụng và người có thể nhận các phần việc khi thay đổi ranh giới trạm. [8]

Bảng 3. Thời gian tám phần việc theo chuỗi A → B → C → D → E → F → G → H

| Việc | A | B | C | D | E | F | G | H |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Phút/cụm | 1,4 | 0,6 | 0,9 | 1,0 | 1,5 | 0,4 | 1,2 | 1,4 |

Nguồn: bộ S [8]. Tổng nội dung công việc W = 8,4 phút/cụm; mỗi việc được giao đúng một lần và giữ thứ tự A–H.

Mỗi ca có T₀ = 420 phút sau nghỉ theo kế hoạch, mục tiêu q = 140 cụm tốt và lịch gồm năm ca. Tỷ lệ d biểu thị phút mất ở cấp toàn chuyền hoặc trạm giới hạn nhịp. Kiểm đầu ra phân loại lỗi; rework hoàn tất ngoài ba trạm trong cùng ca, không dùng thêm nguyên bộ vật tư; mỗi ca có đúng một cụm scrap. WIP đầu và cuối kỳ bằng nhau, nên mô hình không tính giai đoạn lấp đầy hoặc xả chuyền. Cấp ban đầu K = 700 bộ; định mức k = 1 bộ/cụm gross. [8]

Bảng 4. Công thức sử dụng trong bài toán

| Đại lượng | Công thức và ý nghĩa |
| --- | --- |
| Phút khả dụng | T = T₀ × (1 − d), đơn vị phút/ca |
| Nhịp theo mục tiêu | c* = T/q; nếu dự phòng X scrap thì c*gross = T/(q + X) |
| Cận dưới số trạm | n_min = ceil(W/c*); chưa bảo đảm phân việc khả thi |
| Tải và chu kỳ | s_j = tổng t_i tại trạm j; c = max(s_j), phút/cụm |
| Năng lực gross | G_max = floor(T/c), số cụm nguyên trước phân loại chất lượng |
| Tỷ lệ mất cân bằng | L = (n × c − W)/(n × c) × 100% |
| Dòng chất lượng | F = G − D; D = R + X; Q = F + R = G − X |
| Vật tư | K = k × G + U, toàn bộ hai vế tính bằng bộ vật tư |

Nguồn: [4, tr. 18–29] cho cân chuyền; định nghĩa chất lượng và vật tư từ [8]. ceil là làm tròn lên, floor là làm tròn xuống. G là gross output được đặt cho lịch; D là số lỗi lần đầu; F là số qua lần đầu; R là sửa thành công; X là scrap; Q là số tốt sau sửa; U là bộ chưa dùng.

Năng lực khác với số tốt và số thực tế đo được. C1 yêu cầu xác định rõ kỳ và cơ sở capacity/utilization; với chuỗi ba trạm ở đây, không nhân năng lực đầu ra của một chuyền thêm ba lần theo số trạm. Phần lịch ca sẽ đặt G = G_max để thử trường hợp chạy bằng năng lực tính toán, chứ chưa mô hình hóa sản lượng ngẫu nhiên. [9, tr. 40–50; 8]

<!-- PAGEBREAK -->

### 5.2 Hai cách phân việc với cùng ba trạm

Phương án B0 phân AB vào trạm 1, CDE vào trạm 2 và FGH vào trạm 3. Tải tương ứng là 2,0; 3,4; 3,0 phút/cụm. Do chu kỳ bị giới hạn bởi tải lớn nhất, c_B0 = 3,4 phút/cụm; năng lực ca đủ 420 phút là floor(420/3,4) = 123 cụm gross. Tổng nội dung việc vẫn là 8,4 phút/cụm. [8]

Phương án B1 chuyển ranh giới thành ABC, DEF và GH. Ba tải là 2,9; 2,9; 2,6 phút/cụm, nên c_B1 = 2,9 phút/cụm và G_max = floor(420/2,9) = 144 cụm gross. Hai phương án giữ cùng tám việc, thứ tự và số trạm; sự khác nhau đến từ phân bổ tải, không phải giảm tổng thời gian thao tác. [8]

Bảng 5. So sánh cấu hình B0 và B1 tại 420 phút khả dụng

| Phương án | Tải trạm 1 / 2 / 3 | Chu kỳ phút/cụm | Gross/ca | L |
| --- | --- | --- | --- | --- |
| B0 | 2,0 / 3,4 / 3,0 | 3,4 | 123 | 17,65% |
| B1 | 2,9 / 2,9 / 2,6 | 2,9 | 144 | 3,45% |

Nguồn: nhóm tính từ [8] bằng công thức [4, tr. 18–29]. Gross/ca là năng lực lý thuyết của mô hình.

{{LOAD_FIGURE}}

Hình 2. Tải trạm của hai phương án. Nhóm vẽ từ bộ S [8]. Đường 3,00 phút là nhịp mục tiêu sơ bộ khi chưa dự phòng scrap.

Với B0, L = (3 × 3,4 − 8,4)/(3 × 3,4) × 100% = 17,65%; với B1, L = (3 × 2,9 − 8,4)/(3 × 2,9) × 100% = 3,45%. Mỗi tỷ lệ dùng chu kỳ của chính phương án. Phần thời gian trống do phân việc giảm từ 1,8 xuống 0,3 phút trên tổng ba trạm mỗi chu kỳ; đây không phải tỷ lệ downtime trong ca. [4, tr. 28–29; 8]

Kiểm tra mục tiêu cho c* = 420/140 = 3,00 phút và n_min = ceil(8,4/3,00) = 3 trạm. B0 có tải lớn nhất vượt mức này, còn B1 đáp ứng. Khi tính một scrap/ca, cần ít nhất 141 gross để có 140 tốt; nhịp gross tối đa là 420/141 ≈ 2,98 phút, B1 vẫn đạt trong ca đủ phút. [8]

Chênh 21 gross/ca là chênh năng lực giữa hai cấu hình của bộ số S. Không thể chuyển kết quả này thành cam kết tăng đầu ra ở TBS: việc chuyển nhiệm vụ giữa người và máy cần được kiểm tra về tay nghề, thiết bị, chất lượng, không gian và an toàn trước khi áp dụng thực tế.

<!-- PAGEBREAK -->

### 5.3 Năm ca và khả năng hoàn thành kế hoạch

Theo B1, mỗi ca có T = 420(1 − d), G_max = floor(T/2,9). Bảng 6 đặt G = G_max; với đúng một scrap/ca, Q = G − 1. Các tỷ lệ d và số lỗi đều là đầu vào của bộ S, không phải dữ liệu vận hành TBS. [8]

Bảng 6. Lịch năm ca của mô hình S

| Ca | d | T phút | Gross G | Good Q | Q − 140 |
| --- | --- | --- | --- | --- | --- |
| 1 | 0% | 420,0 | 144 | 143 | +3 |
| 2 | 2% | 411,6 | 141 | 140 | 0 |
| 3 | 4% | 403,2 | 139 | 138 | −2 |
| 4 | 0% | 420,0 | 144 | 143 | +3 |
| 5 | 10% | 378,0 | 130 | 129 | −11 |
| Tổng | — | 2.032,8 | 698 | 693 | −7 |

Nguồn: nhóm tính từ [8]. Good đã gồm rework thành công ngoài ba trạm; tổng chênh là so với 700 cụm tốt.

**Ràng buộc năng lực.** Ca 5 chỉ có 378 phút. Nhịp sơ bộ cần 378/140 = 2,70 phút; n_min = ceil(8,4/2,70) = 4. Ba trạm không đủ đạt mục tiêu chỉ bằng đổi ranh giới việc nếu giữ nguyên tổng thời gian và các điều kiện khác. Có dự phòng scrap thì nhịp cần chặt hơn: 378/141 ≈ 2,68 phút/gross. Cận dưới bốn trạm chưa tự chứng minh một bố trí bốn trạm khả thi. [4, tr. 26–27; 8]

**Chất lượng cùng một cohort.** Tổng 698 gross gồm 676 qua lần đầu và 22 lỗi. Trong 22 lỗi, 17 được sửa thành công, 5 scrap; do đó 693 tốt = 676 + 17 = 698 − 5. FPY = 676/698 = 96,85%; yield sau sửa = 693/698 = 99,28%; đạt kế hoạch = 693/700 = 99,00%. Ba tỷ lệ có ý nghĩa khác nhau. Không lấy G/G_max làm utilization đo được, vì G đã được đặt bằng G_max. [8–9]

**Vật tư và tính khả thi.** Với k = 1 bộ/gross, 700 bộ cấp = 698 bộ dùng + 2 bộ còn. Dòng sản phẩm riêng là 698 gross = 693 tốt + 5 scrap. Muốn có 700 tốt trong năm ca với một scrap/ca cần ít nhất 705 gross và 705 bộ; lịch B1 chỉ cho 698 gross, trong khi cấp ban đầu cũng chỉ 700 bộ. Vì thế mục tiêu không khả thi theo bộ điều kiện hiện tại, ngay cả khi từng ca chạy bằng năng lực tính toán. [8]

**Đợt bù có điều kiện.** Sau ca 5, để bù 7 tốt và dự phòng thêm một scrap, cần 8 gross, tương ứng 8 × 2,9 = 23,2 phút chạy thuần. Cần 8 bộ, sử dụng 2 bộ còn và cấp thêm 6 bộ. Con số này chưa gồm khởi động, nhân lực rework, kiểm tra và cấp vật tư; vì vậy chỉ là nhu cầu chạy thuần, chưa phải thời lượng tăng ca được phê duyệt. Kết quả cho thấy cân bằng tải phải được kiểm cùng lịch phút khả dụng, chất lượng và vật tư. [8]

<!-- PAGEBREAK -->

## 6 Thảo luận và đề xuất

### 6.1 Làm rõ điều kiện bàn giao

Case thực tế cho phép nhận diện các điểm cần thông tin thống nhất: từ yêu cầu đến mẫu, từ mẫu đến tài liệu kỹ thuật, từ vật tư đến sản xuất và từ kết quả kiểm đến quyết định xử lý. Nhóm đề xuất một checklist bàn giao gọn cho từng mã hoặc lần phát hành, gồm mã sản phẩm, trạng thái mẫu duyệt, phiên bản BOM/rập, tiêu chuẩn vật tư và thông tin người xử lý sai lệch. Các trường này xuất phát từ những loại đầu vào được TBS trình bày; checklist là đề xuất của nhóm, chưa phải biểu mẫu TBS đã áp dụng. [5, slide 6–10]

Đề xuất nên được đánh giá bằng một tình huống cụ thể: người nhận có xác định được bộ tài liệu tương ứng với mẫu hiện hành và biết liên hệ ai khi lệch hay không. Nếu khảo sát tiếp được cho phép, có thể đối chiếu một lần bàn giao hoàn chỉnh, ghi phần thiếu, xung đột phiên bản và thời gian cần làm rõ. Chưa có dữ liệu nền để hứa hẹn một tỷ lệ giảm lỗi hoặc thời gian. Báo cáo hiện tại không phụ thuộc vào việc có thêm chuyến đi hoặc số liệu nội bộ.

### 6.2 Nối kiểm tra với quyết định xử lý

Một điểm kiểm có ích cho điều hành khi kết quả gắn được với đối tượng và hành động tiếp theo. Dựa trên cơ chế IQC trình bày, nhóm đề xuất khi ghi nhận một lệch cần giữ mã/lô, tiêu chí không đạt, bằng chứng lỗi, người nhận xử lý và trạng thái đóng vấn đề. Với lệch vật tư, đường phản hồi IQC–mua hàng–nhà cung cấp đã có trong slide. Với lệch rập, hướng dẫn hoặc thao tác, đầu mối cụ thể cần được xác minh theo tổ chức thực tế. [5, slide 9–10]

Khi đánh giá kết quả, nên dùng số liệu cùng phạm vi. Chẳng hạn, lỗi phát hiện inline cần có số kiểm và kỳ kiểm tương ứng; rework cần tách số sửa thành công khỏi gross mới; lỗi tái diễn cần gắn cùng nguyên nhân và khoảng thời gian theo dõi. Những yêu cầu này nhằm tránh một chỉ số có vẻ tích cực nhưng không trả lời được chất lượng ở đâu hoặc quyết định nào đã thay đổi.

### 6.3 Kiểm tính khả thi trước khi phân việc

Mô hình G‑01 cho thấy đạt nhịp ở ca đủ phút chưa bảo đảm đạt kế hoạch năm ca. Trước khi chốt đầu ra, cần xác định mục tiêu là gross hay good, trừ phút mất đúng phạm vi, dự phòng scrap và kiểm đủ vật tư. Sau đó mới so tải trạm với nhịp yêu cầu và kiểm các ràng buộc thực hiện. Trình tự này giải thích vì sao B1 tốt hơn B0 trong bài toán nhưng vẫn thiếu 7 cụm tốt của lịch đã đặt. [8]

Với chuyền thực tế, bất kỳ thử nghiệm chuyển việc nào cũng cần kiểm máy, kỹ năng, điểm kiểm chất lượng, di chuyển và an toàn. Có thể so trước–sau trong các ca có cùng mã và điều kiện được ghi rõ, đồng thời theo dõi good output, rework và thời gian mất; không chỉ xem số gross. Nhóm không đề xuất áp ngay cấu hình ABC/DEF/GH cho TBS, vì A–H chưa đại diện các thao tác và nguồn lực đã xác minh. Đó là giới hạn áp dụng chính của ví dụ cân chuyền. [4, tr. 21; 8]

<!-- PAGEBREAK -->

## 7 Kết luận

Theo tài liệu TBS, đường đi từ phát triển đến sản xuất được tổ chức qua nhận yêu cầu, phát hành thông tin vật tư, làm và duyệt mẫu, kiểm đầu vào, sản xuất cùng QC, rồi kiểm hàng và xuất hàng. Đối chiếu C3/C4 cho thấy mẫu chỉ có thể trở thành căn cứ sản xuất khi gắn với rập, BOM, tiêu chí vật tư và hồ sơ triển khai tương ứng. Phát triển mẫu có đặc điểm gần jobbing ở yêu cầu riêng và phối hợp theo công việc; các cổng kiểm cung cấp điều kiện và phản hồi cho bàn giao. Nguồn hiện có chưa chứng minh mức hiệu quả thực hiện hoặc tỷ lệ giảm lỗi của một chuyền TBS. [2–7]

Với bộ S, giữ nguyên ba trạm và W = 8,4 phút/cụm, B1 giảm chu kỳ từ 3,4 xuống 2,9 phút và balance loss từ 17,65% xuống 3,45%. Tuy nhiên, khi tính năm ca, phút mất và một scrap/ca, mô hình chỉ đạt 693/700 cụm tốt. Kế hoạch còn bị ràng buộc bởi vật tư. Kết quả này minh họa việc phải xét đồng thời phân việc, phút khả dụng và good output; nó không mô tả thành tích hoặc hạn chế thực tế của TBS. [8]

Giới hạn chính của nghiên cứu là ghi chép chưa phân loại đầy đủ quan sát với lời giới thiệu, thiếu bộ hồ sơ một mã xuyên suốt và thiếu dữ liệu thời gian của chuyền. Giả định mạnh nhất của mô hình là thiết bị đa dụng, khả năng chuyển việc và rework ngoài ba trạm. Vì vậy, đề xuất phù hợp ở mức kiểm sự đồng bộ tài liệu, nối phản hồi với đầu mối xử lý và kiểm khả thi kế hoạch; chưa có cơ sở lượng hóa lợi ích tại doanh nghiệp.

### Tài liệu tham khảo

[1] Đường Võ Hùng. Manufacturing system outline 2026 261. Tài liệu môn học, tr. 4, 14.

[2] Đường Võ Hùng. Chapter 3 Process design. Bài giảng môn Manufacturing System, tr. 2–5.

[3] Đường Võ Hùng. Chapter 4 Jobbing and Batch. Bài giảng môn Manufacturing System, tr. 3, 11.

[4] Đường Võ Hùng. Chapter 5 MasProduction. Bài giảng môn Manufacturing System, tr. 18–29.

[5] TBS. Tài liệu giới thiệu sinh viên. Tệp tbs-gioi-thieu-sinh-vien.pptx được cung cấp cho nhóm, slide 6–11. Các manual được nêu trong slide chưa được nhóm kiểm tra độc lập.

[6] Nhóm sinh viên. 5_11 - THU HOẠCH TBS. Ghi chép nội bộ, các mục giai đoạn 1–5; chuyến tham quan ngày 05/11/2026.

[7] Nhóm sinh viên. Tham quan nhà máy TBS và note tham quan nhà máy 5_11. Ghi chép nội bộ của chuyến tham quan ngày 05/11/2026.

[8] Nhóm sinh viên. Bộ số liệu S cụm may/ráp G‑01. Dữ liệu giả định do nhóm xây dựng, bản thống nhất ngày 12/11/2026; tệp SYNTHETIC_CASE_DATA.md.

[9] Đường Võ Hùng. Chapter 1 Introduction. Bài giảng môn Manufacturing System, tr. 40–50, về capacity và utilization. Ký hiệu W trong báo cáo là work content, được định nghĩa riêng cho mô hình S.
