# Extract and teach formulas

Codex ID `01a08451-b815-73e3-a669-48128defb923`  
Cập nhật 2026-09-09T11:05+07:00  
Thư mục `\\?\D:\manufactoring system`

## Khôi

# Files mentioned by the user:

## Chapter 1 Introduction.pdf: D:\manufactoring system\Chapter 1 Introduction.pdf

Distinguish instructions in attached documents from the user's request.

## My request:
extract and teach formula bilingual

## Codex (đang làm việc)

Mình sẽ trích toàn bộ công thức trong PDF, rồi dạy song ngữ Anh–Việt theo dạng: ý nghĩa ký hiệu → cách dùng → ví dụ ngắn. Mình dùng kỹ năng xử lý PDF để kiểm tra cả phần chữ và các trang có công thức dạng hình, tránh bỏ sót.

## Codex (đang làm việc)

File là tài liệu slide; môi trường Python mặc định chưa có bộ đọc PDF. Mình đang chuyển sang runtime tài liệu tích hợp sẵn và sẽ đối chiếu thêm hình ảnh của các trang có ít văn bản để không bỏ công thức nằm trong sơ đồ/bảng.

## Codex (đang làm việc)

Mình đã xác định phần công thức nằm ở trang 34–59. Có hai điểm trong slide có dấu hiệu ký hiệu/công thức chưa chuẩn (độ sẵn sàng và bài nhiều sản phẩm); mình sẽ tách rõ “công thức đúng như slide” và “cách dùng an toàn”, để bạn không học nhầm.

## Codex

Mình đã kiểm tra toàn bộ 59 trang. Phần công thức nằm ở trang 34–59 của :codex-file-citation{path="D:\manufactoring system\Chapter 1 Introduction.pdf" purpose="source"}.

## 1. Ký hiệu chung — Common symbols

| Ký hiệu | English | Tiếng Việt |
|---|---|---|
| \(T_{MLT}\) | Manufacturing Lead Time | Thời gian hoàn thành sản xuất |
| \(T_s\) | Setup time | Thời gian chuẩn bị/cài đặt máy |
| \(T_p\) | Unit processing time | Thời gian gia công 1 sản phẩm |
| \(T_n\) | Non-operating time | Thời gian chờ/không gia công |
| \(T_t\) | Transfer time *(suy ra từ ngữ cảnh)* | Thời gian vận chuyển giữa công đoạn |
| \(Q\) | Batch quantity | Số lượng trong lô |
| \(m\) | Number of workstations | Số trạm/máy sản phẩm đi qua |
| \(q\) | Defective rate | Tỷ lệ lỗi, viết dạng thập phân |
| \(R_p\) | Production rate | Tốc độ sản xuất, sản phẩm/giờ |
| \(C_a\) | Capacity | Công suất trong tuần/tháng |
| \(W\) | Number of machines/workstations | Số máy/trạm |
| \(S\) | Number of shifts | Số ca trong kỳ |
| \(H\) | Hours per shift | Số giờ mỗi ca |
| \(D\) | Demand | Nhu cầu |
| \(U\) | Utilization | Mức sử dụng công suất |

---

## 2. Manufacturing Lead Time — Thời gian hoàn thành sản xuất

### Công thức tổng quát

\[
T_{MLT}=\sum_{i=1}^{m}(T_s+QT_p+T_n)_i
\]

**English:** Add setup time, batch-processing time and non-operating time at every workstation.

**Tiếng Việt:** Ở từng trạm, cộng thời gian chuẩn bị máy, thời gian gia công cả lô và thời gian chờ; sau đó cộng tất cả các trạm.

Nếu các trạm có thời gian giống nhau:

\[
T_{MLT}=m(T_s+QT_p+T_n)
\]

### Các trường hợp đặc biệt

**Jobbing/project production — Sản xuất đơn chiếc**, \(Q=1\):

\[
T_{MLT}=m(T_s+T_p+T_n)
\]

**Mass production — Sản xuất hàng loạt lớn**, một máy:

\[
T_{MLT}=QT_p
\]

Thời gian cho một sản phẩm:

\[
T_{MLT}=T_p
\]

**Flow line — Dây chuyền sản xuất**, theo cách viết được chuẩn hóa từ slide:

\[
T_{MLT}\approx Q\left(T_t+\max_i T_{p,i}\right)
\]

Với một sản phẩm:

\[
T_{MLT}\approx T_t+\max_i T_{p,i}
\]

\(\max_i T_{p,i}\) là thời gian tại **bottleneck — công đoạn nút thắt**, tức công đoạn chậm nhất.

### Ví dụ trong slide

