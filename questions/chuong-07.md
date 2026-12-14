# Chương 07: WPA, WPA2 & WPA3

> Tổng số câu: **32** (Trích PDF: 29 · Câu gốc docx: 3 · Tự soạn: 0 · Cần kiểm tra lại: 0)

### Q1
- nguon: DE-ON-CUOI-KY.docx
- goc: true
- cau-hoi: Một quản trị viên mạng tại văn phòng nhỏ muốn đơn giản hóa việc cấu hình cho các thiết bị di động kết nối vào mạng không dây có mã hóa. Nên triển khai cơ chế nào sau đây nếu quản trị viên không muốn cung cấp mật khẩu Wi-Fi hoặc chứng chỉ số cho nhân viên?
- A: WPS
- B: 802.1X
- C: WPA2-PSK
- D: TKIP
- dap-an: A
- giai-thich: WPS (Wi-Fi Protected Setup) cho phép kết nối thiết bị nhanh bằng nút bấm hoặc mã PIN mà không cần cung cấp mật khẩu Wi-Fi hay cài chứng chỉ cho nhân viên.

### Q2
- nguon: DE-ON-CUOI-KY.docx (trùng PDF Chuong-04 tr. 90, Chuong-05 tr. 55)
- goc: true
- cau-hoi: Khi người dùng kết nối không dây thực hiện xác thực với một điểm truy cập (AP), cả hai sẽ trải qua quá trình xác thực gồm bốn bước, được gọi là gì?
- A: Bắt tay với điểm truy cập (AP-handshaking)
- B: Quá trình bắt tay 4 bước (4-way handshake)
- C: Kết nối 4 bước (4-way connection)
- D: Bắt tay không dây (wireless handshaking)
- dap-an: B
- giai-thich: 4-way handshake là quy trình trao đổi 4 khung EAPOL-Key giữa client và AP trong WPA/WPA2 để xác nhận PMK và sinh khóa phiên tạm thời PTK/GTK.

### Q3
- nguon: PDF Chuong-07, tr. 77
- goc: false
- cau-hoi: WPA là viết tắt của?
- A: Wireless Protected Algorithm
- B: Wi-Fi Protected Access
- C: Wireless Protocol Authentication
- D: Wireless Protected Application
- dap-an: B
- giai-thich: WPA là viết tắt của Wi-Fi Protected Access.

### Q4
- nguon: PDF Chuong-07, tr. 77
- goc: false
- cau-hoi: WPA được phát triển nhằm thay thế cho?
- A: WPS
- B: Bluetooth
- C: WEP
- D: RADIUS
- dap-an: C
- giai-thich: WPA được Wi-Fi Alliance phát triển làm giải pháp thay thế khẩn cấp cho WEP đã bị bẻ khóa.

### Q5
- nguon: PDF Chuong-07, tr. 77
- goc: false
- cau-hoi: WPA sử dụng giao thức nào để thay thế WEP?
- A: RC4
- B: AES
- C: TKIP
- D: RSA
- dap-an: C
- giai-thich: WPA sử dụng giao thức TKIP (Temporal Key Integrity Protocol) để khắc phục điểm yếu khóa tĩnh của WEP trên phần cứng cũ.

### Q6
- nguon: PDF Chuong-07, tr. 78
- goc: false
- cau-hoi: WPA2 sử dụng thuật toán mã hóa nào?
- A: TKIP
- B: RC4
- C: DES
- D: AES-CCMP
- dap-an: D
- giai-thich: WPA2 (IEEE 802.11i) sử dụng chuẩn mã hóa mạnh AES-CCMP.

### Q7
- nguon: PDF Chuong-07, tr. 78
- goc: false
- cau-hoi: WPA2 có bao nhiêu chế độ triển khai chính?
- A: 1
- B: 2
- C: 3
- D: 4
- dap-an: B
- giai-thich: WPA2 có 2 chế độ triển khai chính: Personal (PSK) và Enterprise (802.1X/EAP/RADIUS).

### Q8
- nguon: PDF Chuong-07, tr. 78
- goc: false
- cau-hoi: WPA-PSK viết tắt của?
- A: Pre-Shared Knowledge
- B: Personal Session Key
- C: Protected Session Key
- D: Pre-Shared Key
- dap-an: D
- giai-thich: WPA-PSK là viết tắt của Wi-Fi Protected Access — Pre-Shared Key (khóa chia sẻ trước).

