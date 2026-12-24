# Chương 02: Chuẩn IEEE 802.11

> Tổng số câu: **31** (Trích PDF: 29 · Câu gốc docx: 2 · Tự soạn: 0 · Cần kiểm tra lại: 1)

### Q1
- nguon: DE-ON-CUOI-KY.docx (trùng PDF Chuong-04, tr. 96)
- goc: true
- cau-hoi: Một tên gọi khác của Wireless Ethernet 802.11a là?
- A: Wi-Fi
- B: Wi-Fi 4
- C: Wi-Fi 5
- D: Wi-Fi 6
- dap-an: A
- giai-thich: 802.11a thuộc thế hệ Wi-Fi đầu; còn Wi-Fi 4 = 802.11n, Wi-Fi 5 = 802.11ac và Wi-Fi 6 = 802.11ax.

### Q2
- nguon: PDF Chuong-02, tr. 87
- goc: false
- cau-hoi: Lớp nào trong ngăn xếp giao thức IEEE 802.11 có chức năng kiểm soát luồng và kiểm soát lỗi?
- A: Physical Layer
- B: Logic Link Control Layer
- C: Medium Access Layer
- D: Không phương án nào ở trên
- dap-an: B
- giai-thich: Lớp con LLC (Logical Link Control) trong ngăn xếp IEEE 802 đảm nhiệm kiểm soát luồng và kiểm soát lỗi.

### Q3
- nguon: PDF Chuong-02, tr. 87
- goc: false
- cau-hoi: Đối với IEEE 802.11 Wireless LAN, MSDU là viết tắt của-
- A: MAC service data unit.
- B: Main server data user
- C: Multiframe service datagram usage
- D: MAC server device usage
- dap-an: A
- giai-thich: MSDU là viết tắt của MAC Service Data Unit — khối dữ liệu từ lớp LLC truyền xuống lớp MAC.

### Q4
- nguon: PDF Chuong-02, tr. 87
- goc: false
- cau-hoi: Định nghĩa băng tần và mã hóa tín hiệu không dây là chức năng của lớp nào?
- A: Physical Layer
- B: Logic Link Control Layer
- C: Medium Access Layer
- D: Không phương án nào ở trên
- dap-an: A
- giai-thich: Lớp vật lý (Physical Layer) định nghĩa băng tần, kỹ thuật điều chế và mã hóa tín hiệu không dây.

### Q5
- nguon: PDF Chuong-02, tr. 88
- goc: false
- cau-hoi: Thứ tự đúng của phần đầu khung MAC (MAC header) là:
- A: MAC Control, Destination MAC Address, Source MAC Address
- B: Destination MAC Address, Source MAC Address, MAC Control
- C: Source MAC Address, Destination MAC Address, MAC Control
- D: Không phương án nào ở trên
- dap-an: A
- giai-thich: Thứ tự chuẩn trong phần đầu khung MAC (slide Ch. 02) là MAC Control, Destination MAC Address, Source MAC Address.

### Q6
- nguon: PDF Chuong-02, tr. 88
- goc: false
- cau-hoi: CRC là một thành phần của phần đuôi khung MAC (MAC trailer).
- A: Đúng
- B: Sai
- dap-an: A
- giai-thich: Đúng — mã kiểm tra dư vòng CRC (FCS) nằm ở phần đuôi khung (MAC trailer) để phát hiện lỗi truyền.

### Q7
- nguon: PDF Chuong-02, tr. 88
- goc: false
- cau-hoi: Giao thức truyền dữ liệu đáng tin cậy và kiểm soát truy cập không dây là chức năng của lớp nào?
- A: Physical Layer
- B: Logic Link Control Layer
- C: Medium Access Layer
- D: Không phương án nào ở trên
- dap-an: C
- giai-thich: Lớp con MAC (Medium Access Control) thực hiện kiểm soát truy cập môi trường không dây và truyền khung đáng tin cậy.

