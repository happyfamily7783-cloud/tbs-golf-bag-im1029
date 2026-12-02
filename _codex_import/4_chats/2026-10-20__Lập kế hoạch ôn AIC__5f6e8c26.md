# Lập kế hoạch ôn AIC

Codex ID `01a1583d-90b2-7283-b2d9-87da5f6e8c26`  
Cập nhật 2026-10-20T23:05+07:00  
Thư mục `\\?\D:\học\manufactoring system`

## Khôi

dựa vào toàn bộ file trong folder tạo cho t một plan học để mai t kiểm tra AIC 40 phút&#x20;
[$superpowers:using-superpowers](<C:\Users\Nguyen Thanh Khoi\\.codex\plugins\cache\claude-plugins-official\superpowers\7.0.0\skills\using-superpowers\SKILL.md>)

## Codex (đang làm việc)

T sẽ dùng skill `using-superpowers` như m yêu cầu, rồi rà toàn bộ file trong folder để dựng plan ôn sát bài AIC 40 phút ngày mai. T sẽ tách rõ phần chắc chắn từ tài liệu, phần suy luận về dạng kiểm tra, và ưu tiên theo mức độ “ăn điểm / dễ quên / cần luyện”.

## Codex (đang làm việc)

Folder có 8 chương PDF, 2 assignment DOCX và 1 course outline. T sẽ dùng thêm skill xử lý PDF và Word để không bỏ sót bảng, công thức hay cấu trúc đề; plan sẽ bám vào chính corpus này, không tự suy diễn nội dung ngoài file.

## Codex (đang làm việc)

T đã xác nhận corpus khá lớn (347 trang PDF tổng cộng), nên sẽ không “đọc đều” theo kiểu chia thời gian ngang nhau. Bước kế tiếp là lấy scope từ outline, đối chiếu hai assignment để nhận diện dạng bài, rồi mới quét các chương nhằm xếp mức ưu tiên.

## Codex (đang làm việc)

Kết quả chính đã rõ: theo course outline, AIC 40 phút nằm sau Chapter 5 và trước Chapter 6; vì vậy scope hợp lý nhất là Chapter 1–5. Hai assignment cho thấy phần tính toán tập trung mạnh vào Chapter 1, còn Chapter 5 bổ sung line balancing; Chapter 2–4 chủ yếu là câu lý thuyết/so sánh. Chapter 6–8 là sau AIC nên tối nay không nên dành thời gian sâu cho chúng.

## Codex

Mục tiêu: ôn cho bài **AIC 40 phút ngày mai 21/10/2026**, dựa trên toàn bộ tài liệu trong folder.

Theo course outline, AIC gồm **multiple choice + writing**, chiếm 15%, được tổ chức sau Chapter 5 và trước Chapter 6. Vì vậy scope hợp lý nhất là **Chapter 1–5**. Chapter 6–8 chưa nên học sâu tối nay.

## Thứ tự ưu tiên

1. **Chapter 1 + hai Assignment — 45% thời gian**
   - Công thức, đổi đơn vị, nhận diện dữ kiện.
   - Đây là phần có nhiều bài tập nhất.
2. **Chapter 5 — 25%**
   - Mass production và line balancing.
3. **Chapter 4 — 15%**
   - So sánh Jobbing và Batch; routing, scheduling, dispatching, expediting.
4. **Chapter 2–3 — 15%**
   - Học để xử lý trắc nghiệm lý thuyết.
5. **Chapter 6–8 — không học sâu**
   - Theo lịch môn học, chúng nằm sau AIC.

## Plan tối nay — khoảng 4 giờ 30 phút

| Thời gian | Làm gì | Kết quả phải đạt |
|---|---|---|
| 15 phút | **Diagnostic không nhìn tài liệu**: viết toàn bộ công thức nhớ được và giải thích Jobbing, Batch, Mass | Xác định chính xác phần đang hổng |
| 50 phút | **Chapter 1 formula core** | Viết đúng công thức, ký hiệu, đơn vị và điều kiện dùng |
| 60 phút | **Luyện hai Assignment** | Làm được ít nhất 3 dạng tích hợp mà không nhìn lời giải |
| 10 phút | Nghỉ | Không xem slide |
| 45 phút | **Chapter 5 line balancing** | Tính được `TC`, `Nmin`, balance delay/loss và phân công theo precedence |
| 30 phút | **Chapter 2–4 active recall** | Trả lời miệng 15–20 câu lý thuyết |
| 40 phút | **Mock AIC đúng thời gian** | Hoàn thành trong 40 phút |
| 20 phút | **Error log + tờ công thức cuối** | Chỉ giữ lỗi dễ mắc và công thức trọng tâm |

### Block 1 — Chapter 1

Phải thuộc và hiểu:

