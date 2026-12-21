# Chương 05: Cảm biến & Mạng cảm biến không dây (Sensors & Wireless Sensor Network)

> Tổng số câu: **22** (Vận dụng slide: 22)

### Q1
- nguon: ch05.md > 5.3 Introduction
- goc: false
- cau-hoi: Đặc điểm nào sau đây thuộc nhóm tính chất phân biệt WSN với mạng dữ liệu truyền thống?
- A: Tự chủ năng lượng bằng pin nhưng phụ thuộc trạm GSM làm hạ tầng cố định
- B: Vận hành ad-hoc không cần hạ tầng cố định, tốc độ tối đa 1 Mbps
- C: Mở rộng hàng trăm đến hàng nghìn nút qua hệ thống router Wi-Fi cố định
- D: Phần cứng giá rẻ, dễ triển khai với tốc độ truyền tối thiểu 1 Mbps
- dap-an: B
- giai-thich: Theo mục 5.3, WSN phân biệt với mạng truyền thống nhờ tự chủ năng lượng bằng pin, mở rộng hàng trăm đến hàng nghìn nút, vận hành ad-hoc không cần hạ tầng cố định (như GSM hay router Wi-Fi), dễ triển khai, chi phí thấp và tốc độ dữ liệu thấp (tối đa 1 Mbps, không phải tối thiểu 1 Mbps).

### Q2
- nguon: ch05.md > 5.4 Introduction (Reasoning of existence)
- goc: false
- cau-hoi: Trong 4 lý do tồn tại (reasoning of existence) phân biệt WSN với các mạng khác, phát biểu nào KHÔNG đúng với tài liệu?
- A: Thu thập dữ liệu môi trường vật lý bất kể khu vực triển khai khó tiếp cận
- B: Gắn kết trực tiếp người dùng cuối với số đo cảm biến (cyber-to-physical)
- C: Định vị chính xác thông tin theo không gian–thời gian theo nhu cầu ứng dụng
- D: Thiết lập liên kết một chiều gửi số đo, tách rời tác động điều khiển từ xa
- dap-an: D
- giai-thich: Theo mục 5.4, lý do tồn tại thứ tư của WSN là thiết lập liên kết hai chiều (bi-directional link) với không gian vật lý cho tác động điều khiển thích nghi từ xa (remote & adaptable actuation), chứ không phải liên kết một chiều tách rời điều khiển.

### Q3
- nguon: ch05.md > 5.5, 5.24–5.26 WSN Applications & Great Duck Island
- goc: false
- cau-hoi: Trong dự án giám sát môi trường Great Duck Island, mạng WSN được triển khai với quy mô, đại lượng đo và đường truyền Internet nào?
- A: 150 nút đo nhiệt độ, áp suất, độ ẩm về thiết bị trung tâm qua vệ tinh
- B: 150 nút đo nhiệt độ, ánh sáng, độ ẩm về thiết bị trung tâm qua vệ tinh
- C: 150 nút đo nhiệt độ, áp suất, độ ẩm về thiết bị trung tâm qua mạng GSM
- D: 150 nút đo nhiệt độ, áp suất, nồng độ khí về trạm gốc qua router Wi-Fi
- dap-an: A
- giai-thich: Theo mục 5.26, dự án Great Duck Island triển khai 150 nút cảm biến (sensing nodes) trên khắp đảo để chuyển tiếp dữ liệu nhiệt độ, áp suất và độ ẩm về thiết bị trung tâm, sau đó đưa dữ liệu lên Internet thông qua liên kết vệ tinh (satellite link).

### Q4
- nguon: ch05.md > 5.6–5.7 Sensing, Sensor and Actuator
- goc: false
- cau-hoi: Trong vai trò cầu nối giữa thế giới thực và thế giới số, mô tả nào phân biệt ĐÚNG giữa Sensor (Transducer) và Actuator?
- A: Actuator đổi đại lượng vật lý sang điện; Sensor gồm motor, LED, buzzer
- B: Sensor tạo đầu ra cơ học điều khiển hệ thống; Actuator đo ánh sáng, âm thanh
- C: Sensor chuyển năng lượng vật lý sang điện; Actuator gồm motor, LED, buzzer, loa
- D: Transducer thuộc nhóm Actuator phát tín hiệu vật lý như buzzer và speaker
- dap-an: C
- giai-thich: Theo mục 5.6 và 5.7, Sensor (transducer) đo đại lượng vật lý và chuyển một dạng năng lượng thế giới thực thành năng lượng/tín hiệu điện đọc được, còn Actuator di chuyển/điều khiển cơ cấu hoặc tạo đầu ra vật lý như motor, LED, buzzer, speaker (loa).