### Q8
- nguon: PDF Chuong-02, tr. 89
- goc: false
- cau-hoi: Lớp nào theo dõi các khung đã được truyền và nhận?
- A: Physical Layer
- B: Logic Link Control Layer
- C: Medium Access Layer
- D: Không phương án nào ở trên
- dap-an: B
- giai-thich: Lớp con LLC theo dõi các khung đã truyền và nhận nhằm đảm bảo kiểm soát luồng và lỗi ở mức liên kết logic.

### Q9
- nguon: PDF Chuong-02, tr. 89
- goc: false
- cau-hoi: Khối xây dựng nhỏ nhất của mạng LAN không dây là –
- A: Unit server set
- B: Unit service set
- C: Basic server set
- D: Basic service set
- dap-an: D
- giai-thich: Basic Service Set (BSS) là khối xây dựng nhỏ nhất của mạng LAN không dây IEEE 802.11.

### Q10
- nguon: PDF Chuong-02, tr. 89
- goc: false
- cau-hoi: bao gồm hai hoặc nhiều bộ dịch vụ cơ bản được kết nối với nhau thông qua hệ thống phân phối.
- A: Extended Service Set
- B: Permuted Service Set
- C: Complex Service Set
- D: Multiplex Service Set
- dap-an: A
- giai-thich: Extended Service Set (ESS) gồm hai hay nhiều BSS kết nối với nhau qua hệ thống phân phối (Distribution System).

### Q11
- nguon: PDF Chuong-02, tr. 90
- goc: false
- cau-hoi: IEEE 802.11 định nghĩa các dịch vụ cần được cung cấp bởi mạng LAN không dây để đạt được chức năng tương đương với chức năng vốn có của mạng LAN có dây.
- A: 4
- B: 7
- C: 5
- D: 9
- dap-an: D
- giai-thich: Chuẩn IEEE 802.11 định nghĩa tổng cộng 9 dịch vụ (chia thành Station Services và Distribution Services).

### Q12
- nguon: PDF Chuong-02, tr. 90
- goc: false
- cau-hoi: Các dịch vụ được sử dụng để kiểm soát quyền truy cập và tính bảo mật của mạng LAN IEEE 802.11.
- A: 4
- B: 5
- C: 2
- D: 3
- dap-an: D
- giai-thich: Trong 9 dịch vụ 802.11, có 3 dịch vụ dùng để kiểm soát quyền truy cập và bảo mật (Authentication, Deauthentication, Privacy).

### Q13
- nguon: PDF Chuong-02, tr. 90
- goc: false
- can-kiem-tra: true
- cau-hoi: Các dịch vụ được sử dụng để kiểm soát việc phân phối MDSU giữa các trạm thông qua mạng LAN IEEE 302.11.
- A: 5
- B: 6
- C: 3
- D: 2
- dap-an: A
- giai-thich: Có 5 dịch vụ dùng để kiểm soát việc phân phối MSDU giữa các trạm (Association, Disassociation, Distribution, Integration, Reassociation); 1 dịch vụ còn lại là MSDU Delivery.

### Q14
- nguon: PDF Chuong-02, tr. 91
- goc: false
- cau-hoi: Các dịch vụ được triển khai tại mọi trạm 802.11, bao gồm các trạm AP. Các dịch vụ được cung cấp giữa các BSS.
- A: Station, Distribution
- B: Distribution, Station
- C: Extended, Basic
- D: Basic, Extended
- dap-an: A
- giai-thich: Station services được triển khai tại mọi trạm 802.11 (kể cả AP); Distribution services cung cấp chức năng trao đổi giữa các BSS.

### Q15
- nguon: PDF Chuong-02, tr. 91
- goc: false
- cau-hoi: Dịch vụ cho phép truyền dữ liệu giữa một trạm trên mạng LAN IEEE 802.11 và một trạm trên mạng LAN IEEE 802.x tích hợp.
- A: extension
- B: differentiation
- C: integration
- D: distribution
- dap-an: C
- giai-thich: Dịch vụ Integration cho phép truyền dữ liệu giữa mạng LAN không dây IEEE 802.11 và mạng LAN có dây IEEE 802.x tích hợp.

