# Chương 06: Giao thức EAP & IEEE 802.1X

> Tổng số câu: **23** (Trích PDF: 19 · Câu gốc docx: 4 · Tự soạn: 0 · Cần kiểm tra lại: 2)

### Q1
- nguon: DE-ON-CUOI-KY.docx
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
- nguon: DE-ON-CUOI-KY.docx
- goc: true
- cau-hoi: Một công ty muốn triển khai xác thực tập trung cho hệ thống mạng không dây. Hệ thống xác thực không dây này phải tích hợp được với dịch vụ thư mục nền (directory back end). Đâu là giải pháp AAA đáp ứng yêu cầu xác thực không dây đó?
- A: TACACS+
- B: MSCHAPv2
- C: RADIUS
- D: LDAP
- dap-an: C
- giai-thich: Máy chủ RADIUS là giải pháp AAA chuẩn cho xác thực mạng không dây tập trung (802.1X) và tích hợp trực tiếp với directory back end như Active Directory/LDAP.

### Q3
- nguon: DE-ON-CUOI-KY.docx
- goc: true
- cau-hoi: Một chuyên viên phân tích bảo mật đang đặc tả yêu cầu cho mạng không dây và cần giải thích tính năng bảo mật của các kiến trúc khác nhau. Tính năng nào sau đây được cung cấp bởi cả PEAP, EAP-TLS và EAP-TTLS?
- A: Xoay vòng khóa (Key rotation)
- B: Xác thực hai chiều (Mutual authentication)
- C: Băm an toàn (Secure hashing)
- D: Ghim chứng chỉ (Certificate pinning)
- dap-an: B
- giai-thich: Cả PEAP, EAP-TLS và EAP-TTLS đều thiết lập đường hầm TLS cung cấp xác thực hai chiều (mutual authentication) giữa máy khách và máy chủ.

### Q4
- nguon: PDF Chuong-06, tr. 39
- goc: false
- cau-hoi: Chuẩn xác thực IEEE 802.1X thường được áp dụng cho loại mạng nào?
- A: Mạng WAN
- B: Mạng LAN và WLAN
- C: Mạng MAN
- D: Mạng VPN
- dap-an: B
- giai-thich: Chuẩn kiểm soát truy cập theo cổng IEEE 802.1X được áp dụng cho cả mạng LAN có dây và mạng WLAN không dây.

### Q5
- nguon: PDF Chuong-06, tr. 39
- goc: false
- cau-hoi: Trong mô hình 802.1X, thiết bị nào kiểm soát truy cập mạng?
- A: Supplicant
- B: Authenticator
- C: RADIUS
- D: Switch
- dap-an: B
- giai-thich: Authenticator (thường là AP hoặc Switch) đóng vai trò kiểm soát cổng truy cập mạng cho đến khi xác thực thành công.

### Q6
- nguon: PDF Chuong-06, tr. 39
- goc: false
- cau-hoi: Supplicant trong 802.1X là gì?
- A: Máy chủ xác thực
- B: Bộ chuyển mạch mạng
- C: Thiết bị yêu cầu truy cập mạng
- D: Phần mềm mã hóa dữ liệu
- dap-an: C
- giai-thich: Supplicant là thiết bị đầu cuối (hoặc phần mềm trên máy khách) yêu cầu quyền truy cập vào mạng.

### Q7
- nguon: PDF Chuong-06, tr. 40
- goc: false
- cau-hoi: Giao thức nào được sử dụng phổ biến nhất để truyền thông điệp EAP qua mạng Ethernet?
- A: EAP-TLS
- B: EAP-MD5
- C: EAPOL
- D: EAP-TTLS
- dap-an: C
- giai-thich: EAPOL (EAP over LAN) là giao thức chuẩn dùng để đóng gói và truyền thông điệp EAP qua mạng Ethernet/Wi-Fi.

### Q8
- nguon: PDF Chuong-06, tr. 40
- goc: false
- cau-hoi: Trong xác thực 802.1X, RADIUS đóng vai trò gì?
- A: Trình điều khiển thiết bị mạng
- B: Máy chủ cấp phát địa chỉ IP
- C: Máy chủ xác thực (Authentication Server)
- D: Bộ chuyển mạch tầng 2
- dap-an: C
- giai-thich: Trong mô hình 802.1X, máy chủ RADIUS đóng vai trò Authentication Server xác minh thông tin đăng nhập.