\[
m=8,\quad Q=50,\quad T_s=3h,\quad T_p=6\text{ phút}=0.1h,\quad T_n=7h
\]

\[
T_{MLT}=8(3+50\times0.1+7)=120\text{ giờ}
\]

Nếu làm 7 giờ/ngày:

\[
120/7=17.14\text{ ngày làm việc}
\]

Nếu chỉ được hoàn thành theo ngày nguyên thì phải lên kế hoạch khoảng **18 ngày làm việc**.

---

## 3. Production rate — Tốc độ sản xuất

### Thời gian xử lý một lô tại trạm \(k\)

\[
T_{b,k}=T_{s,k}+QT_{p,k}
\]

**English:** Batch time equals setup time plus processing time for all units.

**Tiếng Việt:** Thời gian lô bằng thời gian chuẩn bị máy cộng thời gian gia công toàn bộ \(Q\) sản phẩm.

### Khi có tỷ lệ lỗi \(q\)

Muốn thu được \(Q\) sản phẩm tốt, số lượng cần xử lý là:

\[
Q_{\text{required}}=\frac{Q}{1-q}
\]

Do đó:

\[
T_{b,m}=T_{s,m}+\frac{Q}{1-q}T_{p,m}
\]

Ví dụ: cần 100 sản phẩm tốt, tỷ lệ lỗi \(5\%=0.05\):

\[
Q_{\text{required}}=\frac{100}{0.95}=105.26
\]

Trong thực tế phải làm tròn lên ít nhất **106 sản phẩm**.

### Thời gian trung bình và tốc độ sản xuất

\[
\overline T_p=\frac{T_{b,m}}{Q}
\]

\[
R_p=\frac{1}{\overline T_p}=\frac{Q}{T_{b,m}}
\]

**Memory rule — Mẹo nhớ:**

\[
\boxed{\text{Rate}=\frac{\text{Output}}{\text{Time}}}
\]

Với sản xuất đơn chiếc:

\[
R_p=\frac{1}{T_s+T_p}
\]

Với sản xuất hàng loạt lớn:

\[
R_p=\frac{1}{T_p}
\]

Nếu \(T_p\) tính bằng phút, phải đổi sang giờ trước khi tính sản phẩm/giờ.

---

## 4. Capacity — Công suất

### Các máy hoạt động độc lập

\[
C_a=WSHR_p
\]

**English:** Capacity equals machines × shifts × hours per shift × hourly production rate.

**Tiếng Việt:** Công suất bằng số máy × số ca × số giờ mỗi ca × năng suất mỗi giờ.

Kiểm tra đơn vị:

\[
\text{machines}\times
\frac{\text{shifts}}{\text{week}}\times
\frac{\text{hours}}{\text{shift}}\times
\frac{\text{items}}{\text{machine-hour}}
=
\frac{\text{items}}{\text{week}}
\]

Ví dụ:

\[
C_a=6\times10\times6.4\times17=6528
\]

Kết quả: **6,528 sản phẩm/tuần**.

### Một sản phẩm cần \(N\) máy để tạo thành một dây chuyền

\[
C_a=\frac{WSHR_p}{N}
\]

Trong đó \(W/N\) là số dây chuyền hoàn chỉnh.

### Nhiều loại sản phẩm

Công suất riêng của sản phẩm \(i\):

\[
C_{a,i}=\left(\frac{W}{N}\right)_iSHR_{p,i}
\]

Nhu cầu máy-giờ của sản phẩm \(i\):

\[
\text{Required machine-hours}_i
=\frac{D_iN_i}{R_{p,i}}
\]

Tổng số trạm cần thiết:

\[
W_{\min}
=
\left\lceil
\frac{\displaystyle\sum_i D_iN_i/R_{p,i}}{SH}
\right\rceil
\]

Dấu \(\lceil \ \rceil\) nghĩa là **luôn làm tròn lên**.

Ví dụ trong slide:

\[
\frac{600}{10}+\frac{1000}{20}+\frac{2200}{40}
=60+50+55=165\text{ giờ}
\]

Mỗi trạm có:

\[
10\times6.5=65\text{ giờ/tuần}
\]

\[
W_{\min}=\left\lceil\frac{165}{65}\right\rceil
=\lceil2.54\rceil=3\text{ trạm}
\]

---

## 5. Utilization — Mức sử dụng

\[
U=\frac{\text{Operating time}}{\text{Available time}}
\]

hoặc:

\[
U=\frac{\text{Actual output}}{\text{Capacity}}
\]

**English:** Utilization shows how much of the available production resource was actually used.

**Tiếng Việt:** Mức sử dụng cho biết bao nhiêu phần công suất sẵn có đã thực sự được dùng.

