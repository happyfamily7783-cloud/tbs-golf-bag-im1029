# Dàn ý chi tiết 16–18 trang — Manufacturing System 2026

**Cập nhật 17/11/2026.** Người dùng xác nhận **thầy chỉ bỏ giới hạn số trang**, không thông báo thay đổi yêu cầu khác. Nhóm chọn **16–18 trang nội dung chính**, lấy **17 trang** làm mốc viết; đây là kế hoạch biên tập, không phải rubric của thầy. Bản này thay thế dàn ý 12 trang trước đây.

Đọc cùng [khung hiện hành](../REPORT_FRAMEWORK_2026.md), [bộ số S đã chốt](SYNTHETIC_CASE_DATA.md), [QA và các cập nhật theo ngày](QA_3_ITERATIONS.md), [board Phần 04](../boards/04_KNOWLEDGE_BOARD.md) và [board Phần 05](../boards/05_FORMULA_BOARD.md). Tài liệu này hướng dẫn viết bằng tiếng Việt; **tiêu đề mục và bản report nộp dùng tiếng Anh**. Ngày tham quan đã xác nhận: **05/11/2026**.

## A. Luận đề, câu hỏi và ranh giới

**Tiêu đề đề xuất, chưa chốt:** *From Sample Development to Production: A Manufacturing-System Analysis of the TBS Golf-Bag Context with a Constructed Subassembly Illustration*.

**Luận đề làm việc:** phân tích cách yêu cầu phát triển mẫu được chuyển thành thông tin kỹ thuật và đầu vào sản xuất, cùng vai trò của các điểm kiểm chất lượng trong quy trình TBS trình bày. Mô hình G‑01 minh họa riêng vì sao phân việc, phút khả dụng, chất lượng và vật tư cần được xét đồng thời khi kiểm tra kế hoạch sản xuất.

**RQ1 — actual case:** How do technical information, approved samples, and materials move from sample development into golf-bag production, and how do quality checks and feedback support those handoffs?

**RQ2 — constructed illustration:** For a defined sewing/assembly subassembly, how does work allocation affect cycle time and theoretical capacity, and is the five-shift good-output target feasible under the stated time, quality, and material assumptions?

Giữ hai tầng phân tích rõ ràng: slide TBS mô tả quy trình mảng túi xách; ghi chép cung cấp bối cảnh tham quan túi golf; bộ S là dữ liệu nhóm xây dựng cho **một cụm may/ráp**, không phải toàn bộ túi hoặc số đo chuyền TBS. Không ghép hai tầng thành nghiên cứu trước–sau tại doanh nghiệp.

## B. Ngân sách trang và bản đồ đọc

Nội dung chính gồm Phần 1–7, **tính cả hình, bảng, chú thích thiết yếu trong các phần**. Bìa, mục lục, tài liệu tham khảo và phụ lục nằm ngoài ngân sách này theo lựa chọn biên tập của nhóm; thầy không đặt giới hạn trang. Không cần thêm executive summary khi chưa có yêu cầu hoặc nhu cầu cụ thể.

| Phần | Số trang | Vị trí dự kiến ở bản 17 trang | Sản phẩm chính |
| --- | ---: | --- | --- |
| 1. Introduction | 1 | 1 | Hai câu hỏi và ranh giới nghiên cứu |
| 2. Sources and Methodology | 1 | 2 | Bảng vai trò nguồn và các bước phân tích |
| 3. The TBS Manufacturing System | 3 | 3–5 | Bản đồ quy trình, bàn giao, điểm kiểm |
| 4. Theory–Practice Analysis | 5 | 6–10 | Ba đối chiếu có lập luận và tổng hợp giới hạn |
| 5. Quantitative Subassembly Illustration | 4 | 11–14 | Đầu vào, B0/B1, năm ca, kiểm tra khả thi |
| 6. Discussion and Recommendations | 2 | 15–16 | Kết quả tổng hợp, checklist và kế hoạch thử có điều kiện |
| 7. Conclusion | 1 | 17 | Trả lời RQ1/RQ2, đóng góp và giới hạn |
| **Tổng** | **17** | | |

Vị trí là mốc dàn bài, không bắt buộc ngắt trang giữa các tiểu mục. Phần 04/05 chiếm **9/17 ≈ 53%** nội dung chính, không phải trọng số điểm.