- `TMLT = Σ(Ts + QTp + Tn)`
- Nếu các workstation tương đương: `TMLT = m(Ts + QTp + Tn)`
- Batch production rate: `Rp = Q/(Ts + QTp)`
- `Ca = W × S × H × Rp`
- Nếu một sản phẩm phải đi qua `N` máy: `Ca = WSHRp/N`
- `U = actual output / capacity`
- `WIP = [Ca × U/(S × H)] × TMLT`
- `Nm = WU(QTp)/(Ts + QTp)`
- `WIPR = WIP/Nm`
- `TIPR = TMLT/(N × Tp)`

Đặc biệt: slide môn học dùng:

`A = (MTBF − MTTR)/MTBF`

Đây không phải công thức availability tiêu chuẩn thường gặp trong sách khác. Khi làm AIC, nên dùng **đúng convention của giảng viên**, trừ khi đề ghi công thức khác.

Mỗi công thức phải tự trả lời được ba câu:

- Dữ kiện nào trong đề ứng với ký hiệu nào?
- Đơn vị đầu ra là gì?
- Khi nào phải chia cho số máy trong một line?

### Block 2 — Hai Assignment

Không cần làm hết mọi câu. Chọn bốn dạng này:

1. **Batch MLT + production rate**
   - Đổi phút sang giờ trước khi thay số.
   - Không đưa `Tn` vào production rate nếu công thức chỉ xét setup và processing.

2. **Capacity + utilization + WIP**
   - Tính capacity trước rồi mới tính utilization.
   - Phân biệt số máy `W`, số công đoạn/máy cần cho một sản phẩm `N`, và số line `W/N`.

3. **Availability + preventive maintenance**
   - Từ `A` và `MTTR`, đảo công thức để tìm `MTBF`.
   - Revenue improvement phải dựa trên thời gian downtime giảm, số máy và lost revenue/hour.

4. **Lot size + profit per unit time**
   - Không kết luận “batch lớn hơn luôn tốt hơn” chỉ vì profit/batch tăng.
   - Phải so sánh **profit per unit time** và **production rate**.
   - Cụm “batches are produced separately” còn mơ hồ về việc các batch có được overlap giữa các máy hay không; nếu đề AIC lặp lại cách diễn đạt này, ghi rõ giả định.

### Block 3 — Chapter 5

Phải nắm:

- Mass production cần **large and stable demand**, line balancing, reliable equipment, material handling và standardized/interchangeable parts.
- Phân biệt:
  - **Single-model line**
  - **Multi-model line**
  - **Mixed-model line**
- Công thức:
  - `TC = T/Q`
  - `Nmin = ceil(Σti/TC)`
  - Điều kiện bắt buộc: mỗi `ti ≤ TC`
  - `dj = TC − Tsj`
  - `D = N × TC − Σti`
  - `Balance loss = D/(N × TC) × 100%`
- Khi phân công work elements:
  1. Không vi phạm precedence.
  2. Tổng thời gian workstation không vượt `TC`.
  3. Ưu tiên giảm idle time.
- Nhận diện ba heuristic: **Kilbridge & Wester**, **Ranked Positional Weight**, **Largest Candidate Rule**.

### Block 4 — Lý thuyết Chapter 2–4

Học bằng cách che slide và trả lời miệng:

- Jobbing, Batch và Mass khác nhau thế nào về volume, standardization, flexibility, MLT và unit cost?
- Routing, scheduling, dispatching và expediting khác nhiệm vụ gì?
- Batch production dùng những progress review methods nào?
- Direct structure, direct plus consultation, matrix và informal structure khác nhau thế nào?
- Những yếu tố nào ảnh hưởng span of control/subordinates?
- Manual, mechanized và automated process khác nhau ra sao?
- Khi process design phải xét volume, product structure, quality, equipment và financial feasibility thế nào?

## Mock AIC 40 phút

- **Phút 0–3:** đọc toàn đề, đánh dấu câu công thức và câu lý thuyết.
- **Phút 3–13:** làm multiple choice chắc chắn trước.
- **Phút 13–35:** làm writing/calculation; luôn ghi công thức trước khi thay số.
- **Phút 35–40:** kiểm tra:
  - phút đã đổi sang giờ chưa;
  - capacity và production rate có cùng đơn vị không;
  - có nhầm `W`, `N`, `m` không;
  - percentage đã đổi sang decimal chưa;
  - kết luận có trả lời đúng câu hỏi không.

## Sáng mai — 35 phút

- 10 phút: viết lại formula sheet từ trí nhớ.
- 10 phút: làm một bài capacity–utilization–WIP.
- 10 phút: làm một mini line-balancing.
- 5 phút: đọc error log; không học thêm Chapter 6–8.

Nếu chỉ còn khoảng **2 giờ**, chỉ làm: Chapter 1 formula core → một bài Assignment tích hợp → Chapter 5 line balancing → mock 40 phút.

