# Đề ôn cuối kỳ: 14 câu trắc nghiệm gốc (DE-ON-CUOI-KY.docx)

> Tổng số câu: **14** (Toàn bộ 14 câu chắc chắn xuất hiện trong đề thi thật, đã Việt hóa 100% Q1–Q8, giữ nguyên thứ tự Q1–Câu 14).

### Q1
- nguon: DE-ON-CUOI-KY.docx (Ch. 06)
- goc: true
- can-kiem-tra: true
- cau-hoi: Một công ty hiện đang dùng máy chủ IAS với EAP-PEAP dựa trên chứng chỉ kèm MSCHAP, và xác thực không mã hóa qua PAP. Quản trị viên bảo mật cần cấu hình hệ thống không dây mới với: phương thức xác thực PAP; PEAP và EAP cung cấp xác thực hai yếu tố (two-factor authentication). Những hình thức xác thực nào đang được sử dụng? (Chọn 2 đáp án)
- A: PAP
- B: PEAP
- C: MSCHAP
- D: PEAP-MSCHAP
- E: EAP
- F: EAP-PEAP
- dap-an: A, F
- giai-thich: Cấu hình mới yêu cầu PAP (A) cùng PEAP và EAP kết hợp — vì chỉ được chọn 2 đáp án nên chọn gộp EAP-PEAP (F) thay vì tách lẻ B và E (cũng khớp cấu hình EAP-PEAP ở đầu đề). Đánh dấu cần kiểm tra vì câu gốc CompTIA dễ gây tranh cãi cách tách đáp án.

### Q2
- nguon: DE-ON-CUOI-KY.docx (Ch. 07)
- goc: true
- cau-hoi: Một quản trị viên mạng tại văn phòng nhỏ muốn đơn giản hóa việc cấu hình cho các thiết bị di động kết nối vào mạng không dây có mã hóa. Nên triển khai cơ chế nào sau đây nếu quản trị viên không muốn cung cấp mật khẩu Wi-Fi hoặc chứng chỉ số cho nhân viên?
- A: WPS
- B: 802.1X
- C: WPA2-PSK
- D: TKIP
- dap-an: A
- giai-thich: WPS (Wi-Fi Protected Setup) cho phép kết nối thiết bị nhanh bằng nút bấm hoặc mã PIN mà không cần cung cấp mật khẩu Wi-Fi hay cài chứng chỉ cho nhân viên.

### Q3
- nguon: DE-ON-CUOI-KY.docx (Ch. 04)
- goc: true
- cau-hoi: Đâu là rủi ro LỚN NHẤT đối với một công ty khi cho phép nhân viên mang trực tiếp điện thoại thông minh cá nhân vào nơi làm việc (physically bring)?
- A: Chụp ảnh thông tin độc quyền và thiết bị trong các khu vực hạn chế.
- B: Cài đặt phần mềm soft token để kết nối vào mạng không dây của công ty.
- C: Công ty không thể tự động hóa quản lý bản vá (patch management) trên thiết bị thuộc sở hữu cá nhân.
- D: Làm tăng bề mặt tấn công (attack surface) do có nhiều thiết bị mục tiêu hơn trong khuôn viên công ty.
- dap-an: A
- giai-thich: Câu hỏi nhấn mạnh việc mang thiết bị vào công ty về mặt vật lý (physically bring), nên rủi ro lớn nhất về an ninh vật lý là chụp ảnh tài liệu độc quyền hoặc thiết bị trong khu vực hạn chế.

### Q4
- nguon: DE-ON-CUOI-KY.docx (Ch. 04)
- goc: true
- cau-hoi: Một doanh nghiệp vừa cấp phát laptop cho toàn bộ nhân viên kinh doanh. Các laptop này chủ yếu được dùng khi làm việc tại nhà và đi công tác với tần suất sử dụng mạng không dây di động rất cao. Để bảo vệ laptop khi kết nối vào các mạng không dây không đáng tin cậy, phương pháp nào sau đây là TỐT NHẤT để giảm nguy cơ laptop bị xâm nhập?
- A: Lọc địa chỉ MAC (MAC filtering)
- B: Ảo hóa (Virtualization)
- C: Tăng cường bảo mật hệ điều hành (OS hardening)
- D: Danh sách ứng dụng được phép chạy (Application white-listing)
- dap-an: C
- giai-thich: OS hardening (tắt dịch vụ/cổng không cần thiết, bật tường lửa máy trạm, cập nhật bản vá) trực tiếp giảm bề mặt tấn công cho laptop khi kết nối mạng Wi-Fi không tin cậy.