- **Bản 16 trang:** Phần 3 còn 2,5 trang; Phần 4 còn 4,5 trang; phần khác giữ nguyên. Rút mô tả trùng và bảng tổng hợp dài, vẫn giữ đầu vào và kết luận thiết yếu.
- **Bản 18 trang:** từ bản 17 trang, thêm 0,5 trang cho đối chiếu/cách giải thích khác có nguồn ở Phần 4 và 0,5 trang cho thiết kế checklist/thử nghiệm ở Phần 6. Không cần thêm chương hoặc dữ liệu mô phỏng mới.
- Nếu đủ ý trước mốc dự kiến, ưu tiên rõ và gọn; không tăng cỡ chữ, chèn hình trang trí hoặc lặp lý thuyết để đủ trang.

## 1. Introduction — 1 trang

**Mục đích:** người đọc biết vấn đề, lý do chọn và kết quả bài có thể cung cấp.

### 1.1 Background and Problem Focus — khoảng 0,3 trang

- Giới thiệu ngắn chuyến tham quan TBS ngày 05/11/2026 và bối cảnh sản xuất túi golf theo ghi chép.
- Đặt trọng tâm ở chuyển tiếp từ mẫu được duyệt sang tài liệu kỹ thuật, vật tư và sản xuất. Đây là góc nghiên cứu nhóm chọn, không phải bằng chứng TBS đang có lỗi bàn giao.
- Chỉ giữ thông tin doanh nghiệp cần để hiểu case. Lịch sử, khách hàng, doanh thu/công suất không phục vụ câu hỏi thì bỏ; thông tin công khai thay đổi theo thời gian phải kiểm nguồn trước khi dùng.

### 1.2 Objectives and Research Questions — khoảng 0,4 trang

Nêu ba mục tiêu: mô tả luồng việc; đối chiếu nguyên tắc học phần; minh họa kiểm tra kế hoạch bằng S. Đưa RQ1/RQ2 ở mục A. Không hứa xác định bottleneck thực tế khi không có thời gian trạm.

### 1.3 Scope and Report Structure — khoảng 0,3 trang

Giới hạn ở thông tin chuyến đi và quy trình công ty trình bày, không đại diện mọi nhà máy TBS. Giới thiệu cụm giả định G‑01 và vai trò minh họa. Dẫn đường qua mô tả hệ thống → đối chiếu → tính toán → thảo luận.

**Nguồn/đầu ra:** ghi chép, slide TBS và khung nhóm; kết thúc bằng câu hỏi nghiên cứu rõ ràng. Không cần hình/bảng ở phần này.

## 2. Sources and Methodology — 1 trang

**Mục đích:** chỉ rõ mỗi kết luận dựa vào chứng cứ nào và cách xử lý chứng cứ.

### 2.1 Evidence Base and Source Roles — khoảng 0,4 trang

**Table 1 — Evidence sources and analytical roles**, khoảng bốn dòng:

| Nhóm nguồn | Vai trò | Giới hạn |
| --- | --- | --- |
| COURSE: outline 2026, bài giảng | Mục tiêu học phần, tiêu chí lý thuyết, công thức | Yêu cầu trang cũ đã được bỏ theo cập nhật người dùng |
| TBS-DOC: slide 6–11 | Quy trình và quy tắc kiểm công ty trình bày | Không tự chứng minh thực hiện trên đúng chuyền tham quan |
| VISIT-NOTE: ghi chép chuyến đi | Bối cảnh túi golf và chi tiết được ghi lại | Tách tận mắt thấy, nghe hướng dẫn và diễn giải |
| GROUP-DATA: S và CSV năm ca | Đầu vào giả định, kiểm tra phép tính | Không là phép đo TBS |

Nếu dùng website chính thức, thêm đúng nguồn đã kiểm, năm và phạm vi; không liệt kê nguồn chưa dùng.

### 2.2 Analytical Procedure — khoảng 0,35 trang