## Tự kiểm tra độ chắc chắn

- **Weak claim:** scope Chapter 1–5 là suy luận rất mạnh từ vị trí AIC trong course outline, nhưng outline không có câu ghi trực tiếp “AIC covers Chapters 1–5”.
- **Missing source:** chưa có đề AIC cũ, announcement trên BK-LMS hoặc rubric của giảng viên để xác nhận tỷ trọng từng chương.
- **Follow-up question:** tối nay m thực tế còn bao nhiêu giờ học và mai kiểm tra lúc mấy giờ? Có hai thông tin này t có thể chuyển plan trên thành lịch theo giờ cụ thể và tạo luôn một mock AIC 40 phút.

Nguồn đã rà:

:codex-file-citation{path="D:\học\manufactoring system\Manufacturing system outline - 2026 - 261.pdf" purpose="source"}

:codex-file-citation{path="D:\học\manufactoring system\Chapter 1 Introduction.pdf" purpose="source"}

:codex-file-citation{path="D:\học\manufactoring system\Chapter 2 Organization in Factory.pdf" purpose="source"}

:codex-file-citation{path="D:\học\manufactoring system\Chapter 3 Process design.pdf" purpose="source"}

:codex-file-citation{path="D:\học\manufactoring system\Chapter 4 Jobbing and Batch.pdf" purpose="source"}

:codex-file-citation{path="D:\học\manufactoring system\Chapter 5 MasProduction.pdf" purpose="source"}

:codex-file-citation{path="D:\học\manufactoring system\Chapter 6 Group techonology.pdf" purpose="source"}

:codex-file-citation{path="D:\học\manufactoring system\Chapter 7 Flexible manufacturing.pdf" purpose="source"}

:codex-file-citation{path="D:\học\manufactoring system\Chapter 8 Costs Management.pdf" purpose="source"}

:codex-file-citation{path="D:\học\manufactoring system\Assignments AIC.docx" purpose="source"}

:codex-file-citation{path="D:\học\manufactoring system\Assignment AIC 2.docx" purpose="source"}

## Khôi

thầy đã có thông báo chỉ thi chapter 1,2,3 nên bây giờ m cho t full study guide dựa vào file, AIC cả 2 cái để giảng bài cho t

## Codex (đang làm việc)

Ok, scope đã chốt chính thức là **Chapter 1, 2, 3**. T sẽ bỏ Chapter 4–5 khỏi guide, dùng hai AIC assignment như bộ bài tập ứng dụng cho Chapter 1, và trình bày theo kiểu “giảng từ gốc → ví dụ → bẫy → tự kiểm tra”, không chỉ liệt kê công thức. T sẽ dùng workflow đọc PDF/Word để đối chiếu từng ý với file gốc.

## Codex (đang làm việc)

T đã đối chiếu xong nội dung Chapter 2–3 và cấu trúc của cả hai assignment. Điểm quan trọng: gần như toàn bộ bài tính trong hai AIC đều là ứng dụng của **Chapter 1.7**; Chapter 2–3 không có công thức tính đáng kể, nên khả năng cao xuất hiện dưới dạng định nghĩa, phân loại, quy trình hoặc câu giải thích ngắn.

## Codex

Nhiệm vụ mới: chỉ học **Chapter 1, 2, 3**, dùng toàn bộ hai file AIC làm bài tập ứng dụng. Guide dưới đây vừa là tài liệu ôn vừa là khung để t giảng tương tác cho m.

# Bức tranh tổng thể

Ba chương trả lời ba câu khác nhau:

1. **Chapter 1 — What?** Manufacturing system là gì, gồm hoạt động nào, đo hiệu quả bằng chỉ số nào?
2. **Chapter 2 — Who?** Con người, quyền hạn và trách nhiệm được tổ chức ra sao?
3. **Chapter 3 — How?** Quy trình sản xuất hoặc dịch vụ được thiết kế và tự động hóa thế nào?

Phần tính toán trong cả hai AIC gần như tập trung vào **Chapter 1.7**. Chapter 2–3 thiên về trắc nghiệm, định nghĩa, so sánh và giải thích ngắn.

---

# Chapter 1 Introduction to Manufacturing System

Nguồn chính: :codex-file-citation{path="D:\học\manufactoring system\Chapter 1 Introduction.pdf" purpose="source"}

## 1.1 Manufacturing industries

### Manufacturing industry và process industry

| Loại | Đầu ra | Ví dụ |
|---|---|---|
| Manufacturing industry | Sản phẩm rời rạc, có thể đếm từng đơn vị | Car, mobile phone, TV, clothes |
| Process industry | Sản phẩm liên tục hoặc dạng dòng | Beverage, beer, milk, petroleum, paint |