### Q5
- nguon: ch05.md > 5.8, 5.15 Data Acquisition & Sensing Elements
- goc: false
- cau-hoi: Trong chuỗi thu thập dữ liệu (Data Acquisition), khâu Signal Conditioning nằm ở đâu và thực hiện chức năng nào?
- A: Ngay sau ADC để quy đổi giá trị số thô sang đơn vị đo vật lý tương ứng
- B: Giữa Sensor và ADC để khuếch đại, suy giảm và lọc tần số không mong muốn
- C: Ngay trước DAC để chuyển đổi trực tiếp tín hiệu tương tự sang tín hiệu số
- D: Giữa khối xử lý số và radio để đóng gói dữ liệu cảm biến trước khi truyền
- dap-an: B
- giai-thich: Theo mục 5.8 và 5.15, Signal Conditioning đặt sau Sensor và trước ADC nhằm chuẩn bị tín hiệu (khuếch đại, suy giảm, lọc tần số không mong muốn); ADC chuyển tương tự sang số, mô hình sau ADC quy đổi giá trị thô sang đơn vị đo, còn kết quả xử lý số đi qua DAC và bộ điều hòa tới Actuator.

### Q6
- nguon: ch05.md > 5.9–5.10 Sensor Classification
- goc: false
- cau-hoi: Theo tiêu chí phân loại cảm biến (Analog/Digital và Active/Passive) trong tài liệu, phát biểu nào ĐÚNG?
- A: LDR là Analog–Passive cần ADC; HC-SR04 là Active phát sóng đo phản xạ
- B: PIR là Active phát tia hồng ngoại; MPU6050 là Analog xuất điện áp qua I2C
- C: DS18B20 là Analog cần ADC ngoài; HC-SR04 là Passive hấp thụ năng lượng sẵn có
- D: DHT22 là Analog–Passive cần ADC; MQ series là Digital–Passive không cần ADC
- dap-an: A
- giai-thich: Theo mục 5.9, 5.10 và bảng Trang 11, LDR thuộc nhóm Analog–Passive (xuất tín hiệu liên tục nên cần ADC, hấp thụ ánh sáng sẵn có); HC-SR04 là Digital–Active (tự phát sóng rồi đo phản xạ); còn PIR là Digital–Passive, DS18B20/DHT22/MPU6050 đều là Digital–Passive (không cần ADC), MQ series là Analog–Active.

### Q7
- nguon: ch05.md > Trang 11 - Bảng các loại cảm biến thông dụng
- goc: false
- cau-hoi: Để đo nhiệt độ ở -20°C cùng độ ẩm không khí trong dải 0–100%RH với sai số ±0.5°C, cảm biến nào trong bảng đáp ứng đúng?
- A: DHT11 (1-wire riêng, 3.3–5V) có dải đo -40–80°C và sai số ±2°C
- B: DS18B20 (Dallas 1-Wire, 3–5.5V) đo nhiệt độ -55–125°C cùng độ ẩm
- C: DHT22/AM2302 (1-wire riêng), dải -40–80°C, 0–100%RH, ±0.5°C
- D: BME280 (I2C/SPI, 3.3V) đo nhiệt độ -40–85°C với sai số ±0.5°C
- dap-an: C
- giai-thich: Theo bảng Trang 11, DHT22/AM2302 đo nhiệt độ -40–80°C và độ ẩm 0–100%RH với sai số ±0.5°C, ±2% qua 1-wire riêng (3.3–5V); DHT11 chỉ đo 0–50°C, 20–90%RH (±2°C, ±5%); DS18B20 chỉ đo nhiệt độ (-55–125°C); còn BME280 có sai số nhiệt độ ±1°C.