Trình tự: phân loại thông tin → vẽ luồng sản phẩm/thông tin/vật tư → đối chiếu tiêu chí C3/C4 → xác định điều chưa tính được ở case thật → áp dụng C5/C1 cho S → kiểm gross/good/vật tư → đề xuất có điều kiện. Đây là nghiên cứu case từ nguồn hiện có, không phải khảo sát thống kê hoặc thí nghiệm trên chuyền.

### 2.3 Limitations and Reproduction of Materials — khoảng 0,25 trang

Thiếu thời gian việc và đầu ra cùng mã–chuyền–ca nên không suy quan hệ nhân quả hay hiệu quả QC. Chỉ dùng hình/tài liệu được phép; khi quyền tái sử dụng chưa rõ, ưu tiên diễn giải và sơ đồ tự vẽ ở mức phù hợp. Ghi nguồn không tự tạo quyền sao chép.

**Kết quả cần đạt:** người đọc phân biệt mô tả công ty, quan sát, phân tích và giả định trước khi gặp số liệu.

## 3. The TBS Manufacturing System — 3 trang

**Mục đích:** mô tả hệ thống đủ rõ cho Phần 4 phân tích; không dành phần này để giảng lý thuyết hay chứng minh hiệu quả vận hành.

### 3.1 Case Context and System Boundary — khoảng 0,5 trang

Xác định bối cảnh túi golf theo ghi chép, tách khỏi quy trình túi xách tổng quát trong slide. Giới hạn từ tiếp nhận phát triển mẫu đến sản xuất, kiểm cuối và xuất hàng, nhấn vào bàn giao. Tên bộ phận/chức danh chỉ dùng khi nguồn cho biết; nếu chưa rõ, mô tả chức năng thay vì tự gán quyền quyết định.

### 3.2 Process Overview and Parallel Flows — khoảng 0,75 trang

**Figure 1 — Process overview described by TBS, with technical-information and material flows.** Giữ năm bước slide 6: nhận phát triển → may mẫu → IQC → sản xuất → xuất hàng. Vẽ luồng thông tin và vật tư song song khi nguồn hỗ trợ, không ép mọi hoạt động vào một chuỗi thời gian duy nhất.

Chú thích sơ đồ nhóm tổng hợp từ slide 6–11, bối cảnh túi golf từ ghi chép. Dùng nét liền cho liên kết có nguồn, nét đứt có nhãn nếu là liên kết phân tích/đề xuất. Không gọi là routing đã đo hoặc dùng hình để tính lead time.

### 3.3 Sample Development and Production Handoffs — khoảng 1 trang

- Từ slide 7–8: yêu cầu mẫu, rập, BOM, may mẫu và duyệt mẫu. Giải thích đầu ra tài liệu/mẫu nào làm căn cứ cho bước tiếp theo.
- Nối với chuẩn bị vật tư, IQC và sản xuất từ slide 6–10 và ghi chép; không thêm quy trình phê duyệt/trách nhiệm chưa xác nhận.
- **Table 2 — Documented handoff inputs and outputs:** điểm bàn giao | thông tin/vật tư chuyển đi | bên/chức năng nhận nếu nguồn có | nguồn và điều chưa rõ. Khoảng 3–4 dòng chọn lọc.
- Nếu dùng mốc trung bình khoảng 14 ngày làm mẫu ở slide 8, giữ riêng với lịch N+ ở slide 7. Không cộng hai phạm vi hoặc tự chia thời gian xử lý/chờ.

### 3.4 Quality Checkpoints and Described Feedback — khoảng 0,75 trang

Mô tả chức năng IQC, kiểm sản phẩm đầu, inline, kiểm 100% cuối chuyền và final audit AQL theo PO. Quy tắc số ở slide 9–11 không là tỷ lệ lỗi đo được. Không cộng mốc 20/50 thành 70 sản phẩm độc lập khi chưa rõ phạm vi; không đồng nhất kiểm 100% cuối chuyền với AQL.

Đánh dấu điểm kiểm trên Figure 1 nếu dễ đọc. Chỉ vẽ đường phản hồi thực tế khi nguồn hỗ trợ; đường nhóm kiến nghị đặt ở Phần 6 và ghi rõ là đề xuất.

**Nguồn:** TBS slide 6–11, ghi chép đã phân loại. **Cầu sang Phần 4:** quy trình này cung cấp điểm đối chiếu nào với jobbing, process design và QC?

