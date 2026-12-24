# Chương 04: Cơ bản an toàn không dây

> Tổng số câu: **30** (Trích PDF: 26 · Câu gốc docx: 4 · Tự soạn: 0 · Cần kiểm tra lại: 2)

### Q1
- nguon: DE-ON-CUOI-KY.docx
- goc: true
- cau-hoi: Đâu là rủi ro LỚN NHẤT đối với một công ty khi cho phép nhân viên mang trực tiếp điện thoại thông minh cá nhân vào nơi làm việc (physically bring)?
- A: Chụp ảnh thông tin độc quyền và thiết bị trong các khu vực hạn chế.
- B: Cài đặt phần mềm soft token để kết nối vào mạng không dây của công ty.
- C: Công ty không thể tự động hóa quản lý bản vá (patch management) trên thiết bị thuộc sở hữu cá nhân.
- D: Làm tăng bề mặt tấn công (attack surface) do có nhiều thiết bị mục tiêu hơn trong khuôn viên công ty.
- dap-an: A
- giai-thich: Câu hỏi nhấn mạnh việc mang thiết bị vào công ty về mặt vật lý (physically bring), nên rủi ro lớn nhất về an ninh vật lý là chụp ảnh tài liệu độc quyền hoặc thiết bị trong khu vực hạn chế.

### Q2
- nguon: DE-ON-CUOI-KY.docx
- goc: true
- cau-hoi: Một doanh nghiệp vừa cấp phát laptop cho toàn bộ nhân viên kinh doanh. Các laptop này chủ yếu được dùng khi làm việc tại nhà và đi công tác với tần suất sử dụng mạng không dây di động rất cao. Để bảo vệ laptop khi kết nối vào các mạng không dây không đáng tin cậy, phương pháp nào sau đây là TỐT NHẤT để giảm nguy cơ laptop bị xâm nhập?
- A: Lọc địa chỉ MAC (MAC filtering)
- B: Ảo hóa (Virtualization)
- C: Tăng cường bảo mật hệ điều hành (OS hardening)
- D: Danh sách ứng dụng được phép chạy (Application white-listing)
- dap-an: C
- giai-thich: OS hardening (tắt dịch vụ/cổng không cần thiết, bật tường lửa máy trạm, cập nhật bản vá) trực tiếp giảm bề mặt tấn công cho laptop khi kết nối mạng Wi-Fi không tin cậy.

### Q3
- nguon: DE-ON-CUOI-KY.docx
- goc: true
- cau-hoi: Một công ty có hai mạng không dây sử dụng captive portal. Một số nhân viên báo lỗi không tin cậy chứng chỉ (trust error) trên trình duyệt khi kết nối vào một trong hai mạng. Cả hai captive portal đều dùng chung một chứng chỉ máy chủ, nhưng chuyên viên phân tích thấy đường dẫn chứng chỉ (Certificate Path) khác nhau: Chứng chỉ 1 là 'Geotrust Global CA -> *company.com', còn Chứng chỉ 2 chỉ có '*company.com'. Cách nào sau đây khắc phục được sự cố?
- A: Sử dụng chứng chỉ đại diện (wildcard certificate).
- B: Sử dụng chuỗi chứng chỉ (certificate chaining).
- C: Sử dụng mô hình tin cậy (trust model).
- D: Sử dụng chứng chỉ xác thực mở rộng (extended validation certificate).
- dap-an: B
- giai-thich: Chứng chỉ 2 bị thiếu chứng chỉ CA trung gian/gốc (Geotrust Global CA) trong đường dẫn chứng chỉ nên trình duyệt báo lỗi tin cậy; cần cấu hình đầy đủ chuỗi chứng chỉ (certificate chaining).

### Q4
- nguon: DE-ON-CUOI-KY.docx
- goc: true
- cau-hoi: Một ngân hàng sử dụng mạng không dây để truyền dữ liệu giao dịch thẻ tín dụng về hệ thống thanh toán. Biện pháp nào sau đây PHÙ HỢP NHẤT để bảo vệ thông tin thẻ tín dụng khỏi bị truy cập trái phép bởi những người ở bên ngoài khuôn viên ngân hàng?
- A: Cách ly mạng vật lý (Air gap)
- B: Cảm biến phát hiện hồng ngoại (Infrared detection)
- C: Lồng Faraday (Faraday cage)
- D: Hệ thống phân phối cáp được bảo vệ (Protected distributions)
- dap-an: C
- giai-thich: Lồng Faraday (Faraday cage) chắn sóng điện từ giúp tín hiệu Wi-Fi không lọt ra ngoài khuôn viên ngân hàng, ngăn kẻ tấn công bên ngoài thu bắt sóng.