### Q5
- nguon: DE-ON-CUOI-KY.docx (Ch. 04)
- goc: true
- cau-hoi: Một công ty có hai mạng không dây sử dụng captive portal. Một số nhân viên báo lỗi không tin cậy chứng chỉ (trust error) trên trình duyệt khi kết nối vào một trong hai mạng. Cả hai captive portal đều dùng chung một chứng chỉ máy chủ, nhưng chuyên viên phân tích thấy đường dẫn chứng chỉ (Certificate Path) khác nhau: Chứng chỉ 1 là 'Geotrust Global CA -> *company.com', còn Chứng chỉ 2 chỉ có '*company.com'. Cách nào sau đây khắc phục được sự cố?
- A: Sử dụng chứng chỉ đại diện (wildcard certificate).
- B: Sử dụng chuỗi chứng chỉ (certificate chaining).
- C: Sử dụng mô hình tin cậy (trust model).
- D: Sử dụng chứng chỉ xác thực mở rộng (extended validation certificate).
- dap-an: B
- giai-thich: Chứng chỉ 2 bị thiếu chứng chỉ CA trung gian/gốc (Geotrust Global CA) trong đường dẫn chứng chỉ nên trình duyệt báo lỗi tin cậy; cần cấu hình đầy đủ chuỗi chứng chỉ (certificate chaining).

### Q6
- nguon: DE-ON-CUOI-KY.docx (Ch. 04)
- goc: true
- cau-hoi: Một ngân hàng sử dụng mạng không dây để truyền dữ liệu giao dịch thẻ tín dụng về hệ thống thanh toán. Biện pháp nào sau đây PHÙ HỢP NHẤT để bảo vệ thông tin thẻ tín dụng khỏi bị truy cập trái phép bởi những người ở bên ngoài khuôn viên ngân hàng?
- A: Cách ly mạng vật lý (Air gap)
- B: Cảm biến phát hiện hồng ngoại (Infrared detection)
- C: Lồng Faraday (Faraday cage)
- D: Hệ thống phân phối cáp được bảo vệ (Protected distributions)
- dap-an: C
- giai-thich: Lồng Faraday (Faraday cage) chắn sóng điện từ giúp tín hiệu Wi-Fi không lọt ra ngoài khuôn viên ngân hàng, ngăn kẻ tấn công bên ngoài thu bắt sóng.

### Q7
- nguon: DE-ON-CUOI-KY.docx (Ch. 06)
- goc: true
- cau-hoi: Một công ty muốn triển khai xác thực tập trung cho hệ thống mạng không dây. Hệ thống xác thực không dây này phải tích hợp được với dịch vụ thư mục nền (directory back end). Đâu là giải pháp AAA đáp ứng yêu cầu xác thực không dây đó?
- A: TACACS+
- B: MSCHAPv2
- C: RADIUS
- D: LDAP
- dap-an: C
- giai-thich: Máy chủ RADIUS là giải pháp AAA chuẩn cho xác thực mạng không dây tập trung (802.1X) và tích hợp trực tiếp với directory back end như Active Directory/LDAP.

### Q8
- nguon: DE-ON-CUOI-KY.docx (Ch. 06)
- goc: true
- cau-hoi: Một chuyên viên phân tích bảo mật đang đặc tả yêu cầu cho mạng không dây và cần giải thích tính năng bảo mật của các kiến trúc khác nhau. Tính năng nào sau đây được cung cấp bởi cả PEAP, EAP-TLS và EAP-TTLS?
- A: Xoay vòng khóa (Key rotation)
- B: Xác thực hai chiều (Mutual authentication)
- C: Băm an toàn (Secure hashing)
- D: Ghim chứng chỉ (Certificate pinning)
- dap-an: B
- giai-thich: Cả PEAP, EAP-TLS và EAP-TTLS đều thiết lập đường hầm TLS cung cấp xác thực hai chiều (mutual authentication) giữa máy khách và máy chủ.

