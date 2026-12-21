# Chương 04: Công nghệ RFID

> Tổng số câu: **18** (Đề cương gốc: 0 · Vận dụng slide: 18)

### Q1
- nguon: ch04_full.md > 1.3 What is RFID?
- goc: false
- cau-hoi: Theo bài giảng, đặc trưng cốt lõi của công nghệ **RFID (Radio Frequency Identification)** là gì?
- A: Dùng sóng vô tuyến định danh vật nhưng cần tầm nhìn thẳng
- B: Dùng sóng vô tuyến nhận dạng vật di động, không cần tầm nhìn thẳng/tiếp xúc
- C: Dùng cảm ứng quang học quét bề mặt vật, cung cấp định danh duy nhất, backend
- D: Dùng sóng vô tuyến ở khoảng cách tiếp xúc vật lý để cập nhật hệ thống backend
- dap-an: B
- giai-thich: Theo slide 1.3, RFID dùng sóng tần số vô tuyến truyền dữ liệu giữa đầu đọc và đối tượng di động để nhận dạng, phân loại, theo dõi mà không cần tầm nhìn thẳng hay tiếp xúc vật lý, hỗ trợ định danh duy nhất và tích hợp backend.

### Q2
- nguon: ch04_full.md > 1.5 & 1.6 RFID system components
- goc: false
- cau-hoi: Trong 4 thành phần hệ thống RFID, thành phần nào được ví là **"trái tim"** của hệ thống và gồm những bộ phận điển hình nào?
- A: `Antenna`; gồm mạch phát RF, vi xử lý giải mã tín hiệu và cổng mạng LAN
- B: `Host System`; gồm máy chủ phần mềm, vi xử lý và bộ phát năng lượng RF
- C: `Tag`; gồm vi mạch microchip, ăng-ten riêng và giao diện nối Host System
- D: `Reader`; gồm RF module, microprocessor và giao diện nối Host System
- dap-an: D
- giai-thich: Slide 1.5–1.6 xác định Reader là trái tim của hệ thống RFID (phát năng lượng RF kích hoạt thẻ và giải mã dữ liệu thẻ), cấu tạo gồm RF module, microprocessor và interface kết nối Host System; còn Antenna truyền/thu năng lượng RF, tích hợp sẵn hoặc gắn rời.

### Q3
- nguon: ch04_full.md > 1.7 & 1.9 RFID system components
- goc: false
- cau-hoi: Phát biểu nào mô tả đúng cấu tạo của **Tag** và vai trò của **Workstation/Host System** trong hệ thống RFID?
- A: Tag gồm microchip và ăng-ten riêng; Host System quản lý đầu đọc và thu dữ liệu
- B: Tag dùng chung ăng-ten Reader; Host System giải mã trực tiếp sóng RF từ thẻ
- C: Tag tích hợp pin và bộ phát; Host System phát năng lượng RF kích hoạt thẻ
- D: Tag gồm vi xử lý và cổng mạng; Host System gắn trực tiếp lên vật theo dõi
- dap-an: A
- giai-thich: Theo slide 1.7 và 1.9, Tag gắn lên đối tượng gồm microchip và ăng-ten riêng của thẻ (không nhầm với ăng-ten Reader, có loại passive hoặc active); Host System là máy tính/server/cloud quản lý hệ thống, giao tiếp đầu đọc và thu thập dữ liệu thẻ.

### Q4
- nguon: ch04_full.md > 1.12 & 1.14 RFID vs Bar Codes
- goc: false
- cau-hoi: So sánh thông số giữa **RFID** và **Mã vạch (Bar Codes)** theo bài giảng, cặp dữ liệu nào chính xác?
- A: RFID đọc `15 thẻ/s`, tầm `40 ft`; Mã vạch mất `0,5 s/mã`, tầm tới `30 ft`
- B: RFID đọc `40+ thẻ/s`, tầm `15 ft`; Mã vạch đọc `10 mã/s`, tầm tới `300 ft`
- C: RFID đọc `40+ thẻ/s`, tới `300 ft`, read/write; Mã vạch `≥ 0,5 s/mã`, `≤ 15 ft`
- D: RFID đọc `≥ 0,5 s/thẻ`, tới `300 ft`, read-only; Mã vạch `40 mã/s`, `≤ 15 ft`
- dap-an: C
- giai-thich: Theo slide 1.12 và 1.14, RFID chịu môi trường khắc nghiệt, không cần tầm nhìn thẳng, đọc 40+ thẻ/giây (mã vạch ≥ 0,5 s/mã), tầm tới 300 feet (mã vạch ≤ 15 feet) và lập trình lại được (read/write).