Bẫy trắc nghiệm: “Manufacturing” trong nghĩa rộng có thể bao gồm nhiều ngành, nhưng slide phân biệt **discrete manufacturing** và **continuous process industry** dựa vào bản chất đầu ra.

### Ba vị trí trong chuỗi sản xuất

1. **Basic producer:** biến tài nguyên thiên nhiên thành nguyên liệu.
2. **Converter:** biến nguyên liệu thành bán thành phẩm hoặc linh kiện.
3. **Fabricator:** lắp ráp hoặc hoàn thiện thành sản phẩm cuối cùng đưa ra thị trường.

Ví dụ chuỗi may mặc:

`Silkworm → yarn producer → textile converter → garment fabricator → shirt`

Điểm cần nhớ: converter nằm giữa; fabricator gần khách hàng cuối nhất.

---

## 1.2 Types of production

| Tiêu chí | Jobbing Project | Batch | Mass |
|---|---|---|---|
| Volume | Rất thấp, thường `Q = 1` | Thấp hoặc trung bình | Rất cao |
| Variety | Rất cao | Trung bình | Thấp |
| Standardization | Thấp | Theo từng batch | Cao |
| Worker skill | Cao | Trung bình | Thường thấp hơn |
| Equipment | Multi-functional | Khá linh hoạt | Specialized/single-functional |
| Layout orientation | Process focus | Ở giữa | Product focus |
| Production rate | Thấp | Trung bình | Cao |

Chuỗi logic cần hiểu:

> Volume càng tăng → standardization tăng → thiết bị chuyên dụng hơn → production rate tăng → flexibility và yêu cầu tay nghề tổng quát thường giảm.

Không nên học ba loại này như ba định nghĩa rời nhau.

---

## 1.3 Functions in manufacturing

Manufacturing có năm nhóm chức năng:

1. **Processing**
   - Basic process: tạo hình dạng ban đầu.
   - Secondary process: tạo hình dạng cuối.
   - Enhance physical properties: cải thiện tính chất hoặc chức năng.
   - Finishing: hoàn thiện bề mặt, thẩm mỹ.

2. **Assembly**
   - Ghép các component thành sản phẩm cuối.

3. **Material handling**
   - Di chuyển và lưu trữ material/component/WIP.
   - Mục đích là đưa đúng vật liệu tới đúng công đoạn.

4. **Inspection and test**
   - Kiểm tra sản phẩm có đạt yêu cầu hay không.
   - Thuộc quality control.

5. **Process control**
   - Điều chỉnh từng operation và quản lý hoạt động ở cấp nhà máy.

Bẫy: manufacturing không chỉ là “processing”. Handling, inspection và control đều là chức năng của manufacturing system.

---

## 1.4 Organization and information processing

### Business functions

Ba cách đáp ứng thị trường trong slide:

- **Make to order:** sản xuất theo đơn hàng cụ thể.
- **Make to stock:** sản xuất để tồn kho rồi đáp ứng nhu cầu.
- **Forecast-based production:** lập kế hoạch từ dự báo nhu cầu.

### Product design

Tạo các tài liệu như:

- Product drawings.
- Product characteristics.
- Material requirements.

### Production planning

Dùng:

- Final product design.
- Technology/process requirements.
- Facility requirements.

để xác định sẽ sản xuất như thế nào.

### Production control

Theo dõi và kiểm tra:

- Product.
- Job.
- Process.
- Machine.
- Actual performance so với plan.

Phân biệt:

- **Planning:** quyết định trước phải làm gì.
- **Control:** theo dõi thực tế và điều chỉnh sai lệch.

---

## 1.5 Ten automation strategies

Không cần học như mười dòng rời rạc. Chia thành bốn cụm:

### Cụm 1 — Tổ chức operations

1. Specialization of operations.
2. Combined operations.
3. Simultaneous operations.
4. Integration of operations.

### Cụm 2 — Linh hoạt và dòng vật liệu

5. Increased flexibility.
6. Improved material handling and storage.

### Cụm 3 — Kiểm tra và tối ưu

7. Online inspection.
8. Process control and optimization.

### Cụm 4 — Điều khiển toàn hệ thống

9. Plant operations control.
10. Computer-integrated manufacturing — CIM.

Cách nhận diện: nếu một đáp án chỉ nói “mua máy mới” thì chưa chắc là automation strategy. Chiến lược phải mô tả cách operation hoặc toàn hệ thống được cải thiện.

---

## 1.6 Advanced manufacturing characteristics

Chín ý trong slide có thể gom thành:

- Management quan tâm nhiều hơn đến production.
- Chú trọng quality.
- Chú trọng human resources.
- Chú trọng cost.
- Xem xét specialization.
- Nhận ra hạn chế của thiết bị mass-production cũ.
- Tăng mechanization.
- Dùng computer và software trong production/operations management.
- Ứng dụng các lý thuyết quản lý hữu ích.