### Q16
- nguon: PDF Chuong-02, tr. 91
- goc: false
- cau-hoi: Khi một trạm chỉ di chuyển trong phạm vi giao tiếp trực tiếp của các trạm thuộc cùng một BSS, trường hợp này được gọi là:
- A: No transition
- B: BSS transition
- C: ESS transition
- D: Tất cả các phương án trên
- dap-an: A
- giai-thich: Trạm đứng yên hoặc chỉ di chuyển trong phạm vi giao tiếp trực tiếp của một BSS duy nhất gọi là No transition.

### Q17
- nguon: DE-ON-CUOI-KY.docx (trùng PDF Chuong-02, tr. 92)
- goc: true
- cau-hoi: Việc di chuyển trạm từ một BSS trong một ESS đến một BSS trong một ESS khác thuộc về –
- A: No transition
- B: BSS transition
- C: ESS transition
- D: Tất cả các phương án trên
- dap-an: C
- giai-thich: Di chuyển từ một BSS trong ESS này sang một BSS thuộc ESS khác thuộc loại ESS transition (trùng Câu 9 đề gốc).

### Q18
- nguon: PDF Chuong-02, tr. 92
- goc: false
- cau-hoi: Cho phép một liên kết đã thiết lập được chuyển từ AP này sang AP khác, cho phép một trạm di động di chuyển từ BSS này sang BSS khác.” Điều này có thể được gọi là-
- A: Association
- B: Reassociation
- C: Disassociation
- D: Tất cả các phương án trên
- dap-an: B
- giai-thich: Reassociation cho phép chuyển liên kết đã thiết lập từ AP này sang AP khác khi trạm di động chuyển giữa các BSS.

### Q19
- nguon: PDF Chuong-02, tr. 92
- goc: false
- cau-hoi: WLAN có tên đầy đủ là gì?
- A: Mạng cục bộ diện rộng
- B: Mạng cục bộ không dây
- C: Mạng truy cập đất liền không dây
- D: Nút cục bộ không dây
- dap-an: B
- giai-thich: WLAN là viết tắt của Wireless Local Area Network — Mạng cục bộ không dây.

### Q20
- nguon: PDF Chuong-02, tr. 93
- goc: false
- cau-hoi: WLAN sử dụng mức công suất cao và thường yêu cầu giấy phép sử dụng phổ tần.
- A: Đúng
- B: Sai
- dap-an: B
- giai-thich: Sai — WLAN hoạt động ở công suất thấp trên các băng tần không cần cấp phép (như ISM 2.4 GHz, UNII 5 GHz).

### Q21
- nguon: PDF Chuong-02, tr. 93
- goc: false
- cau-hoi: Tên của 300 MHz phổ tần không được cấp phép do FCC phân bổ trong băng tần ISM là gì?
- A: UNII
- B: PCS không được cấp phép
- C: Sóng milimet
- D: Bluetooth
- dap-an: A
- giai-thich: UNII (Unlicensed National Information Infrastructure) là 300 MHz phổ tần không cấp phép ở dải 5 GHz do FCC phân bổ.

### Q22
- nguon: PDF Chuong-02, tr. 93
- goc: false
- cau-hoi: Trong các tiêu chuẩn sau, tiêu chuẩn nào chỉ định một bộ thông số kỹ thuật về kiểm soát truy cập phương tiện (MAC) và lớp vật lý để triển khai WLAN?
- A: IEEE 802.16
- B: IEEE 802.3
- C: IEEE 802.11
- D: IEEE 802.15
- dap-an: C
- giai-thich: IEEE 802.11 là bộ tiêu chuẩn quy định lớp MAC và lớp vật lý cho mạng cục bộ không dây WLAN.

### Q23
- nguon: PDF Chuong-02, tr. 94
- goc: false
- cau-hoi: Tiêu chuẩn nào sau đây không phải là tiêu chuẩn của WLAN?
- A: HIPER-LAN
- B: HIPERLAN/2
- C: IEEE 802.11b
- D: AMPS
- dap-an: D
- giai-thich: AMPS (Advanced Mobile Phone System) là chuẩn mạng di động tế bào 1G, không phải chuẩn WLAN.