### Q9
- nguon: DE-ON-CUOI-KY.docx (trùng PDF Chuong-02, tr. 92)
- goc: true
- cau-hoi: Việc di chuyển trạm từ một BSS trong một ESS đến một BSS trong một ESS khác thuộc về?
- A: No transition
- B: BSS transition
- C: ESS transition
- D: Tất cả các phương án trên
- dap-an: C
- giai-thich: Di chuyển từ một BSS trong ESS này sang một BSS thuộc ESS khác thuộc loại ESS transition (trong cùng 1 ESS là BSS transition, trong cùng 1 BSS là No transition).

### Q10
- nguon: DE-ON-CUOI-KY.docx (trùng PDF Chuong-01, tr. 70 · Ch. 08)
- goc: true
- cau-hoi: Kỹ thuật truy cập đa truy cập nào sau đây được sử dụng bởi các hệ thống di động thế hệ thứ hai?
- A: FDMA/FDD và TDMA/FDD
- B: TDMA/FDD và CDMA/FDD
- C: FDMA/FDD và CDMA/FDD
- D: Chỉ FDMA/FDD
- dap-an: B
- giai-thich: Hệ thống di động 2G gồm hai nhánh chính là GSM/IS-136 dùng TDMA/FDD và IS-95 (cdmaOne) dùng CDMA/FDD (còn FDMA/FDD đơn thuần là đặc trưng của 1G).

### Q11
- nguon: DE-ON-CUOI-KY.docx (trùng PDF Chuong-04, tr. 96 · Ch. 02)
- goc: true
- cau-hoi: Một tên gọi khác của Wireless Ethernet 802.11a là?
- A: Wi-Fi
- B: Wi-Fi 4
- C: Wi-Fi 5
- D: Wi-Fi 6
- dap-an: A
- giai-thich: 802.11a thuộc thế hệ Wi-Fi đầu; còn Wi-Fi 4 = 802.11n, Wi-Fi 5 = 802.11ac và Wi-Fi 6 = 802.11ax.

### Q12
- nguon: DE-ON-CUOI-KY.docx (trùng PDF Chuong-04 tr. 90, Chuong-05 tr. 55 · Ch. 07)
- goc: true
- cau-hoi: Khi người dùng kết nối không dây thực hiện xác thực với một điểm truy cập (AP), cả hai sẽ trải qua quá trình xác thực gồm bốn bước, được gọi là gì?
- A: Bắt tay với điểm truy cập (AP-handshaking)
- B: Quá trình bắt tay 4 bước (4-way handshake)
- C: Kết nối 4 bước (4-way connection)
- D: Bắt tay không dây (wireless handshaking)
- dap-an: B
- giai-thich: 4-way handshake là quy trình trao đổi 4 khung EAPOL-Key giữa client và AP trong WPA/WPA2 để xác nhận PMK và sinh khóa phiên tạm thời PTK/GTK.

### Q13
- nguon: DE-ON-CUOI-KY.docx (trùng PDF Chuong-06, tr. 45)
- goc: true
- cau-hoi: Giao thức EAP-FAST (Flexible Authentication via Secure Tunneling) được Cisco phát triển nhằm mục đích gì?
- A: Thay thế hoàn toàn EAP-TLS
- B: Giảm chi phí triển khai chứng chỉ số
- C: Tăng tốc độ truyền tải dữ liệu
- D: Cho phép truy cập mạng không cần xác thực
- dap-an: B
- giai-thich: Cisco phát triển EAP-FAST (dùng PAC) nhằm giảm chi phí triển khai và quản lý hạ tầng chứng chỉ số PKI.

### Q14
- nguon: DE-ON-CUOI-KY.docx (trùng PDF Chuong-07, tr. 86)
- goc: true
- cau-hoi: Một biện pháp bảo vệ mạng WPA2-PSK tốt hơn là?
- A: Dùng mật khẩu ngắn và dễ nhớ
- B: Giảm công suất phát sóng
- C: Thường xuyên thay đổi SSID
- D: Dùng mật khẩu dài, khó đoán và WPA3 nếu có thể
- dap-an: D
- giai-thich: Dùng mật khẩu dài, khó đoán và nâng cấp lên WPA3 (SAE) là biện pháp hiệu quả nhất để chống tấn công từ điển ngoại tuyến lên WPA2-PSK.