## 4. Theory–Practice Analysis — 5 trang

**Mục đích:** tạo kết luận phân tích, không chỉ đặt định nghĩa cạnh mô tả TBS.

**Khung viết chung:** câu hỏi vận hành → tiêu chí lý thuyết → chứng cứ case → giải thích điểm phù hợp/khác/chưa rõ → cách giải thích khác hoặc đánh đổi → kết luận đúng mức chứng cứ. Chỉ nhắc dữ kiện Phần 3 trong 1–2 câu khi cần.

### 4.1 Sample Development and Jobbing Characteristics — khoảng 1,25 trang

- **Câu hỏi:** ở cấp công việc phát triển mẫu, đặc điểm nào tương đồng với jobbing?
- **Nguồn:** C4 tr. 3, 11; TBS slide 7–8; ghi chép về mẫu/kỹ thuật.
- **Lập luận:** yêu cầu riêng chuyển thành rập, BOM và mẫu duyệt; giải thích vai trò hồ sơ công việc và khả năng điều chỉnh theo yêu cầu.
- **Kiểm logic:** chỉ có BOM/routing chưa đủ phân loại jobbing. Đối chiếu cả tính riêng của yêu cầu và cách tổ chức công việc; nói rõ khi thiếu cỡ lệnh/routing thực tế.
- **Kết luận:** phát triển mẫu có các đặc điểm tương đồng trong phạm vi nguồn; không suy mọi job có Q=1 hoặc toàn TBS là jobbing.

### 4.2 From Approved Samples to Production Inputs — khoảng 1,5 trang

- **Câu hỏi:** thông tin giai đoạn mẫu trở thành tiêu chuẩn/đầu vào sản xuất như thế nào?
- **Nguồn:** C3 tr. 4–5 về process design; C4 tr. 11 về BOM/routing; slide TBS 6–10 và ghi chép.
- **Lập luận:** lần theo mẫu duyệt, phiên bản rập/BOM và yêu cầu vật tư; đối chiếu đầu ra bước trước với thông tin bước sau cần. Phân tích sự phụ thuộc giữa thông tin kỹ thuật và vật tư được chấp nhận.
- **Rủi ro:** phiên bản không thống nhất hoặc thiếu đầu mối xử lý lệch là rủi ro nhóm có thể đặt ra về mặt phân tích; chỉ gọi là sự cố TBS khi có ghi nhận. Có tài liệu chưa chứng minh phối hợp nhanh/hiệu quả.
- **Đánh đổi:** tính nhất quán của thông tin và thời gian kiểm/duy trì hồ sơ cần được cân nhắc khi thiết kế checklist; chưa có số đo đánh đổi tại TBS.
- **Kết luận:** nhận diện thông tin then chốt và điểm cần rõ trách nhiệm; không suy R&D quyết mọi máy, layout hay routing.

### 4.3 Quality Control and Feedback Across the Process — khoảng 1,5 trang

- **Câu hỏi:** mỗi lớp kiểm xử lý đối tượng/rủi ro gì; thông tin lỗi cần quay về đâu?
- **Nguồn:** C3 tr. 3 về QC như hoạt động hỗ trợ; TBS slide 9–11. Phân biệt IQC, kiểm đầu, inline, cuối chuyền và AQL theo đối tượng/thời điểm kiểm.
- **Lập luận:** giải thích vai trò thiết kế từng lớp kiểm, không suy “kiểm nhiều nên chất lượng tốt”. Đường báo lỗi chưa có nguồn phải là câu hỏi cần xác minh hoặc đề xuất Phần 6.
- **Đánh đổi:** thảo luận nhu cầu nguồn lực kiểm, kiểm trùng và phản hồi kịp thời ở cấp nguyên tắc; không định lượng chi phí/mức giảm lỗi khi thiếu đầu vào.
- **C8 có điều kiện:** nếu xác minh ghi chép bảng kế hoạch–thực tế, liên hệ C8 tr. 2 với vòng plan–actual–compare–adjust. Chưa rõ nguồn thì bỏ luận điểm này, không coi QC tự chứng minh cả vòng điều hành.
- **Kết luận:** phân tích được thiết kế các lớp kiểm; chưa có cohort và kết quả vận hành để đánh giá hiệu quả thực tế.