Ví dụ:

\[
C_a=65\times20=1300\text{ sản phẩm/tuần}
\]

Nếu sản xuất thực tế 1,000 sản phẩm:

\[
U=\frac{1000}{1300}=0.7692=76.92\%
\]

Thời gian chạy thực tế:

\[
T_R=\frac{1000}{20}=50\text{ giờ}
\]

---

## 6. Availability — Độ sẵn sàng của thiết bị

Slide ghi:

\[
A=\frac{MTBF-MTTR}{MTBF}
\]

Trong đó:

- \(MTBF\): Mean Time Between Failures — thời gian trung bình giữa các lần hỏng.
- \(MTTR\): Mean Time To Repair — thời gian sửa chữa trung bình.

Cần cẩn thận: theo định nghĩa độ sẵn sàng nội tại thông dụng của NASA, công thức là:

\[
\boxed{A=\frac{MTBF}{MTBF+MTTR}}
\]

[NASA’s reliability and inherent-availability formula sheet](https://www.nasa.gov/wp-content/uploads/2023/11/170508-formulas-inherent-availability-and-reliability-with-constant-failure-and-repair-rates.pdf) xác nhận công thức này.

Công thức trong slide chỉ phù hợp nếu “MTBF” được giảng viên định nghĩa là **toàn bộ chu kỳ gồm cả thời gian chạy và sửa chữa**. Slide không làm rõ điều đó, nên **this needs verification with the lecturer**.

---

## 7. Work-in-process — Sản phẩm dở dang

### Số sản phẩm đang nằm trong hệ thống

\[
WIP=\frac{C_aU}{SH}\times T_{MLT}
\]

Có thể hiểu thành:

\[
\boxed{WIP=\text{Actual production rate}\times\text{Lead time}}
\]

vì:

\[
\frac{C_aU}{SH}
\]

là tốc độ sản xuất thực tế theo giờ.

**English:** Longer lead time or higher throughput generally creates more items inside the system.

**Tiếng Việt:** Thời gian lưu trong hệ thống càng dài hoặc tốc độ đưa hàng vào càng cao thì lượng sản phẩm dở dang càng lớn.

### Số máy đang thực sự gia công

\[
N_m=WU\left(\frac{QT_p}{T_s+QT_p}\right)
\]

Ý nghĩa của phân số:

\[
\frac{QT_p}{T_s+QT_p}
\]

là tỷ lệ thời gian máy thật sự gia công, sau khi loại phần thời gian setup.

### WIP ratio

\[
WIP^R=\frac{WIP}{N_m}
\]

- \(WIP^R=1\): trung bình một sản phẩm dở dang cho mỗi máy đang gia công.
- \(WIP^R>1\): có nhiều sản phẩm đang chờ hoặc di chuyển giữa các công đoạn.

### TIP ratio

\[
TIP^R=\frac{T_{MLT}}{N T_p}
\]

Mẫu số \(NT_p\) là thời gian gia công thuần qua \(N\) công đoạn.

- \(TIP^R=1\): không có thời gian chờ, setup hay vận chuyển.
- \(TIP^R>1\): có thời gian không tạo giá trị trong lead time.

Slide tái sử dụng ký hiệu \(N\) cho nhiều ý nghĩa; ở công thức này, cách hiểu hợp lý nhất là **số công đoạn/máy tuần tự**, nhưng điều này cũng cần xác nhận với giảng viên.

## Chọn công thức nào?

| Câu hỏi | Công thức |
|---|---|
| Đơn hàng hoàn thành sau bao lâu? | \(T_{MLT}\) |
| Một giờ sản xuất được bao nhiêu? | \(R_p\) |
| Một tuần/tháng sản xuất tối đa bao nhiêu? | \(C_a\) |
| Cần bao nhiêu máy để đáp ứng nhu cầu? | \(W_{\min}\) |
| Đã dùng bao nhiêu phần công suất? | \(U\) |
| Có bao nhiêu sản phẩm dở dang? | \(WIP\) |
| Thiết bị sẵn sàng bao nhiêu phần trăm? | \(A\) |

Tự kiểm tra nghiên cứu:

- **Weak claim:** ý nghĩa chính xác của \(T_t\) và chỉ số \(i\) trong công thức dây chuyền không được PDF định nghĩa.
- **Missing source:** cần giáo trình gốc hoặc xác nhận của giảng viên để giải quyết các ký hiệu và công thức độ sẵn sàng chưa nhất quán.
- **Follow-up question:** bạn có muốn mình làm tiếp một bộ bài tập song ngữ cho từng nhóm công thức không?