Phần này có khả năng ra câu “Which is/not a characteristic?”

---

# 1.7 Production concepts and mathematical models

Đây là phần quan trọng nhất của AIC.

## Bộ ký hiệu bắt buộc phân biệt

| Ký hiệu | Nghĩa |
|---|---|
| `m` | Số machine/workstation mà một batch phải đi qua |
| `W` | Tổng số machine/workstation nhà máy đang có |
| `N` | Số machine cần để hình thành một production line |
| `Q` | Batch size |
| `Ts` | Setup time cho một batch tại một machine |
| `Tp` | Processing time của một unit tại một machine |
| `Tn` | Non-operation time của batch tại một machine |
| `S` | Số shift trong kỳ |
| `H` | Số giờ trong một shift |
| `q` | Scrap/defective rate |
| `Rp` | Production rate |
| `Ca` | Capacity |
| `U` | Utilization |

Bẫy lớn nhất: nhầm `m`, `W` và `N`.

---

## A. Manufacturing lead time

Công thức tổng quát:

\[
T_{MLT}=\sum_{i=1}^{m}(T_{s,i}+QT_{p,i}+T_{n,i})
\]

Nếu các machine có thời gian giống nhau:

\[
T_{MLT}=m(T_s+QT_p+T_n)
\]

Logic:

- `Ts`: chỉ xảy ra một lần cho batch tại mỗi machine.
- `Q × Tp`: processing time của toàn batch.
- `Tn`: thời gian chờ, di chuyển, queue hoặc delay.
- Sau đó cộng qua tất cả `m` machine.

### Kiểm tra đơn vị

Nếu `Ts`, `Tn` là giờ nhưng `Tp` là phút/unit:

\[
T_p\text{ giờ}=\frac{T_p\text{ phút}}{60}
\]

Phải đổi trước khi cộng.

### Jobbing

Vì `Q = 1`:

\[
T_{MLT}=m(T_s+T_p+T_n)
\]

### Mass production

Nếu xét một unit trên một machine:

\[
T_{MLT}=T_p
\]

Nếu xét `Q` unit liên tục:

\[
T_{MLT}=QT_p
\]

---

## B. Production rate

Batch time tại một machine:

\[
T_b=T_s+QT_p
\]

Production rate:

\[
R_p=\frac{Q}{T_s+QT_p}
\]

Đơn vị thường là item/hour.

Nếu có scrap rate `q`, số unit cần đưa vào để thu được `Q` good units:

\[
Q_{\text{required}}=\frac{Q}{1-q}
\]

Khi đó:

\[
T_b=T_s+\frac{Q}{1-q}T_p
\]

Bẫy: `Tn` thuộc manufacturing lead time nhưng không tự động nằm trong công thức machine production rate của slide.

---

## C. Capacity

Một machine tạo ra:

\[
SHR_p
\]

unit trong kỳ. Với `W` machine:

\[
C_a=WSHR_p
\]

Nếu một sản phẩm phải sử dụng `N` machine để tạo thành một line:

\[
C_a=\frac{W}{N}SHR_p
\]

Trong đó `W/N` là số line.

### Demand và số machine cần thiết

Với một sản phẩm:

\[
WSH=\frac{DN}{R_p}
\]

Với nhiều sản phẩm:

\[
WSH=\sum_i\frac{D_iN_i}{R_{p,i}}
\]

Sau khi tìm `W`, nếu kết quả lẻ phải làm tròn lên vì không thể mua 0.4 machine.

---

## D. Utilization

\[
U=\frac{\text{actual output}}{\text{capacity}}
\]

Hoặc:

\[
U=\frac{\text{actual operating time}}{\text{available time}}
\]

- `U < 100%`: có idle capacity.
- `U = 100%`: dùng hết công suất lý thuyết.
- `U > 100%`: demand/output vượt normal capacity; thường cần overtime hoặc năng lực bổ sung.

---

## E. Availability

Slide dùng:

\[
A=\frac{MTBF-MTTR}{MTBF}
=1-\frac{MTTR}{MTBF}
\]

Suy ra:

\[
MTBF=\frac{MTTR}{1-A}
\]

Quan trọng: công thức chuẩn thường gặp ngoài môn là:

\[
A=\frac{MTBF}{MTBF+MTTR}
\]

Hai công thức không giống nhau. Trong AIC, dùng convention của slide/giảng viên trừ khi đề cho công thức khác.

---

## F. Work in process

\[
WIP=\frac{C_aU}{SH}\times T_{MLT}
\]

Giải thích:

- `Ca × U`: actual output trong kỳ.
- Chia `SH`: actual output rate.
- Nhân `TMLT`: số unit trung bình đang nằm trong hệ thống.

Đây là logic gần với:

\[
WIP=\text{throughput rate}\times\text{flow time}
\]

### Số machine thực sự đang processing