### Q8
- nguon: ch05.md > Trang 11 - Bảng các loại cảm biến thông dụng
- goc: false
- cau-hoi: Tổ hợp đại lượng đo, giao tiếp và điện áp nào sau đây KHỚP ĐÚNG với bảng các cảm biến thông dụng trong tài liệu?
- A: HC-SR04: khoảng cách 2–400cm, giao tiếp I2C, nguồn 3.3V
- B: BME280: nhiệt độ + ẩm + áp suất, giao tiếp Dallas 1-Wire, nguồn 5V
- C: PIR (HC-SR501): phát hiện chuyển động, xuất Analog, nguồn 3.3V
- D: MPU6050: gia tốc + con quay 3 trục, I2C (0x68/0x69), nguồn 3.3V
- dap-an: D
- giai-thich: Theo bảng Trang 11, MPU6050 đo gia tốc và con quay 3 trục (16-bit) qua I2C địa chỉ 0x68/0x69, nguồn 3.3V; trong khi HC-SR04 dùng TRIG/ECHO digital 5V, BME280 dùng I2C/SPI 3.3V, còn PIR (HC-SR501) xuất Digital 0/1 ở nguồn 5V.

### Q9
- nguon: ch05.md > 5.12–5.13 Sensor Node Architecture
- goc: false
- cau-hoi: Trong kiến trúc 4 khối chính của Sensor Node (mote), hai khối Sensing unit và Processing unit lần lượt bao gồm thành phần nào?
- A: Sensors + ADC (tùy chọn); MCU + Memory xử lý và đóng gói dữ liệu
- B: Sensors + module radio (BLE/LoRa); MCU + khối pin cấp nguồn nút
- C: Sensors + bộ nhớ ngoài (Memory); MCU + ADC chuyển đổi tín hiệu số
- D: Sensors + DAC xuất tương tự; MCU + module thu phát WiFi/Zigbee
- dap-an: A
- giai-thich: Theo mục 5.13, 4 khối chính của Sensor Node gồm: Sensing unit (Sensors và ADC tùy chọn), Processing unit (MCU + Memory để xử lý và đóng gói dữ liệu), Communication unit (module radio WiFi/BLE/LoRa/Zigbee) và Power unit.

### Q10
- nguon: ch05.md > 5.16 Processing Elements
- goc: false
- cau-hoi: Về khối xử lý (Processing Elements) của Sensor Node, xu hướng kiến trúc phần cứng và cách lập trình nào ĐÚNG với tài liệu?
- A: Dịch chuyển từ 8-bit sang 16-bit; lập trình bằng Python hoặc Java
- B: Dịch chuyển từ 16-bit sang 32-bit ARM; lập trình C/Assembly hoặc RTOS
- C: Dịch chuyển từ 32-bit ARM sang 64-bit; vận hành trên hệ điều hành Linux
- D: Duy trì kiến trúc 16-bit cố định; lập trình bằng Node.js trên vi xử lý
- dap-an: B
- giai-thich: Theo mục 5.16, khối xử lý truyền thống dùng kiến trúc 16-bit và đang dịch chuyển sang năng lực tính toán cao hơn (32-bit công nghệ ARM); việc lập trình vi xử lý thực hiện trực tiếp ở mức thấp bằng C/Assembly hoặc sử dụng hệ điều hành thời gian thực (RTOS).

### Q11
- nguon: ch05.md > 5.17 Transceivers
- goc: false
- cau-hoi: Trên Sensor Node, khối nào tiêu thụ công suất cao nhất và Radio Duty Cycling điều khiển nó qua 3 trạng thái nào?
- A: Transceiver vô tuyến; gồm 3 trạng thái Active, Sampling và Deep Sleep
- B: Khối xử lý (MCU + Memory); gồm Transmit/Receive, Idle và Sleep
- C: Khối cảm biến và ADC; gồm Sensing, Processing và Power-down
- D: Transceiver (bộ thu phát vô tuyến); gồm Transmit/Receive, Idle và Sleep
- dap-an: D
- giai-thich: Theo mục 5.17, dù dùng mô hình truyền thống hay System-on-Chip, Transceiver vẫn là phần tử tiêu thụ công suất cao nhất trên Sensor Node; kỹ thuật Radio Duty Cycling đưa nó qua 3 trạng thái: Transmit/Receive, Idle (sẵn sàng nhận) và Sleep (tắt phần lớn mạch chip).