### Q24
- nguon: PDF Chuong-02, tr. 94
- goc: false
- cau-hoi: Chuẩn nào sau đây là Chuẩn 802.11 Tốc độ cao?
- A: IEEE 802.15
- B: IEEE 802.15.4
- C: IEEE 802.11g
- D: IEEE 802.11b
- dap-an: D
- giai-thich: IEEE 802.11b được giới thiệu là chuẩn High-Rate 802.11 đầu tiên (nâng tốc độ từ 2 Mbps lên 11 Mbps).

### Q25
- nguon: PDF Chuong-02, tr. 95
- goc: false
- cau-hoi: Kỹ thuật phổ trải rộng nào sau đây được sử dụng trong chuẩn IEEE 802.11 ban đầu?
- A: FHSS và DSSS
- B: THSS và FHSS
- C: THSS và DSSS
- D: Kỹ thuật lai
- dap-an: A
- giai-thich: Chuẩn IEEE 802.11 gốc (1997) sử dụng hai kỹ thuật trải phổ vô tuyến là FHSS và DSSS.

### Q26
- nguon: PDF Chuong-02, tr. 95
- goc: false
- cau-hoi: Chuẩn WLAN nào sau đây được đặt tên là Wi-Fi?
- A: IEEE 802.6
- B: IEEE 802.15.4
- C: DSSS IEEE 802.11b
- D: IEEE 802.11g
- dap-an: C
- giai-thich: Chuẩn DSSS IEEE 802.11b là chuẩn đầu tiên được liên minh WECA (Wi-Fi Alliance) gắn thương hiệu Wi-Fi.

### Q27
- nguon: PDF Chuong-02, tr. 96
- goc: false
- cau-hoi: HIPER-LAN là viết tắt của
- A: Mạng cục bộ vô tuyến độ chính xác cao
- B: Mạng cục bộ vô tuyến hiệu suất cao
- C: Mạng đất liền vô tuyến độ chính xác cao
- D: Nút truy cập liên kết vô tuyến hiệu suất lớn
- dap-an: B
- giai-thich: HIPERLAN là viết tắt của High Performance Radio LAN — Mạng cục bộ vô tuyến hiệu suất cao của châu Âu.

### Q28
- nguon: PDF Chuong-02, tr. 96
- goc: false
- cau-hoi: Phạm vi tốc độ dữ liệu người dùng không đồng bộ do HIPER-LAN cung cấp là bao nhiêu?
- A: 1-100 Mbps
- B: 50-100 Mbps
- C: 1-20 Mbps
- D: 500 Mbps đến 1 Gbps
- dap-an: C
- giai-thich: HIPERLAN/1 cung cấp tốc độ dữ liệu người dùng không đồng bộ trong phạm vi từ 1 đến 20 Mbps.

### Q29
- nguon: PDF Chuong-02, tr. 97
- goc: false
- cau-hoi: Tên của tiêu chuẩn WLAN châu Âu cung cấp tốc độ dữ liệu người dùng lên đến 54 Mbps là gì?
- A: UNII
- B: WISP
- C: MMAC
- D: HIPERLAN/2
- dap-an: D
- giai-thich: HIPERLAN/2 là tiêu chuẩn WLAN châu Âu (5 GHz, OFDM) cung cấp tốc độ lên đến 54 Mbps.

### Q30
- nguon: PDF Chuong-02, tr. 97
- goc: false
- cau-hoi: Phạm vi danh nghĩa của Bluetooth là bao nhiêu?
- A: 1 Km
- B: 10 m
- C: 1 m
- D: 10 Km
- dap-an: B
- giai-thich: Phạm vi phủ sóng danh nghĩa của Bluetooth (Class 2 phổ biến trên thiết bị di động) là khoảng 10 m.

### Q31
- nguon: PDF Chuong-02, tr. 97
- goc: false
- cau-hoi: Bluetooth hoạt động ở băng tần nào?
- A: Băng tần Ka
- B: Băng tần L
- C: Băng tần Ku
- D: Băng tần ISM 2,4 GHz
- dap-an: D
- giai-thich: Bluetooth hoạt động trong băng tần ISM 2,4 GHz không cần cấp phép.