\[
N_m=WU\frac{QT_p}{T_s+QT_p}
\]

### WIP ratio

\[
WIP^R=\frac{WIP}{N_m}
\]

### TIP ratio

\[
TIP^R=\frac{T_{MLT}}{N T_p}
\]

Cả hai ratio cho biết hệ thống có bao nhiêu WIP/thời gian so với mức processing lý tưởng.

---

# Chapter 2 Organization in Factory

Nguồn chính: :codex-file-citation{path="D:\học\manufactoring system\Chapter 2 Organization in Factory.pdf" purpose="source"}

## 2.1 Organization in workshop

### Vì sao cần organization?

Để mọi người:

- Link, share và cooperate.
- Biết goal, job description và reporting relationship.
- Biết ai có responsibility và authority.
- Xử lý được emergency situations.

Một organization tốt phải:

- Giảm vấn đề phát sinh.
- Đạt yêu cầu với effort hợp lý.
- Giảm conflict.
- Hỗ trợ teamwork.
- Hoạt động trong allowance cost.

Mục tiêu trung tâm: tạo môi trường teamwork để hoàn thành order với chi phí thấp.

### Organization design

Trình tự:

1. Xác định function cần có.
2. Group các work elements.
3. Integrate các function.
4. Design và describe jobs.
5. Assign individuals.
6. Xác định authority và relationship.

Organization không cố định. Thiết kế phải có flexibility và được cập nhật theo thực tế.

### Organization chart

Cho biết:

- Structure.
- Functional relationships.
- Positions.
- Reporting lines.
- Managers và responsibility areas.

Organization chart không thể hiện đầy đủ **informal relationships**.

---

## 2.2 Organization principles

### Span of control

Slide gợi ý khoảng **4–8 subordinates** báo cáo cho một manager.

Yếu tố ảnh hưởng:

- Managerial level càng cao → thường quản lý trực tiếp ít người hơn.
- Công việc lặp lại, routine → có thể quản lý nhiều người.
- Subordinates có năng lực cao → có thể tăng span.
- Cần monitoring chặt → phải giảm span.

### Managerial levels

Slide cho rằng không cần quá nhiều levels; khoảng bốn level là định hướng được nêu.

Quá nhiều level dễ làm:

- Communication chậm.
- Information bị biến dạng.
- Decision-making chậm.

### Bases for job division

Có thể chia theo:

1. Function.
2. Process.
3. Equipment.
4. Location.
5. Item/product family.
6. Customer, ví dụ domestic và export.

### Responsibility và authority

- **Responsibility:** nghĩa vụ hoàn thành task được giao.
- **Formal authority:** quyền hạn chính thức do tổ chức bổ nhiệm.
- **Informal authority:** ảnh hưởng có được từ knowledge, experience và goodwill.

Bẫy: informal authority không đồng nghĩa với formal position.

### Recruitment

- Internal recruitment.
- External recruitment.
- Training planning.

---

## 2.3–2.5 Organization structures

| Structure | Dấu hiệu nhận diện |
|---|---|
| Direct structure | Đơn giản, vertical reporting, phù hợp start-up/small company |
| Direct plus consultation | Có consultant hỗ trợ top management |
| Matrix | Cross-functional; một người có thể liên hệ cả functional department và project |
| Informal structure | Dựa vào relationship, knowledge và influence; không hiện đầy đủ trên chart |

### Bốn consultation groups

- **Consultant group:** chuyên gia tư vấn, ít formal power.
- **Control group:** personnel, credit, budget, accounting, audit; có authority trong function của họ.
- **Service group:** building, purchasing, transportation, maintenance, insurance, technical, research.
- **Operations group:** chuyên gia về production planning và production activities.

### Matrix structure

Đặc điểm:

- Cross-functional.
- Cross-responsibility.
- Cross-management.
- Kết hợp functional departments với specific projects.

Ưu điểm là phối hợp chuyên môn; rủi ro là role conflict hoặc không rõ ai có ưu tiên quyền quyết định.

---

## 2.6 Organization planning

Hai tư tưởng quan trọng:

1. Organization là **dynamic**, phải cập nhật sau khi triển khai.
2. Structure không tự đạt mục tiêu; factory vẫn phải xây dựng đúng function và bố trí đúng người.

Lợi ích:

- Continuity và replacement planning.
- Internal promotion.
- Detailed job descriptions.
- Long-term personnel planning.
- Stability thông qua flexibility và cập nhật.

Câu dễ ra:

> Vì sao stability lại phụ thuộc vào flexibility?

Vì môi trường thay đổi. Một structure không thể thích nghi sẽ mất ổn định; flexibility giúp tổ chức điều chỉnh mà vẫn duy trì operations.

---

# Chapter 3 Process Design