### Q12
- nguon: ch05.md > 5.18 MCU Role, Cluster Head & Base Station
- goc: false
- cau-hoi: Sau khi MCU trên Sensor Node đọc, xử lý và quyết định gửi dữ liệu thô, luồng truyền phân cụm chuẩn diễn ra theo thứ tự nào?
- A: Node → Base Station (gom cục bộ) → Cluster Head (lọc nhiễu) → Gateway
- B: Node → Gateway (gom dữ liệu) → Base Station (lọc nhiễu) → Cluster Head
- C: Node → Cluster Head (gom cục bộ) → Base Station (lọc nhiễu) → Gateway
- D: Cluster Head → Node (lọc nhiễu) → Base Station (gom cục bộ) → Gateway
- dap-an: C
- giai-thich: Theo mục 5.18, MCU là "bộ não" của nút (đọc, xử lý, quyết định gửi và quản lý chế độ ngủ); nhiều Sensor Node gửi dữ liệu thô tới Cluster Head để gom cục bộ tiết kiệm công suất phát, Cluster Head gửi dữ liệu tổng hợp tới Base Station để xử lý, lọc nhiễu rồi đưa ra ngoài qua Internet Gateway.

### Q13
- nguon: ch05.md > 5.20–5.21 General Features & Hardware Examples of Sensor Node
- goc: false
- cau-hoi: Thông số giới hạn tài nguyên hoặc ví dụ phần cứng Sensor Node nào sau đây KHỚP ĐÚNG với tài liệu?
- A: TI MSP430 (32-bit ARM, 48 kB RAM, Linux): 5.1 mA active, 1.8 µA sleep
- B: TI MSP430 (16-bit RISC, 10 kB RAM, TinyOS): 1.8 mA active, 5.1 µA sleep
- C: Nút MICA đạt băng thông hàng trăm Mbps và chạy 7–10 tháng ở tải tối đa
- D: STM32L412KBT6 là chip 8-bit dùng cho thiết kế tham chiếu nút không dây
- dap-an: B
- giai-thich: Theo mục 5.20 và 5.21, ví dụ bo mạch dùng TI MSP430 là vi điều khiển 16-bit RISC (10 kB RAM, 48K Program Flash, 1 MB flash ngoài, chạy TinyOS 1.1.10+, dòng 1.8 mA active / 5.1 µA sleep); nút MICA chỉ chạy 7–10 ngày ở tải tối đa (băng thông hàng trăm Kbps), còn STM32L412KBT6 là vi điều khiển ARM.

### Q14
- nguon: ch05.md > 5.22–5.23, 5.27 WSN Characteristics & Lifetime
- goc: false
- cau-hoi: Đặc điểm vận hành nào khiến WSN ưu tiên giao thức MAC tiết kiệm năng lượng và khả năng thích ứng hơn là băng thông cao?
- A: Pin khó thay, chu kỳ truyền thưa (cỡ giây) nên ưu tiên tuổi thọ mạng
- B: Truyền đơn chặng tầm xa ít hao pin hơn đa chặng nên giảm tải tầng MAC
- C: Tô-pô và mật độ nút cố định giúp MAC duy trì truyền phát liên tục
- D: Nút cảm biến cần băng thông rất rộng nên MAC ưu tiên thông lượng đỉnh
- dap-an: A
- giai-thich: Theo mục 5.23 và 5.27, nút WSN chạy pin rất khó sạc/thay nên kéo dài network lifetime là sống còn; khoảng cách giữa các lần truyền thường dài (tính bằng giây) đòi hỏi MAC tiết kiệm pin; băng thông cao thường không quan trọng, tô-pô biến đổi khi nút chết/gia nhập/di chuyển và truyền tầm ngắn đa chặng giúp tiết kiệm năng lượng.