### Q5
- nguon: PDF Chuong-04, tr. 87
- goc: false
- cau-hoi: là sự dự đoán về việc truy cập trái phép hoặc đột nhập vào máy tính hoặc dữ liệu thông qua mạng không dây.
- A: Wireless access
- B: Wireless security
- C: Wired Security
- D: Wired device apps
- dap-an: B
- giai-thich: Wireless security (an toàn không dây) là lĩnh vực phòng ngừa truy cập trái phép hoặc đột nhập dữ liệu qua mạng không dây.

### Q6
- nguon: PDF Chuong-04, tr. 87
- goc: false
- cau-hoi: Trong số chúng, loại nào có khả năng bảo mật không dây mạnh nhất?
- A: WEP
- B: WPA
- C: WPA2
- D: WPA3
- dap-an: D
- giai-thich: WPA3 là chuẩn bảo mật Wi-Fi mạnh nhất hiện nay (dùng SAE, Forward Secrecy, mã hóa AES/GCMP).

### Q7
- nguon: PDF Chuong-04, tr. 87
- goc: false
- cau-hoi: Tiêu chuẩn mã hóa nào sau đây có độ bảo mật kém nhất?
- A: WEP
- B: WPA
- C: WPA2
- D: WPA3
- dap-an: A
- giai-thich: WEP là chuẩn mã hóa có độ bảo mật kém nhất do dùng RC4 với IV 24-bit dễ bị bẻ khóa nhanh chóng.

### Q8
- nguon: PDF Chuong-04, tr. 88
- goc: false
- cau-hoi: là tiêu chuẩn IEEE 802.11 cũ từ năm 1999.
- A: WPA2
- B: WPA3
- C: WEP
- D: WPA
- dap-an: C
- giai-thich: WEP là chuẩn bảo mật IEEE 802.11 cũ ra đời từ năm 1999.

### Q9
- nguon: PDF Chuong-04, tr. 88
- goc: false
- cau-hoi: là nút trung tâm của hoạt động không dây 802.11.
- A: WPA
- B: Access Point
- C: WAP
- D: Access Port
- dap-an: B
- giai-thich: Access Point (AP) là nút trung tâm điều phối hoạt động của mạng không dây 802.11 chế độ hạ tầng.

### Q10
- nguon: PDF Chuong-04, tr. 88
- goc: false
- cau-hoi: AP được viết tắt là
- A: Access Point
- B: Access Port
- C: Access Position
- D: Accessing Port
- dap-an: A
- giai-thich: AP là viết tắt của Access Point (Điểm truy cập không dây).

### Q11
- nguon: PDF Chuong-04, tr. 89
- goc: false
- cau-hoi: tương tự như Điểm truy cập (AP) từ 802.11 và các nhà cung cấp dịch vụ di động sử dụng nó để cung cấp vùng phủ sóng tín hiệu.
- A: Base Signal Station
- B: Base Transmitter Station
- C: Base Transceiver Station
- D: Transceiver Station
- dap-an: C
- giai-thich: Base Transceiver Station (BTS) đóng vai trò tương tự AP trong mạng di động tế bào để phủ sóng vô tuyến.

### Q12
- nguon: PDF Chuong-04, tr. 89
- goc: false
- cau-hoi: BTS là viết tắt của
- A: Basement Transceiver Server
- B: Base Transmitter Station
- C: Base Transceiver Server
- D: Base Transceiver Station
- dap-an: D
- giai-thich: BTS là viết tắt của Base Transceiver Station (Trạm thu phát gốc).

### Q13
- nguon: PDF Chuong-04, tr. 89
- goc: false
- cau-hoi: Có loại chế độ xác thực không dây.
- A: 2
- B: 3
- C: 4
- D: 5
- dap-an: A
- giai-thich: Chuẩn 802.11 định nghĩa 2 chế độ xác thực không dây cơ bản (Open System và Shared Key; trong WPA cũng có 2 chế độ Personal và Enterprise).

### Q14
- nguon: PDF Chuong-04, tr. 90
- goc: false
- cau-hoi: WPS là viết tắt của
- A: WiFi Protected System
- B: WiFi Protected Setup
- C: WiFi Protocol Setup
- D: Wireless Protected Setup
- dap-an: B
- giai-thich: WPS là viết tắt của Wi-Fi Protected Setup.