### 4.4 Synthesis, Evidence Limits and the Quantitative Question — khoảng 0,75 trang

**Table 3 — Theory–practice synthesis:** nguyên tắc | chứng cứ case | kết luận/giới hạn, khoảng bốn dòng. Mỗi ô ngắn, có trang/slide; không đưa yield/năng lực S vào cột TBS.

Nêu dữ liệu để tính cân chuyền thật: thời gian việc và precedence cùng mã; phân trạm/người/máy; phút khả dụng; WIP; đầu ra/chất lượng cùng ca. Đây là giới hạn nghiên cứu, không phải yêu cầu tổ chức thêm chuyến đi để hoàn thành bài.

**Câu chuyển:** khi các đầu vào được định nghĩa trong bài toán minh họa, nhóm có thể kiểm ảnh hưởng phân việc và tính khả thi mục tiêu; kết quả thuộc S.

## 5. Quantitative Subassembly Illustration — 4 trang

**Mục đích:** trả lời RQ2 bằng S đã chốt; giữ nguyên tham số. Ghi đầu phần và dưới bảng số: *Source: group-constructed dataset S; not measured TBS operating data.* Dùng tên việc A–H trung tính.

### 5.1 Model Boundary, Inputs and Calculation Method — khoảng 1 trang

**Table 4 — Model inputs and operating assumptions:** A–H theo thứ tự; thời gian 1,4; 0,6; 0,9; 1,0; 1,5; 0,4; 1,2; 1,4 phút/cụm; W=8,4; ba trạm, một người/trạm; T0=420 phút sau nghỉ; q=140 cụm tốt/ca; năm ca; 700 bộ vật tư, k=1 bộ/cụm gross.

Giả định quyết định kết quả: thiết bị đa dụng, chuyển được ranh giới việc; rework ngoài ba trạm trong cùng ca; một scrap/ca; WIP đầu/cuối bằng nhau, không tính lấp đầy/xả chuyền; rework không dùng thêm nguyên bộ vật tư. d là phần phút mất cấp toàn chuyền hoặc trạm giới hạn nhịp trong mô hình.

Định nghĩa công thức cần dùng tại chỗ:

- `T=T0(1−d)`; `W=Σt_i`; tải `s_j=Σt_i` thuộc trạm j; `c=max(s_j)`.
- Nhịp sơ bộ `c*=T/q`; cận dưới `n_min=ceil(W/c*)`; có scrap X thì kiểm gross cần `q+X` và nhịp `T/(q+X)`.
- `G_max=floor(T/c)`; `L=(n·c−W)/(n·c)×100%`.
- `F=G−D`; `D=R+X`; `Q=F+R=G−X`; `K=k·G+U`.

Giải thích floor/ceil, đơn vị và gross/good. Định nghĩa tỷ lệ chất lượng khi dùng ở 5.4. Nguồn: C5 tr. 18–29, C1 tr. 40–52; cân bằng chất lượng/vật tư theo định nghĩa S. Bảng ký hiệu đầy đủ và phép thế số dài có thể ở phụ lục.

### 5.2 Comparing Two Three-Station Allocations — khoảng 1 trang

**Table 5 — B0/B1 comparison**; **Figure 2 — Station workloads under B0 and B1** chỉ thêm nếu hình làm rõ tải trạm. Nếu dùng cả hai, bảng giữ kết quả tổng hợp, hình thể hiện tải để tránh trùng.

| Phương án | Tải trạm 1/2/3, phút/cụm | c | G_max ở 420 phút | L |
| --- | --- | ---: | ---: | ---: |
| B0: AB / CDE / FGH | 2,0 / 3,4 / 3,0 | 3,4 | 123 gross | 17,65% |
| B1: ABC / DEF / GH | 2,9 / 2,9 / 2,6 | 2,9 | 144 gross | 3,45% |

Cùng W, ba trạm và precedence nhưng chia việc khác nhau làm thay đổi tải lớn nhất. Nhịp sơ bộ `420/140=3,00`; có một scrap cần 141 gross, nhịp tối đa `420/141≈2,98`. B0 không đạt; B1 đạt kiểm năng lực ca đủ phút theo giả định.