### Q9
- nguon: PDF Chuong-06, tr. 40
- goc: false
- cau-hoi: Giao thức EAP là viết tắt của?
- A: Encrypted Access Protocol
- B: Extensible Authentication Protocol
- C: Enhanced Authentication Protocol
- D: External Access Provider
- dap-an: B
- giai-thich: EAP là viết tắt của Extensible Authentication Protocol (Giao thức xác thực mở rộng).

### Q10
- nguon: PDF Chuong-06, tr. 41
- goc: false
- cau-hoi: Giao thức 802.1X hoạt động ở tầng nào trong mô hình OSI?
- A: Tầng 3 – Mạng
- B: Tầng 2 – Liên kết dữ liệu
- C: Tầng 7 – Ứng dụng
- D: Tầng 4 – Giao vận
- dap-an: B
- giai-thich: IEEE 802.1X hoạt động ở tầng 2 (Liên kết dữ liệu) của mô hình OSI.

### Q11
- nguon: PDF Chuong-06, tr. 41
- goc: false
- cau-hoi: Giao thức EAP hỗ trợ kiểu xác thực nào sau đây?
- A: Một yếu tố
- B: Nhiều yếu tố
- C: Mã hóa không đối xứng
- D: Chỉ mã hóa chuỗi văn bản
- dap-an: B
- giai-thich: EAP là khung giao thức linh hoạt hỗ trợ nhiều phương thức và nhiều yếu tố xác thực (mật khẩu, chứng chỉ, token, sinh trắc học).

### Q12
- nguon: PDF Chuong-06, tr. 41
- goc: false
- cau-hoi: Giao thức EAP-TLS sử dụng loại chứng chỉ nào để xác thực?
- A: Chứng chỉ tự ký
- B: Chứng chỉ X.509
- C: Mã OTP
- D: Token vật lý
- dap-an: B
- giai-thich: EAP-TLS sử dụng chứng chỉ số chuẩn X.509 cho cả máy chủ và máy khách để xác thực hai chiều.

### Q13
- nguon: PDF Chuong-06, tr. 42
- goc: false
- cau-hoi: Mục đích chính của EAPOL là gì?
- A: Truyền dữ liệu IP
- B: Truyền dữ liệu mã hóa
- C: Truyền thông điệp EAP qua mạng LAN
- D: Tạo mật khẩu ngẫu nhiên
- dap-an: C
- giai-thich: Mục đích chính của EAPOL là vận chuyển các thông điệp EAP giữa Supplicant và Authenticator trên mạng LAN/WLAN.

### Q14
- nguon: PDF Chuong-06, tr. 42
- goc: false
- cau-hoi: Trong quá trình xác thực 802.1X, khi Supplicant chưa được xác thực, Authenticator sẽ?
- A: Cho phép toàn quyền truy cập mạng
- B: Tự động chuyển sang chế độ bridge
- C: Chỉ cho phép truyền EAPOL
- D: Chặn mọi gói tin
- dap-an: C
- giai-thich: Khi Supplicant chưa xác thực thành công, Authenticator chỉ mở cổng cho gói tin EAPOL và chặn mọi lưu lượng dữ liệu khác.

### Q15
- nguon: PDF Chuong-06, tr. 42
- goc: false
- cau-hoi: Một lợi ích bảo mật chính của EAP-TLS là?
- A: Dễ cấu hình
- B: Không cần chứng chỉ
- C: Xác thực hai chiều bằng chứng chỉ số
- D: Không cần máy chủ xác thực
- dap-an: C
- giai-thich: EAP-TLS cung cấp xác thực hai chiều mạnh mẽ bằng chứng chỉ số cho cả client và server.

### Q16
- nguon: PDF Chuong-06, tr. 43
- goc: false
- can-kiem-tra: true
- cau-hoi: EAP-MD5 không nên dùng trong môi trường bảo mật cao vì?
- A: Không hỗ trợ mã hóa
- B: Không xác thực hai chiều
- C: Dễ bị tấn công từ chối dịch vụ
- D: Không tương thích với mạng Wi-Fi
- dap-an: B
- giai-thich: EAP-MD5 chỉ xác thực một chiều (không xác thực máy chủ) và không sinh khóa mã hóa nên không an toàn cho Wi-Fi.