### Q9
- nguon: PDF Chuong-07, tr. 79
- goc: false
- cau-hoi: Trong WPA-Enterprise, việc xác thực người dùng dựa trên?
- A: Mã PIN
- B: MAC address
- C: Máy chủ RADIUS
- D: Chứng chỉ thiết bị
- dap-an: C
- giai-thich: WPA-Enterprise xác thực từng tài khoản người dùng tập trung thông qua máy chủ RADIUS.

### Q10
- nguon: PDF Chuong-07, tr. 79
- goc: false
- cau-hoi: Điểm yếu của WPA-PSK là gì?
- A: Không có mã hóa
- B: Chia sẻ chung một khóa
- C: Không tương thích với router mới
- D: Không hỗ trợ roaming
- dap-an: B
- giai-thich: Điểm yếu cố hữu của WPA-PSK là mọi thiết bị chia sẻ chung một mật khẩu và dễ bị dò mật khẩu ngoại tuyến nếu lộ handshake.

### Q11
- nguon: PDF Chuong-07, tr. 79
- goc: false
- cau-hoi: WPA sử dụng giao thức nào để xác thực người dùng trong chế độ Enterprise?
- A: DHCP
- B: EAP
- C: FTP
- D: SSL
- dap-an: B
- giai-thich: Trong chế độ Enterprise, WPA sử dụng khung giao thức EAP kết hợp 802.1X để xác thực người dùng.

### Q12
- nguon: PDF Chuong-07, tr. 80
- goc: false
- cau-hoi: Trong WPA, quá trình “4-way handshake” dùng để?
- A: Phân phối IP
- B: Kết nối DHCP
- C: Trao đổi khóa tạm thời
- D: Xác minh MAC
- dap-an: C
- giai-thich: Quá trình bắt tay 4 bước (4-way handshake) dùng để xác nhận PMK và sinh/trao đổi khóa phiên tạm thời (PTK, GTK).

### Q13
- nguon: PDF Chuong-07, tr. 80
- goc: false
- cau-hoi: 4-way handshake” bị lộ có thể dẫn đến?
- A: Tấn công từ chối dịch vụ
- B: Tấn công đoán mật khẩu ngoại tuyến
- C: Tấn công MITM
- D: Tấn công spoofing địa chỉ IP
- dap-an: B
- giai-thich: Bản ghi 4-way handshake bị lộ cho phép kẻ tấn công mang về chạy tấn công đoán mật khẩu ngoại tuyến (offline dictionary attack).

### Q14
- nguon: PDF Chuong-07, tr. 80
- goc: false
- cau-hoi: Thuật toán TKIP có điểm yếu gì?
- A: Không mã hóa gói tin
- B: Sử dụng mã hóa tĩnh
- C: Dễ bị tấn công tái sử dụng gói tin
- D: Không hỗ trợ broadcast
- dap-an: C
- giai-thich: TKIP vẫn dựa trên RC4 và tồn tại lỗ hổng cho phép tấn công tái sử dụng/giải mã gói tin ngắn.

### Q15
- nguon: PDF Chuong-07, tr. 81
- goc: false
- cau-hoi: WPA3 cải thiện bảo mật bằng cách thay thế PSK bằng?
- A: ECDSA
- B: OWE
- C: SAE
- D: ECC
- dap-an: C
- giai-thich: WPA3-Personal thay thế PSK bằng giao thức SAE (Simultaneous Authentication of Equals / Dragonfly).

### Q16
- nguon: PDF Chuong-07, tr. 81
- goc: false
- cau-hoi: Một đặc điểm của tấn công từ điển (dictionary attack) lên WPA là gì?
- A: Cần truy cập vật lý
- B: Diễn ra trực tuyến
- C: Có thể thực hiện ngoại tuyến nếu có bản ghi handshake
- D: Cần thiết bị chuyên dụng
- dap-an: C
- giai-thich: Tấn công từ điển lên WPA2-PSK có thể chạy hoàn toàn ngoại tuyến với tốc độ rất cao nếu kẻ tấn công đã bắt được 4-way handshake.