Không gọi L là downtime; chênh 21 gross/ca không phải đầu ra tăng thực đo hoặc lợi ích TBS. Số trạm tối thiểu chỉ là cận dưới, chưa chứng minh triển khai được về máy/kỹ năng.

### 5.3 Five-Shift Capacity and Assumed Output — khoảng 1 trang

**Table 6 — Five-shift planning results:** ca | T | G | Q | lệch so 140. Bảng đầy đủ gồm d, năng lực, lỗi/rework/scrap ở phụ lục.

| Ca | T, phút | G, cụm gross | Q, cụm tốt | Q−140 |
| --- | ---: | ---: | ---: | ---: |
| 1 | 420,0 | 144 | 143 | +3 |
| 2 | 411,6 | 141 | 140 | 0 |
| 3 | 403,2 | 139 | 138 | −2 |
| 4 | 420,0 | 144 | 143 | +3 |
| 5 | 378,0 | 130 | 129 | −11 |
| **Tổng** | **2.032,8** | **698** | **693** | **−7** |

Bảng **đặt G=G_max theo giả định**; không phải dự báo thực nghiệm, không suy utilization=100%. Ca 5: `378/140=2,70`, `ceil(8,4/2,70)=4`; có một scrap cần nhịp gross `378/141≈2,68`. Ba trạm không đủ để đạt mục tiêu chỉ bằng chia lại việc khi điều kiện khác giữ nguyên. Bốn trạm là cận dưới, chưa là phương án được kiểm khả thi.

Tách mục tiêu 140 từng ca với tổng 700 trong năm ca. Ca 3/5 thiếu mục tiêu ca; bù trừ thặng dư chỉ có ý nghĩa với mục tiêu tổng hoặc khi quy tắc giao hàng/tồn kho cho phép, không chứng minh từng ca đều đạt.

### 5.4 Quality, Material Balance and Target Feasibility — khoảng 1 trang

Trình bày theo chuỗi, không thêm bảng quá rộng:

1. **Cùng cohort:** `698=676 qua lần đầu+22 lỗi`; `22=17 sửa+5 scrap`; `693=676+17=698−5`. Rework thành công không là gross mới.
2. **Ba mẫu số:** FPY=`676/698=96,85%`; yield sau sửa=`693/698=99,28%`; đạt kế hoạch=`693/700=99,00%`. Chúng có ba ý nghĩa khác nhau; tỷ lệ tốt sau sửa không bảo đảm đạt mục tiêu sản lượng.
3. **Đúng đơn vị:** `700 bộ=(1 bộ/cụm)×698 cụm+2 bộ`. Dòng sản phẩm riêng: `698 gross=693 good+5 scrap`. Không cộng bộ với cụm như cùng đơn vị.
4. **Khả thi:** đúng một scrap/ca trong năm ca thì 700 good cần ít nhất 705 gross và 705 bộ. Năng lực lịch 698 gross, vật tư cấp 700 bộ; hai điều kiện cần đều không thỏa. Kết luận thuộc S.
5. **Bù có điều kiện:** sau ca 5, dự phòng thêm một scrap thì cần 8 gross để bù 7 good, tương đương 23,2 phút chạy thuần theo B1 và thêm 6 bộ sau khi dùng 2 bộ còn. 23,2 phút không là tổng thời gian tăng ca; chưa tính khởi động, QC, nhân lực hoặc vật tư phụ.

Nếu chật, chuyển phép tính chi tiết đợt bù xuống phụ lục; giữ thiếu 7 good và hai ràng buộc năng lực/vật tư trong bài chính. Không bổ sung giá thành, tiết kiệm tiền hoặc phân bố lỗi mới khi chưa có đầu vào.

## 6. Discussion and Recommendations — 2 trang

**Mục đích:** kết nối kết quả mà không chuyển S thành chẩn đoán TBS; biến khuyến nghị thành phương án có thể xem xét.

### 6.1 Integrated Findings and Their Scope — khoảng 0,5 trang

Tổng hợp theo RQ: case giúp giải thích bàn giao và thiết kế kiểm; mô hình cho thấy phải xét tải trạm, phút khả dụng, good output và vật tư cùng nhau. Tách “nguồn mô tả”, “suy luận có điều kiện” và “chưa có bằng chứng”. Không chép lại toàn bộ bảng/phép tính Phần 5.