### Q5
- nguon: ch04_full.md > 1.16 & 1.17 History
- goc: false
- cau-hoi: Ghép cặp các mốc lịch sử phát triển công nghệ **RFID** nào sau đây đúng với tài liệu bài giảng?
- A: 1940–50: Harry Stockman; 1960–70: EAS/Sensormatic; 1990–2000: chuẩn hóa, thu phí
- B: 1940–50: EAS/Sensormatic; 1960–70: Harry Stockman; 1990–2000: thí nghiệm phòng lab
- C: 1950–60: thương mại đại trà; 1970–80: EAS/Sensormatic; 1980–90: chuẩn hóa, thu phí
- D: 1940–50: Harry Stockman; 1970–80: thu phí; 1980–90: Sensormatic
- dap-an: A
- giai-thich: Slide 1.16–1.17 ghi mốc: 1940–50 công trình đầu tiên của Harry Stockman; 1950–60 thí nghiệm lab; 1960–70 thương mại phổ biến đầu tiên (EAS, Sensormatic); 1970–80 động vật/xe/nhà máy; 1980–90 thương mại đại trà; 1990–2000 xuất hiện Standards và thu phí cao tốc điện tử.

### Q6
- nguon: ch04_full.md > 1.21 Tag computational capabilities
- goc: false
- cau-hoi: Xét về năng lực tính toán và cảm nhận kênh của 3 loại thẻ RFID (**Passive**, **Semi-passive**, **Active**), nhận định nào đúng?
- A: Passive cảm nhận kênh truyền; Semi-passive lấy nguồn từ reader; Active đáp lệnh
- B: Passive đáp lệnh reader; Semi-passive có nguồn nuôi chip; Active cảm nhận kênh
- C: Passive tự phát hiện va chạm; Semi-passive giao tiếp ngang hàng; Active lấy nguồn
- D: Passive có pin nuôi chip; Semi-passive cảm nhận kênh; Active chống nhiễu
- dap-an: B
- giai-thich: Theo slide 1.21, Passive tags hạn chế tính toán (không cảm nhận kênh, không phát hiện va chạm, không giao tiếp nhau, chỉ đáp lại lệnh reader); Semi-passive có nguồn tích hợp cấp cho microchip; Active tags có thể cảm nhận kênh và phát hiện trạng thái kênh.

### Q7
- nguon: ch04_full.md > 1.22 RFID devices frequency band
- goc: false
- cau-hoi: Hệ thống RFID hoạt động trong băng tần **ISM (Industry, Scientific and Medical)** có phạm vi nào?
- A: `125 KHz` đến `2.45 GHz`
- B: `13.56 MHz` đến `5.8 GHz`
- C: `100 KHz` đến `960 MHz`
- D: `100 KHz` đến `5.8 GHz`
- dap-an: D
- giai-thich: Theo slide 1.22, các thiết bị và hệ thống RFID hoạt động trong dải tần ISM (Industry, Scientific and Medical) từ 100 KHz đến 5.8 GHz.