### Q15
- nguon: PDF Chuong-04, tr. 90
- goc: false
- cau-hoi: là một quá trình phân tích lưu lượng không dây có thể hữu ích cho các cuộc điều tra pháp y hoặc trong quá trình khắc phục sự cố không dây.
- A: Wireless Traffic Sniffing
- B: WiFi Traffic Sniffing
- C: Wireless Traffic Checking
- D: Wireless Transmission Sniffing
- dap-an: A
- giai-thich: Wireless Traffic Sniffing là quá trình bắt và phân tích lưu lượng không dây phục vụ điều tra số hoặc khắc phục sự cố.

### Q16
- nguon: PDF Chuong-04, tr. 91
- goc: false
- cau-hoi: Công cụ nào sau đây là công cụ giám sát lưu lượng không dây?
- A: Maltego
- B: BurpSuit
- C: Nessus
- D: Wireshark
- dap-an: D
- giai-thich: Wireshark là công cụ giám sát và phân tích gói tin lưu lượng mạng (bao gồm khung không dây 802.11).

### Q17
- nguon: PDF Chuong-04, tr. 91
- goc: false
- cau-hoi: bắt đầu xuất hiện cách đây vài năm trên các điểm truy cập không dây như một cách mới để thêm hoặc kết nối các thiết bị mới.
- A: WPA2
- B: WPA
- C: WPS
- D: WEP
- dap-an: C
- giai-thich: WPS (Wi-Fi Protected Setup) được tích hợp trên AP để thêm/kết nối thiết bị mới nhanh bằng nút bấm hoặc mã PIN.

### Q18
- nguon: PDF Chuong-04, tr. 91
- goc: false
- cau-hoi: Wi-Fi là viết tắt của-
- A: Wireless Fidelity
- B: Wireless LAN
- C: Wireless FLAN
- D: Không phương án nào ở trên
- dap-an: A
- giai-thich: Trong ngân hàng câu hỏi giáo trình, Wi-Fi thường được giải thích phổ thông là Wireless Fidelity.

### Q19
- nguon: PDF Chuong-04, tr. 92
- goc: false
- cau-hoi: Mạng có dây dễ bị nghe lén và gây nhiễu hơn nhiều so với mạng không dây.
- A: Đúng
- B: Sai
- dap-an: B
- giai-thich: Sai — mạng không dây mới dễ bị nghe lén và gây nhiễu hơn nhiều so với mạng có dây vì sóng phát ra không gian mở.

### Q20
- nguon: PDF Chuong-04, tr. 92
- goc: false
- cau-hoi: “Người dùng có ý định kết nối với một mạng LAN có thể vô tình khóa vào một điểm truy cập không dây từ mạng lân cận.” Bạn sẽ phân loại mối đe dọa mạng không dây này vào loại nào?
- A: Malicious Threat
- B: Network Injection
- C: Denial Of Service
- D: Accidental Association
- dap-an: D
- giai-thich: Accidental Association xảy ra khi người dùng vô tình kết nối nhầm vào điểm truy cập của mạng lân cận.

### Q21
- nguon: PDF Chuong-04, tr. 92
- goc: false
- cau-hoi: “Khi thiếu điểm kiểm soát trung tâm.” Bạn sẽ phân loại mối đe dọa mạng không dây này vào loại nào?
- A: Man in the middle attack
- B: Identity Theft
- C: Ad Hoc Networks
- D: Non-Traditional Networks
- dap-an: C
- giai-thich: Mạng Ad Hoc là mô hình ngang hàng thiếu điểm kiểm soát trung tâm (không có AP), tạo rủi ro kết nối trái phép.

### Q22
- nguon: PDF Chuong-04, tr. 93
- goc: false
- cau-hoi: Khi các điểm truy cập gian lận được tạo ra để truy cập thông tin như mật khẩu.” Bạn sẽ phân loại mối đe dọa mạng không dây này vào loại nào?
- A: Identity Theft
- B: Network Injection
- C: Man in the middle attack
- D: Malicious Association
- dap-an: D
- giai-thich: Dựng điểm truy cập gian lận (Rogue AP) để lừa người dùng kết nối nhằm đánh cắp mật khẩu thuộc loại Malicious Association.

### Q23
- nguon: PDF Chuong-04, tr. 93
- goc: false
- cau-hoi: “Khi các lệnh cấu hình lại giả mạo được sử dụng để tác động đến bộ định tuyến và bộ chuyển mạch nhằm làm giảm hiệu suất mạng.” Bạn sẽ phân loại mối đe dọa này vào loại mạng không dây nào?
- A: Network Injection
- B: Malicious Association
- C: Man in the middle attack
- D: Denial Of Service
- dap-an: A
- giai-thich: Network Injection là tấn công tiêm các khung/lệnh cấu hình giả mạo vào router/switch làm suy giảm hiệu suất mạng.