### Q17
- nguon: PDF Chuong-07, tr. 81
- goc: false
- cau-hoi: Mục tiêu của tấn công KRACK là?
- A: Chiếm quyền truy cập router
- B: Làm nhiễu sóng Wi-Fi
- C: Khai thác điểm yếu trong 4-way handshake
- D: Làm giả SSID
- dap-an: C
- giai-thich: Tấn công KRACK (Key Reinstallation Attack) khai thác điểm yếu trong quá trình bắt tay 4 bước (4-way handshake) của WPA2.

### Q18
- nguon: PDF Chuong-07, tr. 82
- goc: false
- cau-hoi: WPA3 bảo vệ chống lại tấn công từ điển bằng cách?
- A: Tăng độ dài SSID
- B: Không dùng handshake
- C: Dùng forward secrecy
- D: Sử dụng xác thực dựa trên SAE
- dap-an: D
- giai-thich: WPA3 chống tấn công từ điển ngoại tuyến bằng cơ chế xác thực dựa trên SAE (cũng đồng thời mang lại Forward Secrecy).

### Q19
- nguon: PDF Chuong-07, tr. 82
- goc: false
- cau-hoi: Một trong những lỗ hổng chính của WPA2 là?
- A: Không có mã hóa
- B: Không hỗ trợ roaming
- C: Dễ bị brute-force
- D: Không xác thực máy chủ
- dap-an: C
- giai-thich: WPA2-PSK dễ bị tấn công brute-force/từ điển ngoại tuyến nếu người dùng đặt mật khẩu yếu.

### Q20
- nguon: PDF Chuong-07, tr. 82
- goc: false
- cau-hoi: Điều kiện để thực hiện tấn công KRACK là?
- A: Có khóa WPA
- B: Người dùng nhập sai mật khẩu
- C: Nạn nhân kết nối lại mạng
- D: Có MAC address hợp lệ
- dap-an: C
- giai-thich: Để thực hiện KRACK, kẻ tấn công cần nạn nhân thực hiện kết nối/bắt tay lại (reassociation/handshake) để ép cài lại khóa.

### Q21
- nguon: PDF Chuong-07, tr. 83
- goc: false
- cau-hoi: WPA2-Personal phù hợp sử dụng ở đâu?
- A: Doanh nghiệp lớn
- B: Trung tâm dữ liệu
- C: Mạng gia đình
- D: Hệ thống ngân hàng
- dap-an: C
- giai-thich: WPA2-Personal (PSK) phù hợp cho mạng gia đình và văn phòng nhỏ không có máy chủ RADIUS.

### Q22
- nguon: PDF Chuong-07, tr. 83
- goc: false
- cau-hoi: CCMP (dùng trong WPA2) là viết tắt của?
- A: Cipher Counter Mode with MAC Protocol
- B: Certified Cryptographic Message Protection
- C: Cipher Chain Mode Protection
- D: Crypto MAC Mode Protocol
- dap-an: A
- giai-thich: CCMP theo slide giáo trình là Cipher Counter Mode with MAC Protocol (chuẩn đầy đủ: Counter Mode with CBC-MAC Protocol).

### Q23
- nguon: PDF Chuong-07, tr. 83
- goc: false
- cau-hoi: Một điểm mạnh của AES-CCMP so với TKIP là?
- A: Dễ cấu hình
- B: Tốc độ truyền cao hơn
- C: Cung cấp xác thực toàn vẹn dữ liệu mạnh hơn
- D: Không cần khóa
- dap-an: C
- giai-thich: AES-CCMP dùng mã khối AES và CBC-MAC cung cấp khả năng mã hóa và xác thực toàn vẹn dữ liệu mạnh hơn hẳn TKIP.

### Q24
- nguon: PDF Chuong-07, tr. 84
- goc: false
- cau-hoi: WPA3 hỗ trợ mã hóa dữ liệu không cần xác thực qua tính năng nào?
- A: SAE
- B: Simultaneous Authentication of Equals
- C: OWE (Opportunistic Wireless Encryption)
- D: Forward Secrecy
- dap-an: C
- giai-thich: OWE (Opportunistic Wireless Encryption) trong WPA3 tự động mã hóa lưu lượng trên mạng Wi-Fi mở mà không cần mật khẩu.