### Q8
- nguon: ch04_full.md > 1.23 RFID Tag Comparison
- goc: false
- cau-hoi: Đối chiếu bảng so sánh **Passive Tags** và **Active Tags** trong bài giảng, cặp thông số nào chính xác?
- A: Passive: 4 in–15 ft, 512 KB, 50–250 USD; Active: 300 ft, ≤ 1 KB, 25 cents–vài USD
- B: Passive: 300 ft, ≤ 1 KB, ít nhiễu; Active: 4 in–15 ft, 512 KB, dễ chịu nhiễu
- C: Passive: 4 in–15 ft, ≤ 1 KB, 25 cents–vài USD; Active: 300 ft, 512 KB, 50–250 USD
- D: Passive: 4 in–15 ft, 16 KB, ghi lại được; Active: 300 ft, 512 KB, chủ yếu Read-Only
- dap-an: C
- giai-thich: Theo bảng so sánh slide 1.23: Passive Tags lấy nguồn từ reader, tầm 4 in–15 ft, bộ nhớ vài bit–1 KB, dễ nhiễu, giá 25 cents–vài USD (thường WORM/Read-Only); Active Tags dùng pin, tầm 300 ft, bộ nhớ 512 KB, chống nhiễu tốt, giá 50–250 USD (thường ghi lại được bằng RF Interrogators).

### Q9
- nguon: ch04_full.md > 1.24 Tag Types: Semi-Active
- goc: false
- cau-hoi: Đặc điểm kỹ thuật chính xác của thẻ **Semi-Active (Battery Assisted Passive)** là gì?
- A: Có pin tích hợp, dùng công nghệ thụ động (no transmitter), rẻ hơn Active
- B: Có pin kèm bộ phát RF riêng, tầm xa hơn Active và giá thấp hơn
- C: Lấy nguồn từ sóng reader kèm bộ phát riêng, tuổi thọ gần như không giới hạn
- D: Có pin tích hợp, không bộ phát sóng, nhưng cần công suất phát lớn từ reader
- dap-an: A
- giai-thich: Theo slide 1.24, Semi-Active (Battery Assisted Passive) có pin tích hợp nhưng dùng công nghệ thụ động (không có bộ phát – no transmitter), cần ít công suất từ reader hơn, tầm xa hơn Passive, rẻ hơn Active, tuổi thọ hữu hạn và dùng được pin mỏng.

### Q10
- nguon: ch04_full.md > 1.26 RFID tag memory
- goc: false
- cau-hoi: Phân biệt 3 loại bộ nhớ thẻ RFID (**Read-only**, **WORM**, **Read/Write**), phát biểu nào đúng?
- A: Read-only ghi 1 lần khi đóng gói; WORM đổi nhiều lần; Read/Write cố định
- B: Read-only cố định từ nhà máy; WORM ghi 1 lần rồi khóa; Read/Write sửa, khóa được
- C: Read-only cố định từ nhà máy; WORM ghi lại nhiều lần; Read/Write mở vĩnh viễn
- D: Read-only ghi thêm dữ liệu được; WORM giống CD/DVD; Read/Write không khóa vùng
- dap-an: B
- giai-thich: Theo slide 1.26, Read-only được gán ID cố định từ nhà máy (không đổi/không ghi thêm); WORM (Write Once, Read Many) ghi một lần rồi khóa giống CD/DVD; Read/Write cho phép đổi dữ liệu theo thời gian và có thể khóa một phần hoặc toàn bộ vùng dữ liệu.

### Q11
- nguon: ch04_full.md > 1.27 RFID readers
- goc: false
- cau-hoi: Theo bài giảng, tốc độ đọc, liên kết dữ liệu và dạng triển khai của **RFID Readers (Interrogators)** là gì?
- A: Đọc `10–40 thẻ/s`, liên kết một chiều về reader, lắp cố định cổng hoặc POS
- B: Đọc `100–300 thẻ/s`, liên kết một chiều từ thẻ, lắp cố định tại cổng ra/vào
- C: Đọc `500–900 thẻ/s`, liên kết hai chiều không cấp nguồn, dạng cầm tay di động
- D: Đọc `100–300 thẻ/s`, hai chiều, cấp nguồn từ xa, cố định hoặc cầm tay
- dap-an: D
- giai-thich: Slide 1.27 nêu RFID Readers cấp nguồn từ xa cho thẻ, tạo liên kết hai chiều, kiểm kê/lọc kết quả, nối server mạng, đọc 100–300 thẻ/giây và triển khai cố định (cổng ra/vào, POS) hoặc di động/cầm tay.