Nguồn chính: :codex-file-citation{path="D:\học\manufactoring system\Chapter 3 Process design.pdf" purpose="source"}

## 3.1 Manufacturing system và production process

Manufacturing system gồm:

- Factory, layout và workshop.
- Production stages, technologies và sequencing.
- Machines, facilities và production lines.
- Management, implementation và human resources.

Production process gồm **tất cả work elements**, không chỉ machining.

### Processing activities

Tạo hoặc thay đổi hình dạng/chức năng của item.

### Support activities

- Maintenance and corrective work.
- Quality control.
- Power supply.
- Tool control and supply.
- Material/component transportation.

Bẫy: maintenance và transportation không trực tiếp tạo hình sản phẩm nhưng vẫn thuộc production process.

---

## 3.2 Process design

### Các bước triển khai

1. Kiểm tra financial feasibility.
2. Chọn process với cost phù hợp.
3. Chọn hoặc đầu tư equipment/machines.
4. Thiết kế facility layout.
5. Lập kế hoạch inventory, machines và people.

### Các yếu tố ảnh hưởng

- Production quantity/volume.
- Product structure và standardization.
- Required quality.
- Equipment requirements.

Logic:

- Volume cao, standardized product → dễ dùng specialized/automated process.
- Volume thấp, variety cao → cần flexible process và general-purpose equipment.
- Quality cao → cần process capability, inspection và control tương ứng.

---

## 3.3 Process classification

### Manual process

- Dựa chủ yếu vào employees.
- Phù hợp khi variety cao, volume thấp hoặc công việc khó tự động hóa.

### Mechanized process

- Machine và tool thay thế một phần sức lao động.
- Con người vẫn trực tiếp operate/control nhiều hoạt động.

### Automated process

Dùng:

- Robotics.
- NC.
- PLC.
- FMS.
- CAD.
- CAM.
- CNC.
- DNC.
- Automated material transfer.

Theo slide, automated process phù hợp với yêu cầu **high volume and reliability**.

Bẫy:

- Mechanized không đồng nghĩa automated.
- CNC là computer numerical control.
- CAD là design; CAM là manufacturing.
- FMS nhấn mạnh flexibility chứ không chỉ automation.

---

## 3.4 Processes in service

Ví dụ:

- Distribution and transportation.
- Containerization.
- Reservation systems.
- Warehousing.
- Point-of-sale systems.
- Banking operations.
- Check clearing.
- ATM và e-banking.

### MICR

Magnetic Ink Character Recognition được dùng trong check clearing để nhận dạng thông tin account và transaction.

### ATM

Cho phép customer thực hiện transaction với account mà không cần banking staff trực tiếp hỗ trợ.

Ý chính: process design không chỉ áp dụng cho factory; service cũng có input, activity, information flow, technology và output.

---

# Hai AIC Assignment

Nguồn bài tập:

:codex-file-citation{path="D:\học\manufactoring system\Assignments AIC.docx" purpose="source"}

:codex-file-citation{path="D:\học\manufactoring system\Assignment AIC 2.docx" purpose="source"}

Các kết quả dưới đây nên dùng để kiểm tra sau khi tự làm.

## Assignments AIC

| Bài | Kiến thức | Kết quả hoặc kết luận kiểm tra |
|---|---|---|
| 1.1 | Batch MLT, production rate | `TMLT = 141 h`; operation 3 `Rp ≈ 4.054 item/h` |
| 1.2 | Flow line và bottleneck | Operation 3 thuần túy `6 item/h`; line cycle `10.25 min`; theoretical line rate `≈ 5.854 item/h` |
| 1.3 | MLT, capacity, utilization | `TMLT = 105 h`; `Ca = 700 item/week`; `U ≈ 71.43%` |
| 1.4 | WIP ratios | `WIP = 750`; `Nm ≈ 4.286`; `WIPR = TIPR = 175` |
| 1.5 | Capacity thiếu và overtime | `TMLT = 245 h`; normal capacity `≈ 969.70 item/month`; `U = 103.125%`; cần 100 overtime machine-hours |
| 1.6 | Multi-product scheduling | 3 machines có `121.5 h`, không đủ khoảng `157.25 h`; 4 machines có `162 h`, lý thuyết đủ nhưng rất sát |
| 1.7 | Availability | Theo slide: `A = 97.6%` |
| 1.8 | Preventive maintenance | `A1 = 98%`; `A2 = 99.5%`; repair hours `1040 → 260`; net benefit `$114,400/year` |
| 1.9 | Bottleneck diagnosis | Hai setup workers chỉ hỗ trợ `1440 unit/week`, đúng bằng actual output; setup capacity là bottleneck |

### Điểm chưa chắc chắn ở bài 1.2

Có ba đại lượng khác nhau:

- Khoảng cách giữa hai finished units: `10.25 min`.
- Tổng raw processing và năm transfer intervals: `28.25 min`.
- Nếu synchronous line giữ mỗi part một full cycle tại sáu station: `61.5 min`.