### Q15
- nguon: ch05.md > 5.28 Sources of Energy Waste in WSN
- goc: false
- cau-hoi: Trong 5 nguồn lãng phí năng lượng của WSN, yếu tố chi phối lớn nhất là gì và khái niệm Overmitting mô tả hiện tượng nào?
- A: Idle listening (50–100% năng lượng thu); nhận nhầm gói tin gửi nút khác
- B: Collisions (50–100% năng lượng phát); truyền tin khi bên nhận chưa sẵn sàng
- C: Overhearing (50–100% năng lượng thu); lắng nghe kênh khi không có lưu lượng đến
- D: Idle listening (50–100% năng lượng thu); truyền tin khi bên nhận chưa sẵn sàng
- dap-an: D
- giai-thich: Theo mục 5.28, 5 nguồn lãng phí năng lượng gồm Idle listening, collisions, overhearing, control overhead và overmitting; trong đó Idle listening chi phối mạnh nhất (tiêu thụ 50–100% năng lượng cần cho việc thu), còn Overmitting là truyền thông điệp khi bên nhận chưa sẵn sàng.

### Q16
- nguon: ch05.md > 5.29 WSN Communication Patterns
- goc: false
- cau-hoi: Khi một nhóm nút cảm biến cùng truyền dữ liệu hội tụ về Cluster Head và khi một nút gửi tin cho các nút lân cận, hai mẫu giao tiếp đó lần lượt là gì?
- A: Multicast và Local Gossip
- B: Broadcast và Convergecast
- C: Convergecast và Local Gossip
- D: Convergecast và Multicast
- dap-an: C
- giai-thich: Theo mục 5.29, Convergecast là khi một nhóm nút gửi dữ liệu hội tụ về một nút đích (BS, Cluster Head hoặc data fusion center), còn Local Gossip là nút gửi tin tới các nút lân cận; Broadcast gửi từ BS tới mọi nút và Multicast gửi tới tập con nút (như Cluster Head tới cụm).

### Q17
- nguon: ch05.md > 5.30, 5.32 WSN Architecture & Communication Standards
- goc: false
- cau-hoi: Xét kiến trúc 3 tầng WSN và hai chuẩn IEEE 802.15.4 với IEEE 802.11, nhận định nào sau đây ĐÚNG?
- A: IEEE 802.11 chuyên cho WSN ít hao pin; Physical lo định dạng dữ liệu
- B: IEEE 802.15.4 dành cho WSN tầm ngắn ít hao pin; Network/MAC lo định tuyến
- C: IEEE 802.15.4 dùng cho WLAN băng thông lớn; Application Layer lo tránh xung đột
- D: IEEE 802.11 dành cho WSN pin hạn chế; Network/MAC nối nút bằng hồng ngoại
- dap-an: B
- giai-thich: Theo mục 5.30 và 5.32, kiến trúc WSN gồm Physical (kết nối radio/hồng ngoại/Bluetooth), Network/MAC (định tuyến, tránh xung đột truy cập kênh) và Application (định dạng dữ liệu gửi BS, VD ZigBee); chuẩn IEEE 802.15.4 thiết kế riêng cho WSN tầm ngắn tốc độ thấp–ít hao pin, còn IEEE 802.11 là chuẩn WLAN xuất hiện ở mạng đời đầu hoặc ít ràng buộc năng lượng.

### Q18
- nguon: ch05.md > 5.33–5.34 Single-Hop vs Multi-Hop & WSN Topologies
- goc: false
- cau-hoi: Khi so sánh 4 tô-pô mạng WSN (Star, Bus, Mesh, Cluster-tree), nhận định nào sau đây ĐÚNG với tài liệu?
- A: Mesh truyền đa chặng mở rộng vùng phủ nhưng phát sinh bài toán định tuyến
- B: Star truyền đơn chặng nên tối ưu công suất phát cho vùng địa lý rất rộng
- C: Cluster-tree dùng chung một đường truyền vật lý cho mạng đơn giản ít nút
- D: Bus kết hợp Star và Mesh theo cấu trúc phân cấp để phục vụ mạng quy mô lớn
- dap-an: A
- giai-thich: Theo mục 5.33 và 5.34, Mesh dùng truyền đa chặng (multi-hop) với các nút chuyển tiếp giúp giảm công suất phát và mở rộng vùng phủ cho mạng lớn nhưng phát sinh bài toán định tuyến; Star (single-hop) khó khả thi trên diện tích lớn; Bus dùng chung đường truyền cho mạng đơn giản ít nút; còn Tree/Cluster-tree kết hợp Star và Mesh theo phân cấp.