### Q24
- nguon: PDF Chuong-04, tr. 93
- goc: false
- cau-hoi: “Khi giao tiếp vô tình đi qua đối thủ/bên trung gian.” Bạn sẽ phân loại mối đe dọa này vào loại mạng không dây nào?
- A: Malicious Association
- B: Man in the middle attack
- C: Network Injection
- D: Accidental Association
- dap-an: B
- giai-thich: Man-in-the-Middle (MITM) xảy ra khi luồng giao tiếp bị chuyển hướng đi qua đối thủ trung gian để nghe lén hoặc sửa đổi.

### Q25
- nguon: PDF Chuong-04, tr. 94
- goc: false
- cau-hoi: Khi kẻ tấn công có thể nghe lén lưu lượng mạng và xác định được địa chỉ MAC của máy tính có quyền truy cập mạng.” Bạn sẽ phân loại mối đe dọa mạng không dây này vào loại nào?
- A: Identity Theft.
- B: Man in the middle attack
- C: Network Injection
- D: Accidental Association
- dap-an: A
- giai-thich: Nghe lén để lấy địa chỉ MAC hợp lệ nhằm giả mạo thiết bị được phép truy cập thuộc mối đe dọa Identity Theft.

### Q26
- nguon: PDF Chuong-04, tr. 94
- goc: false
- can-kiem-tra: true
- cau-hoi: SSID là viết tắt của –
- A: Secure Service Identifier
- B: Secure Set Independent Device
- C: Secure Set Identifier
- D: Service Set Independent Device
- dap-an: C
- giai-thich: Slide gốc in nhầm 'Secure Set Identifier' (thực tế chuẩn IEEE 802.11 là Service Set Identifier); đánh dấu cần kiểm tra lại.

### Q27
- nguon: PDF Chuong-04, tr. 94
- goc: false
- cau-hoi: Kỹ thuật nào sau đây không phải là Kỹ thuật Ẩn tín hiệu hợp lệ cho mạng không dây?
- A: giảm cường độ tín hiệu xuống mức thấp nhất sao cho vẫn cung cấp được vùng phủ sóng cần thiết
- B: sử dụng ăng-ten định hướng và kỹ thuật che chắn tín hiệu
- C: lắp đặt điểm truy cập không dây cách xa bên ngoài tòa nhà
- D: không có phương án nào trong số các phương án đã đề cập
- dap-an: D
- giai-thich: Cả 3 kỹ thuật A, B, C đều là kỹ thuật ẩn/giới hạn vùng phủ sóng RF hợp lệ, nên đáp án là D (không có phương án nào sai).

### Q28
- nguon: PDF Chuong-04, tr. 95
- goc: false
- can-kiem-tra: true
- cau-hoi: Bảo mật thiết bị di động được chia thành 3 loại. Loại nào sau đây không phải là loại bảo mật thiết bị di động hợp lệ?
- A: Barrier security
- B: Traffic security
- C: Device security
- D: Tất cả các phương án trên
- dap-an: D
- giai-thich: Cả Barrier security, Traffic security và Device security đều là 3 loại bảo mật thiết bị di động hợp lệ — câu hỏi bị lỗi dịch 'All of the above' thay cho 'None of the above'.

### Q29
- nguon: PDF Chuong-04, tr. 95
- goc: false
- cau-hoi: “Việc cài đặt các ứng dụng của bên thứ ba bị cấm trên nhiều thiết bị phần cứng của công ty như máy tính xách tay, điện thoại di động, v.v.” Điều này thuộc danh mục triển khai bảo mật thiết bị di động nào?
- A: Barrier security
- B: Traffic security
- C: Device security
- D: Không phương án nào ở trên
- dap-an: C
- giai-thich: Cấm cài đặt ứng dụng bên thứ ba trên laptop/điện thoại công ty thuộc danh mục bảo mật thiết bị (Device security).

### Q30
- nguon: PDF Chuong-04, tr. 95
- goc: false
- cau-hoi: VPN là viết tắt của –
- A: Visual Performance Node
- B: Virtual Private Network
- C: Virtual Post Node
- D: Virtual Post Network
- dap-an: B
- giai-thich: VPN là viết tắt của Virtual Private Network (Mạng riêng ảo).