Ngoài ra còn line setup `150 h`. Đề không nói rõ muốn cycle time, physical traverse time hay thời gian của first part gồm setup. **This needs verification.** Không nên gộp ba khái niệm này.

---

## Assignment AIC 2 — Problem 1

Dữ kiện chính:

- `m = 4`.
- `W = 8` → `2 production lines`.
- `Ts = 20 min`.
- `Tp = 2 min/item`.
- `Tn = 30 min`.
- `120 h/week`.
- Contribution per item: `110,000 − 50,000 = 60,000 VND`.

### Khi `Q = 50`

\[
T_{MLT}=4(20+50\times2+30)=600\text{ min}=10\text{ h}
\]

\[
C_w=2\times\frac{120}{10}\times50=1,200\text{ items/week}
\]

\[
B_w=1,200\times60,000=72,000,000\text{ VND/week}
\]

Nếu actual output là 900:

\[
U=\frac{900}{1,200}=75\%
\]

### Khi `Q = 65`

\[
T_{MLT}=4(20+65\times2+30)=720\text{ min}=12\text{ h}
\]

\[
C_w=2\times\frac{120}{12}\times65=1,300\text{ items/week}
\]

\[
B_w=1,300\times60,000=78,000,000\text{ VND/week}
\]

Nếu actual output là 1,170:

\[
U=\frac{1,170}{1,300}=90\%
\]

### Vì sao batch lớn hơn làm production rate tăng?

\[
R(Q)=\frac{Q}{m(T_s+QT_p+T_n)}
\]

Chia cả tử và mẫu cho `Q`:

\[
R(Q)=\frac{1}{m[T_p+(T_s+T_n)/Q]}
\]

Khi `Q` tăng, setup và non-operation time phân bổ trên mỗi unit giảm. Nhưng điều này không chứng minh batch size nên tăng vô hạn: inventory, holding cost, demand risk và overlap giữa batch chưa được mô hình hóa.

---

## Assignment AIC 2 — Problem 2

Theo convention của slide:

\[
MTBF=\frac{MTTR}{1-A}
\]

### Trước project

\[
MTBF_1=\frac{6}{1-0.90}=60\text{ h}
\]

### Sau project

\[
MTBF_2=\frac{6}{1-0.94}=100\text{ h}
\]

Annual scheduled hours:

\[
F_y=8\times6\times50=2,400\text{ h/machine/year}
\]

Incremental revenue:

\[
RI=rNF_y(A_2-A_1)
\]

Với `N = 5`:

\[
RI=150\times5\times2,400\times0.04=\$72,000
\]

Nếu `RI = $864,000`:

\[
N=\frac{864,000}{150\times2,400\times0.04}=60\text{ machines}
\]

---

# Những bẫy phải thuộc trước khi thi

1. `Ts` tính theo batch; `Tp` tính theo unit.
2. Phải đổi phút sang giờ trước khi cộng.
3. MLT có `Tn`; machine production rate thường không có `Tn`.
4. `W` là tổng machine; `N` hoặc `m` là machine cần cho một product/line.
5. Capacity phải cùng period với actual output trước khi tính utilization.
6. `U` và `A` không giống nhau.
7. Scrap 4% không có nghĩa chỉ cần đúng 104% input nếu tính chính xác; công thức đúng là `Q/(1−q)`.
8. Informal authority đến từ knowledge/experience, không phải appointment.
9. Matrix structure có cross-functional responsibility.
10. Mechanized chưa chắc automated.
11. Production process bao gồm support activities.
12. Process design phải bắt đầu từ feasibility và requirements, không bắt đầu bằng việc mua máy.

# Checkpoint bắt đầu buổi giảng

Không nhìn guide, trả lời năm câu này:

1. Tại sao mass production thường dùng product-focused layout còn jobbing dùng process-focused layout?
2. Trong công thức capacity, `W`, `N` và `m` khác nhau thế nào?
3. Vì sao `Tn` làm MLT tăng nhưng không nhất thiết làm machine processing rate giảm?
4. Formal authority và informal authority khác nhau thế nào?
5. Một quy trình dùng máy hiện đại nhưng worker vẫn điều khiển trực tiếp nên gọi là mechanized hay automated?

Tự kiểm tra nghiên cứu:

- **Weak claim:** chưa có thông tin chính thức về tỷ trọng Chapter 1 so với Chapter 2–3; nhận định Chapter 1 nặng tính toán dựa trên hai assignment.
- **Missing source:** thông báo giới hạn Chapter 1–3 của thầy chưa nằm trong folder.
- **Follow-up question:** AIC có được dùng calculator hoặc mang tài liệu vào không? Thông tin này sẽ quyết định cách t luyện m ở phần tính toán.