### 6.2 Proposed Technical and Material Handoff Checklist — khoảng 0,75 trang

**Table 7 — Proposed handoff checklist**, ghi *group proposal, not an existing TBS procedure*. Cột: mục kiểm | thông tin cần xác nhận | chức năng phụ trách đề xuất | xử lý khi chưa khớp. Khoảng 4–5 dòng:

- Mẫu được duyệt và mã/phiên bản dùng làm căn cứ.
- BOM/rập và tình trạng đồng nhất phiên bản.
- Yêu cầu vật tư và tình trạng kiểm/chấp nhận đầu vào.
- Tiêu chí chất lượng áp dụng cho bước sau.
- Đầu mối xác nhận, nhận sai lệch và thông tin phản hồi.

Vai trò đề xuất cần doanh nghiệp xác nhận nếu thử áp dụng; không mô tả như quyền hạn đã kiểm chứng. Giải thích thời điểm dùng và cách tránh trùng phiếu. Lợi ích là mục tiêu cần kiểm, không cam kết giảm lỗi/lead time theo phần trăm.

### 6.3 Planning Checks and a Conditional Pilot — khoảng 0,5 trang

Trình tự đề xuất: mục tiêu good → nhu cầu gross → phút khả dụng/tải trạm → vật tư → kiểm máy/người/rework. Nếu thử ở thực tế, chọn phạm vi được phép, chốt định nghĩa dữ liệu và người ghi; theo dõi độ đầy đủ/đồng nhất hồ sơ bàn giao và sai lệch có ghi nhận. Chỉ ghi thời gian bàn giao khi có mốc bắt đầu–kết thúc thống nhất.

Đây là bước sau, **không phải thí nghiệm đã làm** hoặc điều kiện phải bổ sung trước khi hoàn thành report. So sánh trước–sau chỉ có ý nghĩa khi sản phẩm, ca và cách ghi đủ tương đồng; không tự đặt quy mô mẫu hoặc phần trăm thành công.

### 6.4 Trade-offs and Conditions for Implementation — khoảng 0,25 trang

Nêu yêu cầu người, máy, tay nghề, an toàn, không gian và nguồn lực rework trước khi chia lại trạm. Tăng trạm có thể cần thêm người/máy; mô hình chưa chứng minh lợi ích ròng hay chi phí hợp lý. Checklist cũng cần thời gian duy trì.

**Kết quả:** hai khuyến nghị có cơ sở và giới hạn: chuẩn hóa bàn giao ở cấp đề xuất; kiểm kế hoạch theo ràng buộc. Không chẩn đoán điểm yếu TBS từ số giả định.

## 7. Conclusion — 1 trang

Viết khoảng bốn đoạn ngắn, không cố lấp đầy bằng lặp bài:

1. Nhắc mục tiêu/phạm vi trong 1–2 câu.
2. Trả lời **RQ1** bằng luồng mẫu/thông tin/vật tư và vai trò các lớp kiểm theo nguồn; không gọi thiết kế kiểm là hiệu quả đã đo.
3. Trả lời **RQ2**: phân việc ảnh hưởng chu kỳ/năng lực S; B1 đạt kiểm tra ca đủ phút nhưng lịch năm ca theo giả định cho 693 good, thiếu 7 so 700. Không biến thành hiệu suất TBS.
4. Nêu giá trị ứng dụng, giới hạn và bước kiểm tiếp; chốt checklist và kiểm kế hoạch. Không đưa công thức, số liệu hay khuyến nghị mới.

## C. References — ngoài ngân sách nội dung chính

Chỉ liệt kê tài liệu đã trích, thống nhất kiểu dẫn nguồn, giữ đúng tiêu đề gốc. Đường dẫn dưới giúp truy nguồn trong workspace, không thay thế trích dẫn thư mục bản nộp:

- [Outline 2026](../tài%20liệu%20học/Manufacturing%20system%20outline%20-%202026%20-%20261.pdf), tr. 4, 14: nhiệm vụ/mục tiêu gốc; ghi riêng cập nhật bỏ giới hạn trang theo thông tin người dùng 17/11/2026, không sửa lời nguồn gốc.
- [C1 — Introduction](../tài%20liệu%20học/Chapter%201%20Introduction.pdf), tr. 40–52: capacity khi dùng.
- [C3 — Process design](../tài%20liệu%20học/Chapter%203%20Process%20design.pdf), tr. 2–5; [C4 — Jobbing and Batch](../tài%20liệu%20học/Chapter%204%20Jobbing%20and%20Batch.pdf), tr. 3, 11: tiêu chí đối chiếu đã chỉ ra.
- [C5 — MasProduction](../tài%20liệu%20học/Chapter%205%20MasProduction.pdf), tr. 18–29: phân việc, chu kỳ, cận dưới số trạm, balance delay.
- [C8 — Costs Management](../tài%20liệu%20học/Chapter%208%20Costs%20Management.pdf), tr. 2: chỉ đưa nếu thực sự dùng luận điểm có đủ nguồn ở 4.3.
- [Slide TBS](../tài%20liệu%20thực%20địa/tbs-gioi-thieu-sinh-vien.pptx), slide 6–11; ghi chép tham quan cụ thể đã dùng; bộ S do nhóm xây dựng. Không tự gán tác giả/ngày phát hành chưa có trong tài liệu.

Số trang/slide là chỉ dẫn từ khung và QA hiện có; khi viết câu trích cụ thể, mở đúng trang/slide kiểm nguyên văn và phạm vi. Nếu thêm lập luận lý thuyết vượt tài liệu hiện có, bổ sung nguồn học thuật hỗ trợ trước khi khẳng định.

## D. Appendices — chọn theo nhu cầu kiểm tra

| Phụ lục đề xuất | Nội dung | Điều giữ ở bài chính |
| --- | --- | --- |
| A. Evidence traceability | Chi tiết nguồn sơ đồ/bàn giao, ghi chép được phép dùng | Nguồn dưới hình/bảng và giới hạn chính |
| B. Full model dataset | Điều kiện S, A–H, phân trạm và CSV năm ca đầy đủ | Đầu vào quyết định; phân biệt giả định với dữ liệu TBS |
| C. Extended calculations | Thế số, cân bằng chất lượng/vật tư, đợt bù | B0/B1, 693/700, kết luận khả thi |
| D. Proposed checklist | Mẫu checklist/phiếu thử nếu dài hơn Table 7 | Logic đề xuất và điều kiện áp dụng |

Không cần đủ mọi phụ lục nếu chỉ lặp bài chính. Chỉ thêm ảnh phục vụ phân tích và được phép dùng; không tạo phụ lục để tăng tổng số trang.

## E. Trình tự viết và kiểm trước khi xuất bản

1. Chốt bảng nguồn và Figure 1; viết Phần 3/4 trước để case thực tế đủ trọng tâm.
2. Viết Phần 5 từ S/CSV đã chốt; kiểm tổng, mẫu số, đơn vị, giả định G=G_max.
3. Viết Phần 6 từ phát hiện đã có; mỗi khuyến nghị có lý do và điều kiện kiểm.
4. Viết lại Introduction/Conclusion theo nội dung hoàn thành; rà cả hai RQ đã được trả lời.
5. Dàn Word/PDF dễ đọc, kiểm số trang nội dung chính thực tế, bảng không tràn, tiêu đề không đứng lẻ, công thức không lỗi ký tự và đủ nguồn. Mốc 16–18 không là lý do ép bố cục.
6. Đọc toàn bộ PDF cuối. Kiểm bố cục bản 12 trang trước đây không xác nhận bản mới; hiện mới cập nhật kế hoạch, chưa có report 17 trang được xuất và kiểm.

**Tự rà nghiên cứu:** một lập luận còn yếu là suy khả thi triển khai B1 từ giả định thiết bị/người linh hoạt; nguồn thiếu để kiểm là routing, thời gian và ràng buộc máy/kỹ năng cùng mã–chuyền–ca được phép dùng. **Câu hỏi giúp tăng độ chắc:** chi tiết bàn giao và bảng kế hoạch–thực tế nào trong ghi chép là nhóm trực tiếp thấy, chi tiết nào là lời giới thiệu? Câu hỏi giúp phân loại chứng cứ, không cản trở viết với nguồn hiện tại.
