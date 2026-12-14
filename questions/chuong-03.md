# Chương 03: Mobile Wireless Networks

> Tổng số câu: **12** (Trích PDF: 0 · Câu gốc docx: 0 · Tự soạn: 12 · Cần kiểm tra lại: 0)

### Q1
- nguon: tự soạn (tham chiếu PDF Chuong-03, tr. 5)
- goc: false
- cau-hoi: Nhận định nào sau đây là ĐÚNG về thiết bị đầu cuối không dây (wireless hosts)?
- A: Mọi thiết bị không dây đều bắt buộc phải di chuyển liên tục
- B: Không dây không luôn đồng nghĩa với di động (wireless host có thể đứng yên hoặc di động)
- C: Wireless host không thể chạy các ứng dụng mạng
- D: Wireless host luôn là trạm gốc (Base Station)
- dap-an: B
- giai-thich: Theo slide Ch. 03 tr. 5, wireless host (laptop, smartphone, IoT) có thể đứng yên hoặc di động — không dây không luôn đồng nghĩa với di động.

### Q2
- nguon: tự soạn (tham chiếu PDF Chuong-03, tr. 6)
- goc: false
- cau-hoi: Vai trò chính của trạm gốc (Base Station — ví dụ cell tower, 802.11 Access Point) trong mạng không dây là gì?
- A: Thay thế hoàn toàn thiết bị đầu cuối của người dùng
- B: Chuyển tiếp gói tin giữa hạ tầng mạng có dây và liên kết không dây
- C: Chỉ dùng trong chế độ Ad-hoc không cần hạ tầng
- D: Mã hóa dữ liệu ở tầng ứng dụng
- dap-an: B
- giai-thich: Theo slide Ch. 03 tr. 6, Base Station thường nối với mạng có dây và làm nhiệm vụ chuyển tiếp gói tin giữa mạng có dây và mạng không dây.

### Q3
- nguon: tự soạn (tham chiếu PDF Chuong-03, tr. 9)
- goc: false
- cau-hoi: Trong chế độ cơ sở hạ tầng (infrastructure mode), hiện tượng thiết bị di động thay đổi trạm gốc (Base Station) kết nối vào mạng có dây được gọi là gì?
- A: Điều chế (Modulation)
- B: Chuyển giao (Handoff)
- C: Phân mảnh (Fragmentation)
- D: Ghép kênh (Multiplexing)
- dap-an: B
- giai-thich: Slide Ch. 03 tr. 9 định nghĩa chuyển giao (handoff) là quá trình thay đổi BS kết nối vào mạng có dây khi thiết bị di chuyển.

### Q4
- nguon: tự soạn (tham chiếu PDF Chuong-03, tr. 10)
- goc: false
- cau-hoi: Đặc điểm nào sau đây mô tả đúng chế độ mạng Ad-hoc?
- A: Bắt buộc có Base Station điều phối trung tâm
- B: Không có Base Station; các node tự tổ chức và chỉ truyền trực tiếp với các node trong phạm vi liên kết
- C: Luôn kết nối trực tiếp vào mạng lõi 5G
- D: Chỉ hoạt động trên cáp quang
- dap-an: B
- giai-thich: Slide Ch. 03 tr. 10 nêu rõ chế độ Ad-hoc không có BS, các node tự tổ chức thành mạng và truyền trực tiếp trong phạm vi liên kết.

### Q5
- nguon: tự soạn (tham chiếu PDF Chuong-03, tr. 11)
- goc: false
- cau-hoi: Theo bảng phân loại mạng không dây (single-hop / multiple-hops và infrastructure / no infrastructure), mạng MANET và VANET thuộc nhóm nào?
- A: Có hạ tầng, 1 bước nhảy (Single-hop infrastructure)
- B: Có hạ tầng, nhiều bước nhảy (Mesh network)
- C: Không hạ tầng, 1 bước nhảy (Bluetooth)
- D: Không hạ tầng, nhiều bước nhảy (No infrastructure, multiple hops)
- dap-an: D
- giai-thich: Theo bảng phân loại Ch. 03 tr. 11, MANET và VANET không có BS (no infrastructure) và phải chuyển tiếp qua nhiều node (multiple hops).

### Q6
- nguon: tự soạn (tham chiếu PDF Chuong-03, tr. 12)
- goc: false
- cau-hoi: Tổn thất đường truyền trong không gian tự do (free-space path loss) tỷ lệ với đại lượng nào theo tần số f và khoảng cách d?
- A: Tỷ lệ thuận với (f · d)²
- B: Tỷ lệ nghịch với (f · d)²
- C: Không phụ thuộc vào tần số f
- D: Không phụ thuộc vào khoảng cách d
- dap-an: A
- giai-thich: Slide Ch. 03 tr. 12 nêu tổn thất đường truyền không gian tự do tỷ lệ với (f·d)²: tần số cao hơn hoặc khoảng cách xa hơn thì suy hao càng lớn.