### Q19
- nguon: ch05.md > 5.35–5.36 Challenges in WSNs: Energy
- goc: false
- cau-hoi: Trong tối ưu năng lượng WSN, thứ tự 3 tầng tương ứng với: (1) xử lý trong mạng bỏ dữ liệu thừa, (2) bộ nhớ nhỏ–chuyển tác vụ gọn, (3) mã hóa nhanh–đơn giản là gì?
- A: Network Layer → Middleware → Security
- B: Operating System → Network Layer → MAC
- C: Middleware → MAC Layer → Physical Layer
- D: Middleware → Operating System → Security
- dap-an: D
- giai-thich: Theo mục 5.35 và 5.36, Middleware thực hiện in-network processing để loại dữ liệu dư thừa hoặc tổng hợp số đo; Operating System giữ dấu chân bộ nhớ nhỏ và chuyển tác vụ hiệu quả; Security dùng thuật toán mã hóa/xác thực nhanh và đơn giản (còn Physical giảm đóng cắt/rò rỉ CMOS, MAC giảm va chạm/idle listening, Network tìm tuyến tiết kiệm năng lượng).

### Q20
- nguon: ch05.md > 5.37–5.38 Challenges in WSNs: Self-Management
- goc: false
- cau-hoi: Khi WSN vận hành không giám sát, khả năng tự thích nghi tham số cấu hình theo môi trường và khả năng phát hiện, phản ứng trước gián đoạn mạng lần lượt là gì?
- A: Self-optimization và Self-healing
- B: Self-organization và Self-protection
- C: Self-organization và Self-healing
- D: Self-healing và Self-optimization
- dap-an: C
- giai-thich: Theo mục 5.38, Self-organization là khả năng tự thích nghi tham số cấu hình theo trạng thái hệ thống và môi trường; Self-healing là khả năng phát hiện, xác định và phản ứng trước sự cố gián đoạn mạng; trong khi Self-optimization tối ưu tài nguyên hạn chế và Self-protection nhận diện, chống xâm nhập/tấn công.

### Q21
- nguon: ch05.md > 5.39 Challenges in WSNs: Wireless Networks
- goc: false
- cau-hoi: Theo thách thức truyền thông không dây trong WSN, suy hao (Attenuation) và truyền đa chặng (Multi-hop) gây ra hạn chế nào?
- A: Suy hao thu hẹp tầm sóng; Multi-hop giảm trễ nhưng tăng công suất từng nút
- B: Suy hao thu hẹp tầm sóng; Multi-hop tăng trễ, tăng lỗi và khó với duty cycle
- C: Suy hao tăng tỷ lệ va chạm; Multi-hop giảm xác suất lỗi nhờ nhiều nút trung gian
- D: Suy hao tăng va chạm kênh; Multi-hop đơn giản hóa lập lịch duty cycle
- dap-an: B
- giai-thich: Theo mục 5.39, suy hao (Attenuation) làm giới hạn tầm phát sóng vô tuyến, trong khi truyền đa chặng (Multi-hop) làm tăng độ trễ (increased latency), tăng xác suất lỗi/hỏng (increased failure/error probability) và trở nên phức tạp hơn khi kết hợp với chu kỳ hoạt động (duty cycles).

### Q22
- nguon: ch05.md > 5.40 Challenges in WSNs: Decentralization
- goc: false
- cau-hoi: So sánh định tuyến tập trung (Centralized) và phi tập trung (Decentralized) trong WSN, đánh đổi nào sau đây ĐÚNG?
- A: Phi tập trung dùng thông tin cục bộ nên tuyến khó tối ưu nhưng quản lý rẻ
- B: Tập trung tại BS dùng thông tin cục bộ nên thích ứng rẻ khi tô-pô đổi nhanh
- C: Phi tập trung tìm tuyến tối ưu năng lượng tốt hơn nhưng chi phí thiết lập cao
- D: Tập trung để từng nút tự tính tuyến nên giảm tải truyền về Base Station
- dap-an: A
- giai-thich: Theo mục 5.40, định tuyến tập trung (Centralized) tại Base Station thu thập thông tin toàn mạng để lập tuyến "tối ưu" rồi phát lại mọi nút nên rất tốn kém khi topology đổi thường xuyên; ngược lại, định tuyến phi tập trung (Decentralized) dựa trên thông tin cục bộ hạn chế nên tuyến có thể không tối ưu bằng nhưng chi phí thiết lập và quản lý rẻ hơn nhiều.