### Q17
- nguon: PDF Chuong-06, tr. 43
- goc: false
- cau-hoi: Lưu lượng EAP được vận chuyển trong mạng Wi-Fi thông qua giao thức nào?
- A: TCP
- B: UDP
- C: EAPOL
- D: HTTPS
- dap-an: C
- giai-thich: Lưu lượng EAP giữa client và AP trong mạng Wi-Fi được đóng gói và vận chuyển qua giao thức EAPOL.

### Q18
- nguon: PDF Chuong-06, tr. 43
- goc: false
- cau-hoi: Khi kết hợp 802.1X với WPA2-Enterprise, phương thức EAP nào sau đây cung cấp mức bảo mật cao nhất?
- A: EAP-MD5
- B: EAP-PSK
- C: EAP-TTLS
- D: EAP-TLS
- dap-an: D
- giai-thich: EAP-TLS cung cấp mức bảo mật cao nhất trong WPA2-Enterprise nhờ xác thực hai chiều bằng chứng chỉ số X.509.

### Q19
- nguon: PDF Chuong-06, tr. 44
- goc: false
- cau-hoi: Điều gì xảy ra nếu Authenticator không nhận được phản hồi EAP từ Supplicant?
- A: Cho phép truy cập tạm thời
- B: Gửi yêu cầu DHCP
- C: Từ chối truy cập và đóng cổng
- D: Chuyển sang xác thực MAC
- dap-an: C
- giai-thich: Nếu Authenticator không nhận được phản hồi EAP từ Supplicant, nó từ chối truy cập và giữ cổng ở trạng thái đóng.

### Q20
- nguon: PDF Chuong-06, tr. 44
- goc: false
- cau-hoi: Trong khung EAPOL, trường EAPOL Type được sử dụng để?
- A: Xác định địa chỉ IP
- B: Chỉ định loại thông điệp EAPOL (Start, Logoff, Key, Packet, Encapsulated-ASF Alert)
- C: Xác thực mật khẩu
- D: Gửi dữ liệu người dùng
- dap-an: B
- giai-thich: Trường EAPOL Type xác định loại thông điệp EAPOL (Packet, Start, Logoff, Key, Encapsulated-ASF-Alert).

### Q21
- nguon: PDF Chuong-06, tr. 44
- goc: false
- cau-hoi: Lỗ hổng chính khi triển khai EAP-MD5 là gì?
- A: Có thể bị từ chối dịch vụ
- B: Cho phép tấn công MITM do thiếu mã hóa và xác thực máy chủ
- C: Không hỗ trợ IPv6
- D: Không dùng được trong mạng Wi-Fi
- dap-an: B
- giai-thich: EAP-MD5 không mã hóa và không xác thực máy chủ nên rất dễ bị tấn công trung gian (MITM) và dò mật khẩu.

### Q22
- nguon: PDF Chuong-06, tr. 45
- goc: false
- cau-hoi: Trong mô hình xác thực EAP, Supplicant và Authentication Server trao đổi dữ liệu thông qua?
- A: Authenticator
- B: ARP Proxy
- C: Tunnel VPN
- D: HTTP Server
- dap-an: A
- giai-thich: Supplicant và Authentication Server (RADIUS) không nối trực tiếp mà luôn trao đổi qua trung gian Authenticator.

### Q23
- nguon: DE-ON-CUOI-KY.docx (trùng PDF Chuong-06, tr. 45)
- goc: true
- cau-hoi: Giao thức EAP-FAST (Flexible Authentication via Secure Tunneling) được Cisco phát triển nhằm mục đích gì?
- A: Thay thế hoàn toàn EAP-TLS
- B: Giảm chi phí triển khai chứng chỉ số
- C: Tăng tốc độ truyền tải dữ liệu
- D: Cho phép truy cập mạng không cần xác thực
- dap-an: B
- giai-thich: Cisco phát triển EAP-FAST (dùng PAC) nhằm giảm chi phí triển khai và quản lý hạ tầng chứng chỉ số PKI (trùng Câu 13 đề gốc).