### Q7
- nguon: tự soạn (tham chiếu PDF Chuong-03, tr. 13)
- goc: false
- cau-hoi: Hiện tượng lan truyền đa đường (multipath propagation) xảy ra do nguyên nhân nào?
- A: Tín hiệu vô tuyến phản xạ từ vật thể, mặt đất, công trình và đến đích tại các thời điểm hơi khác nhau
- B: Máy phát chỉ phát trên một đường thẳng duy nhất không vật cản
- C: Thiết bị dùng nhiều địa chỉ IP cùng lúc
- D: Tốc độ truyền dữ liệu bằng 0
- dap-an: A
- giai-thich: Slide Ch. 03 tr. 13 giải thích lan truyền đa đường là do sóng phản xạ từ vật thể/mặt đất đến máy thu lệch thời điểm nhau.

### Q8
- nguon: tự soạn (tham chiếu PDF Chuong-03, tr. 14)
- goc: false
- cau-hoi: Trong mối quan hệ thỏa hiệp giữa SNR và tỷ lệ lỗi bit (BER) ở cùng một lớp vật lý, khi tăng công suất phát thì điều gì xảy ra?
- A: SNR giảm và BER tăng
- B: SNR tăng và BER giảm
- C: SNR tăng và BER tăng
- D: SNR và BER không đổi
- dap-an: B
- giai-thich: Slide Ch. 03 tr. 14 nêu rõ: tăng công suất → tăng SNR → dễ tách tín hiệu khỏi nhiễu hơn → giảm tỷ lệ lỗi bit (BER).

### Q9
- nguon: tự soạn (tham chiếu PDF Chuong-03, tr. 15)
- goc: false
- cau-hoi: Trong bài toán nút ẩn (hidden terminal problem) với 3 trạm A, B, C (B ở giữa), điều gì gây ra xung đột tại B?
- A: A và C đều nghe được B nhưng A và C không nghe được nhau nên cùng truyền tới B
- B: B không thể nghe được cả A lẫn C
- C: A và C dùng hai tần số hoàn toàn khác nhau
- D: B bị tắt nguồn
- dap-an: A
- giai-thich: Slide Ch. 03 tr. 15 mô tả: B nghe được A và C, nhưng A và C không nghe thấy nhau nên không biết đối phương đang gây can nhiễu tại B.

### Q10
- nguon: tự soạn (tham chiếu PDF Chuong-03, tr. 16)
- goc: false
- cau-hoi: Trong kỹ thuật đa truy cập phân chia theo mã (CDMA), nhiều người dùng có thể cùng chia sẻ một tần số và truyền đồng thời với nhiễu tối thiểu nhờ điều kiện gì?
- A: Mỗi người dùng được cấp một khe thời gian riêng biệt
- B: Mỗi người dùng có một chuỗi mã chipping duy nhất và các mã này trực giao (orthogonal) với nhau
- C: Chỉ cho phép 1 người dùng truyền tại một thời điểm
- D: Sử dụng cáp đồng trục riêng cho từng người
- dap-an: B
- giai-thich: Slide Ch. 03 tr. 16 nêu mỗi người dùng CDMA dùng chuỗi chipping trực giao riêng để mã hóa và giải mã bằng tích vô hướng.

### Q11
- nguon: tự soạn (tham chiếu PDF Chuong-03, tr. 19)
- goc: false
- cau-hoi: Theo bảng tổng hợp chuẩn IEEE 802.11 ở Chương 03, chuẩn nào hoạt động trên các băng tần TV chưa sử dụng (54–790 MHz) với tầm phủ sóng lên tới 1 km?
- A: 802.11b
- B: 802.11ac
- C: 802.11af
- D: 802.11g
- dap-an: C
- giai-thich: Bảng trang 19 Chương 03 ghi rõ 802.11af (2014) hoạt động trên băng tần TV chưa sử dụng (54–790 MHz), tầm phủ 1 km.

### Q12
- nguon: tự soạn (tham chiếu PDF Chuong-03, tr. 21)
- goc: false
- cau-hoi: Trong dải tần 2,4 GHz đến 2,4835 GHz (băng thông ~85 MHz), chuẩn IEEE 802.11 định nghĩa bao nhiêu kênh chồng lấn một phần?
- A: 3 kênh
- B: 6 kênh
- C: 11 kênh
- D: 24 kênh
- dap-an: C
- giai-thich: Slide Ch. 03 tr. 21 nêu rõ trong dải 2,4–2,4835 GHz, 802.11 định nghĩa 11 kênh chồng lấn một phần (chỉ có 3 kênh 1, 6, 11 không chồng lấn).