### Q12
- nguon: ch04_full.md > 1.31 RFID Frequency Ranges (LF & HF)
- goc: false
- cau-hoi: Đối chiếu hai dải tần **LF** và **HF** của RFID theo bảng trong bài giảng, nhận định nào đúng?
- A: LF (13.56 MHz, ≤ 200 cm) làm nền tảng NFC; HF (125–134 kHz) ít bị kim loại ảnh hưởng
- B: LF (125–134 kHz, > 750 cm) đọc nhanh; HF (13.56 MHz) chuyên dùng quản lý chuỗi cung ứng
- C: LF (125–134 kHz, ≤ 200 cm) ít bị kim loại/nước ảnh hưởng; HF (13.56 MHz) làm nền NFC
- D: LF (125–134 kHz) dùng cho thẻ sinh viên, vé xe buýt; HF (860–960 MHz) cấy thú cưng
- dap-an: C
- giai-thich: Theo bảng slide 1.31: LF (125–134 kHz, vài cm–200 cm) ít bị kim loại/nước ảnh hưởng nhưng tốc độ đọc chậm (chip cấy thú cưng, chìa khóa ô tô); HF (13.56 MHz, vài cm–vài m) là nền tảng NFC (thẻ sinh viên, thẻ thanh toán, vé xe buýt).

### Q13
- nguon: ch04_full.md > 1.31 RFID Frequency Ranges (UHF)
- goc: false
- cau-hoi: Dải tần **UHF (`860–960 MHz`)** dùng trong quản lý kho và logistics có đặc tính và hạn chế nào?
- A: Tầm > 750 cm, đọc nhanh nhiều thẻ, dễ bị kim loại và chất lỏng ảnh hưởng
- B: Tầm ≤ 200 cm, ít bị kim loại/nước ảnh hưởng, dùng cấy thú cưng
- C: Tầm > 900 cm, tốc độ cao cho Active Tag, dùng thu phí ETC và theo dõi container
- D: Tầm > 750 cm, ít bị kim loại/nước ảnh hưởng, làm nền tảng cho chuẩn thẻ NFC
- dap-an: A
- giai-thich: Theo slide 1.31, UHF (860–960 MHz) đạt tầm đọc xa thường > 750 cm, tốc độ nhanh và đọc nhiều thẻ đồng thời (phù hợp kho, logistics, chuỗi cung ứng) nhưng nhạy cảm với kim loại và chất lỏng.

### Q14
- nguon: ch04_full.md > 1.31 RFID Frequency Ranges (Microwave)
- goc: false
- cau-hoi: Dải tần RFID nào đạt tầm đọc xa nhất (vượt `900 cm`), tốc độ dữ liệu cao, dùng với **Active Tag** cho thu phí **ETC** và theo dõi container?
- A: LF – Low Frequency (`125–134 kHz`)
- B: Microwave (`2.45 GHz / 5.8 GHz`)
- C: HF – High Frequency (`13.56 MHz`)
- D: UHF – Ultra-High Frequency (`860–960 MHz`)
- dap-an: B
- giai-thich: Theo bảng tại slide 1.31, Microwave Frequency (2.45 GHz / 5.8 GHz) có tầm đọc xa nhất (vượt 900 cm ở 2.45 GHz), tốc độ dữ liệu cao, dùng với Active Tag cho Electronic Toll Collection (ETC) và Container Tracking.

### Q15
- nguon: ch04_full.md > 1.32–1.34 RFID Tech Internals
- goc: false
- cau-hoi: Trong nguyên lý ghép nối RFID, sự khác biệt giữa **Inductive Coupling** và **Propagation Coupling** là gì?
- A: Inductive đọc thẻ ở khoảng cách xa; Propagation đọc thẻ cận tiếp tầm ngắn
- B: Inductive dùng cho Active Tag có pin; Propagation nối dữ liệu tới Host System
- C: Inductive đọc thẻ cận tiếp/thụ động tầm ngắn; Propagation đọc ở khoảng cách xa
- D: Inductive hoạt động ở băng Microwave tầm xa; Propagation dùng cho thẻ cận tiếp LF
- dap-an: C
- giai-thich: Slide 1.32–1.34 phân biệt hai cơ chế: Inductive Coupling dùng lấy dữ liệu từ thẻ cận tiếp/thẻ thụ động (proximity card – passive tags) ở khoảng cách ngắn; còn Propagation Coupling dùng đọc thẻ hoạt động ở khoảng cách xa hơn.