### Q25
- nguon: PDF Chuong-07, tr. 84
- goc: false
- cau-hoi: SAE trong WPA3 giúp bảo vệ chống lại loại tấn công nào?
- A: MITM
- B: Replay
- C: Brute-force và từ điển
- D: Phishing
- dap-an: C
- giai-thich: SAE chống lại tấn công brute-force và tấn công từ điển ngoại tuyến vì mỗi lần thử mật khẩu đều phải tương tác trực tuyến với AP.

### Q26
- nguon: PDF Chuong-07, tr. 84
- goc: false
- cau-hoi: Để bảo vệ chống thu thập handshake, nên?
- A: Tắt WPA2
- B: Thay đổi mật khẩu mỗi giờ
- C: Sử dụng WPA3 hoặc xác thực 802.1X
- D: Giấu SSID
- dap-an: C
- giai-thich: Nâng cấp lên WPA3 (SAE) hoặc dùng WPA2-Enterprise (802.1X) giúp vô hiệu hóa tấn công thu thập handshake PSK.

### Q27
- nguon: PDF Chuong-07, tr. 85
- goc: false
- cau-hoi: Lỗ hổng KRACK khai thác việc gì trong WPA2?
- A: Reset nonce về giá trị cũ
- B: Sử dụng lại mật khẩu
- C: Tạo SSID giả
- D: Dùng MAC giả
- dap-an: A
- giai-thich: KRACK khai thác việc cài đặt lại khóa ở bước 3 của 4-way handshake làm reset bộ đếm nonce về giá trị cũ, gây tái sử dụng keystream.

### Q28
- nguon: PDF Chuong-07, tr. 85
- goc: false
- cau-hoi: Vì sao WPA3 cần phần cứng mới trên nhiều thiết bị?
- A: Không tương thích với DHCP
- B: Dùng thuật toán mã hóa cũ
- C: Cần tính toán mật mã phức tạp hơn
- D: Dùng IPv6 bắt buộc
- dap-an: C
- giai-thich: WPA3 đòi hỏi năng lực tính toán mật mã phức tạp hơn (như đường cong elliptic trong SAE và GCMP-256) nên nhiều thiết bị cũ không tương thích.

### Q29
- nguon: PDF Chuong-07, tr. 85
- goc: false
- cau-hoi: WPA3 hỗ trợ cấu hình đơn giản thiết bị IoT thông qua?
- A: WPS
- B: WPA-Lite
- C: DPP (Device Provisioning Protocol)
- D: DHCP Snooping
- dap-an: C
- giai-thich: WPA3 hỗ trợ cấu hình nhanh và an toàn cho thiết bị IoT bằng DPP (Device Provisioning Protocol / Wi-Fi Easy Connect) thay cho WPS.

### Q30
- nguon: PDF Chuong-07, tr. 86
- goc: false
- cau-hoi: Giao thức SAE hoạt động như một?
- A: Cơ chế bắt tay đa yếu tố
- B: Thay thế cho handshake 4 bước
- C: Thuật toán sinh khóa công khai
- D: Kênh mã hóa tạm thời
- dap-an: B
- giai-thich: SAE (Dragonfly) đóng vai trò cơ chế bắt tay xác thực ngang hàng thay thế cho bước xác thực PSK dễ tổn thương trong 4-way handshake.

### Q31
- nguon: DE-ON-CUOI-KY.docx (trùng PDF Chuong-07, tr. 86)
- goc: true
- cau-hoi: Một biện pháp bảo vệ mạng WPA2-PSK tốt hơn là?
- A: Dùng mật khẩu ngắn và dễ nhớ
- B: Giảm công suất phát sóng
- C: Thường xuyên thay đổi SSID
- D: Dùng mật khẩu dài, khó đoán và WPA3 nếu có thể
- dap-an: D
- giai-thich: Dùng mật khẩu dài, khó đoán và nâng cấp lên WPA3 là biện pháp bảo vệ hiệu quả nhất cho mạng Wi-Fi (trùng Câu 14 đề gốc).

### Q32
- nguon: PDF Chuong-07, tr. 86
- goc: false
- cau-hoi: WPA2 vẫn có thể bị tấn công nếu?
- A: Không có mật khẩu
- B: Dùng mật khẩu yếu
- C: Có DHCP
- D: Có MAC filtering
- dap-an: B
- giai-thich: WPA2-PSK vẫn có thể bị bẻ khóa nhanh chóng nếu người dùng đặt mật khẩu yếu, dễ đoán.