### Q16
- nguon: ch04_full.md > 1.35 Data Transfer
- goc: false
- cau-hoi: Trong truyền dữ liệu RFID, ba kỹ thuật điều chế **ASK**, **FSK** và **PSK** lần lượt biến đổi đại lượng nào của sóng vô tuyến?
- A: ASK đổi tần số; FSK đổi biên độ; PSK đổi công suất phát sóng mang
- B: ASK đổi biên độ; FSK đổi pha khi chuyển bit; PSK chuyển hai tần số
- C: ASK đổi pha tín hiệu; FSK chuyển hai tần số; PSK đổi biên độ sóng
- D: ASK đổi biên độ; FSK chuyển hai tần số; PSK đổi pha khi chuyển 0 ↔ 1
- dap-an: D
- giai-thich: Theo slide 1.35, ASK (Amplitude Shift Keying) thay đổi biên độ sóng theo dữ liệu nhị phân; FSK (Frequency Shift Keying) chuyển qua lại giữa hai tần số; PSK (Phase Shift Keying) thay đổi pha tại chuyển tiếp giữa 0 sang 1 hoặc 1 sang 0.

### Q17
- nguon: ch04_full.md > 1.37, 1.38 & 1.39 RFID Applications
- goc: false
- cau-hoi: Trong các ứng dụng RFID, cặp cơ chế hoạt động nào mô tả đúng **Smart Groceries** và **Smart Cabinet**?
- A: Groceries: xe đẩy qua transceiver tính tiền; Cabinet: kiểm kê định kỳ, báo kệ
- B: Groceries: quét mã vạch ở quầy thu ngân; Cabinet: khóa tủ tự động khi mất mạng
- C: Groceries: kiểm kê định kỳ, cập nhật DB; Cabinet: xe đẩy qua transceiver tính tiền
- D: Groceries: tự lập danh sách mua sắm; Cabinet: cảnh báo quá hạn và gợi ý công thức
- dap-an: A
- giai-thich: Slide 1.38–1.39 mô tả Smart Groceries gắn thẻ RFID mọi món hàng để xe đẩy qua RFID transceiver tính tổng hóa đơn trong vài giây; Smart Cabinet định kỳ truy vấn kiểm kê khi lấy/đặt đồ, cập nhật Server/DB và báo vị trí tủ/kệ cùng hành động cần xử lý.

### Q18
- nguon: ch04_full.md > 1.40 & 1.41 RFID Applications
- goc: false
- cau-hoi: Trong các ứng dụng RFID theo bài giảng, bộ chức năng nào gắn đúng với **Smart Fridge**, **Smart Paper** và **Smart Currency**?
- A: Fridge: định vị sân bay; Paper: gợi ý công thức nấu; Currency: lập danh sách mua
- B: Fridge: báo hết hạn, gợi ý món; Paper: định vị sân bay; Currency: chống tiền giả
- C: Fridge: tư vấn trang phục; Paper: hỗ trợ đổi trả hàng; Currency: quản lý bãi xe
- D: Fridge: báo hết hạn, lập danh sách; Paper: chống tiền giả; Currency: định vị sân bay
- dap-an: B
- giai-thich: Theo slide 1.40–1.41, Smart Fridge nhận diện thực phẩm vào/ra, tự lập danh sách mua sắm, cảnh báo hết hạn và gợi ý công thức nấu ăn; Smart Paper (như vé máy bay) cho biết vị trí hành khách tại sân bay; Smart Currency phục vụ chống tiền giả và theo dõi.
