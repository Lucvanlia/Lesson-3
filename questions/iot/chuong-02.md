# Chương 02: Kiến trúc IoT (IoT Architecture)

> Tổng số câu: **22** (Đề cương gốc: 0 · Vận dụng slide: 22)

### Q1
- nguon: ch02.md > 1.3 IoT’s components
- goc: false
- cau-hoi: Theo chuỗi hoạt động các thành phần IoT ở mục 1.3, 5 bước đầu tiên từ khi cảm biến thu thập dữ liệu diễn ra theo đúng trình tự nào?
- A: Cảm biến → lưu trữ dữ liệu → truyền thông → xử lý phân tích → thiết bị vận hành
- B: Cảm biến → truyền thông → xử lý phân tích → bộ truyền động → thiết bị vận hành
- C: Cảm biến → định vị vị trí → truyền thông → xử lý phân tích → bộ truyền động
- D: Cảm biến → truyền thông → bộ truyền động → lưu trữ dữ liệu → xử lý phân tích
- dap-an: B
- giai-thich: Slide 1.3 mô tả chuỗi: cảm biến thu thập dữ liệu → truyền thông gửi dữ liệu → xử lý phân tích → bộ truyền động thực hiện hành động → thiết bị vận hành → lưu trữ → định vị → nhận diện quản lý.

### Q2
- nguon: ch02.md > 1.4 IoT’s Components
- goc: false
- cau-hoi: Trong 4 nhóm thành phần IoT ở mục 1.4 (Things, Connectivity, Platform, Analytics), hai chức năng “nhận/gửi dữ liệu qua API chuẩn, lưu trữ & xử lý” và “rút ra insight & giao diện người dùng” lần lượt thuộc nhóm nào?
- A: Connectivity và Platform
- B: Analytics và Platform
- C: Platform và Connectivity
- D: Platform và Analytics
- dap-an: D
- giai-thich: Slide 1.4 xác định Platform đảm nhiệm nhận/gửi dữ liệu qua giao diện chuẩn hoặc API, lưu trữ và xử lý dữ liệu; còn Analytics phụ trách rút ra insights và giao diện người dùng.

### Q3
- nguon: ch02.md > 1.5 IoT Devices
- goc: false
- cau-hoi: Theo mục 1.5, phát biểu nào phản ánh đúng đặc điểm định danh và khả năng xử lý của thiết bị IoT (IoT Devices)?
- A: Có danh tính duy nhất, xử lý cục bộ một phần và gửi dữ liệu về server/cloud
- B: Dùng chung danh tính theo nhóm cảm biến để giảm tải xử lý tại máy chủ trung tâm
- C: Trao đổi dữ liệu trực tiếp với người dùng và ủy thác toàn bộ xử lý lên đám mây
- D: Thực hiện giám sát từ xa và xử lý nội bộ, thay thế vai trò máy chủ back-end
- dap-an: A
- giai-thich: Slide 1.5 nêu IoT devices có unique identities, hỗ trợ remote sensing/actuating/monitoring, có thể xử lý cục bộ một số tác vụ và gửi dữ liệu lên máy chủ tập trung hoặc cloud back-end.

### Q4
- nguon: ch02.md > 1.9 Classification
- goc: false
- cau-hoi: Theo phân loại cảm biến Passive và Active ở mục 1.9, nhóm cảm biến nào có khả năng cảm nhận đầu vào độc lập (Active Sensor)?
- A: Accelerometer, Soil Moisture và Temperature Sensor
- B: Soil Moisture, Water-level và Laser Altimeter
- C: Radar, Sounder và Laser Altimeter Sensor
- D: Radar, Accelerometer và Water-level Sensor
- dap-an: C
- giai-thich: Slide 1.9 xếp Radar, Sounder và Laser Altimeter vào Active Sensor (cảm nhận đầu vào độc lập); Accelerometer, Soil Moisture, Water-level và Temperature là Passive Sensor.

### Q5
- nguon: ch02.md > 1.10 Classification
- goc: false
- cau-hoi: Theo mục 1.10, phát biểu nào mô tả đúng đặc trưng cấu tạo và ví dụ của Digital Sensor so với Analog Sensor?
- A: Đầu ra là hàm liên tục của tín hiệu vào; ví dụ gồm PIR và DS1620
- B: Đáp ứng nhị phân, gồm cảm biến analog kèm mạch chuyển bit; ví dụ PIR, DS1620
- C: Đáp ứng nhị phân, thay thế phần tử analog bằng vi xử lý; ví dụ LDR, Analog Pressure
- D: Đầu ra liên tục, thêm mạch lọc nhiễu để cải thiện Digital Sensor; ví dụ LDR, DS1620
- dap-an: B
- giai-thich: Slide 1.10 nêu Digital Sensor phản hồi dạng nhị phân, kết hợp cảm biến analog với mạch điện tử bổ sung để chuyển đổi bit (ví dụ PIR, DS1620); còn LDR, Temperature, Analog Pressure, Analog Hall Effect là Analog Sensor.

### Q6
- nguon: ch02.md > 1.11 Classification
- goc: false
- cau-hoi: Theo mục 1.11, nhóm cảm biến nào sau đây thuộc loại Vector Sensor (đáp ứng phụ thuộc độ lớn, hướng và định hướng của đại lượng đầu vào)?
- A: Temperature, Gas, Color và Smoke Sensor
- B: Accelerometer, Smoke và Magnetic Field Sensor
- C: Gyroscope, Color và Motion Detector Sensor
- D: Accelerometer, Gyroscope và Magnetic Field
- dap-an: D
- giai-thich: Slide 1.11 xếp Accelerometer, Gyroscope, Magnetic Field và Motion Detector vào Vector Sensor; Temperature, Gas, Color và Smoke thuộc Scalar Sensor (chỉ phụ thuộc độ lớn).

### Q7
- nguon: ch02.md > 1.12–1.13 Actuator
- goc: false
- cau-hoi: Theo mục 1.12–1.13, nhận định nào đúng về các bộ truyền động (Actuator) như Electric Motor, Solenoid, Comb Drive hay Piezoelectric?
- A: Cần tín hiệu điều khiển và nguồn năng lượng; tồn tại ở quy mô micro và macro
- B: Cần tín hiệu cảm biến thô và nguồn năng lượng; sản xuất chủ yếu ở quy mô macro
- C: Hoạt động bằng tín hiệu điều khiển mà không cần nguồn năng lượng riêng ở quy mô micro
- D: Chuyển đổi kích thích môi trường thành tín hiệu đọc được ở cả quy mô micro và macro
- dap-an: A
- giai-thich: Slides 1.12–1.13 định nghĩa Actuator là thiết bị cơ khí/điện cơ thực hiện hành động điều khiển, yêu cầu control signal đầu vào và energy source, có ở cả micro và macro scales.

### Q8
- nguon: ch02.md > 1.16–1.18 Building Blocks in IoT
- goc: false
- cau-hoi: Trong 4 khối xây dựng cơ bản của IoT (mục 1.16–1.18), khối nào được xem là “bộ não” trích xuất thông tin giá trị theo thời gian thực và đảm nhiệm mã hóa/giải mã (encryption/decryption)?
- A: Sensors (khối mặt trước gắn địa chỉ IP duy nhất)
- B: Gateways (khối định tuyến kết nối LAN, WAN, PAN)
- C: Processors (vi điều khiển và phần cứng nhúng)
- D: Applications (ứng dụng đám mây cung cấp dịch vụ)
- dap-an: C
- giai-thich: Slide 1.18 mô tả Processors (như vi điều khiển, phần cứng nhúng) là bộ não xử lý dữ liệu cảm biến theo thời gian thực để trích xuất thông tin giá trị và thực hiện encryption/decryption.

### Q9
- nguon: ch02.md > 1.17, 1.19–1.20 Building Blocks in IoT
- goc: false
- cau-hoi: Trong 4 khối xây dựng IoT (mục 1.17, 1.19–1.20), thứ tự đúng tương ứng với 3 vai trò: (1) mặt trước có IP duy nhất chạy tự động hoặc theo người dùng; (2) định tuyến hai chiều qua LAN/WAN/PAN; (3) ứng dụng đám mây tạo ý nghĩa dữ liệu là gì?
- A: Sensors → Applications → Gateways
- B: Sensors → Gateways → Applications
- C: Gateways → Processors → Applications
- D: Processors → Gateways → Applications
- dap-an: B
- giai-thich: Slides 1.17, 1.19 và 1.20 lần lượt xác định Sensors là front end có IP duy nhất, Gateways định tuyến truyền thông hai chiều (LAN, WAN, PAN) và Applications là ứng dụng đám mây tạo ý nghĩa dữ liệu và cung cấp dịch vụ.

### Q10
- nguon: ch02.md > 1.23 The IoT Architectural Landscape
- goc: false
- cau-hoi: Theo mục 1.23 (The IoT Architectural Landscape), nguyên nhân chính khiến việc xây dựng kiến trúc thống nhất và đảm bảo tương tác (interoperability) gặp khó khăn là gì?
- A: Đa lĩnh vực sinh hệ thống độc quyền; quá nhiều chuẩn lựa chọn; tài liệu phân tán
- B: Thiếu chuẩn truyền thông không dây tầm xa; cảm biến chưa hỗ trợ kết nối liên mạng
- C: Các nhà cung cấp áp đặt một chuẩn phần cứng chung làm giảm tốc độ mở rộng mạng
- D: Hạn chế bộ nhớ thiết bị biên khiến kiến trúc phân lớp khó triển khai lên đám mây
- dap-an: A
- giai-thich: Slide 1.23 chỉ ra 4 đặc điểm của bức tranh kiến trúc IoT: đa lĩnh vực tạo hệ thống phức tạp/độc quyền, quá nhiều chuẩn gây trở ngại cho kiến trúc thống nhất và interoperability, cùng tài liệu phân tán khó tra cứu.

### Q11
- nguon: ch02.md > 1.28–1.31 Three Layers
- goc: false
- cau-hoi: Trong kiến trúc IoT 3 lớp cơ bản (mục 1.29–1.31), phát biểu nào mô tả đúng vai trò của các lớp?
- A: Network Layer dùng RFID và mã vạch 2-D để thu thập thông tin vật thể
- B: Perception Layer làm cầu nối truyền dẫn giữa thiết bị và lớp ứng dụng
- C: Application Layer cung cấp tập dịch vụ cố định bất kể dữ liệu cảm biến
- D: Network Layer truyền dẫn có dây hoặc không dây nối cảm biến với ứng dụng
- dap-an: D
- giai-thich: Slides 1.29–1.31 xác định Perception Layer thu thập thông tin như mắt/tai/mũi (RFID, 2-D barcode, sensors), Network Layer truyền dẫn có dây hoặc không dây, và Application Layer cung cấp dịch vụ thay đổi theo dữ liệu cảm biến.

### Q12
- nguon: ch02.md > 1.32 Three Layers
- goc: false
- cau-hoi: Theo ví dụ Hệ thống tưới cây thông minh 3 lớp (mục 1.32), thành phần nào được xếp vào Lớp cảm nhận, Lớp mạng và Lớp ứng dụng theo đúng thứ tự?
- A: Cảm biến độ ẩm – Van điện từ & LoRa – Phần mềm cloud & app di động
- B: Cảm biến độ ẩm & gateway – Kết nối 4G/Wi-Fi – Van điện từ & biểu đồ
- C: Cảm biến độ ẩm & van điện từ – LoRa & 4G/Wi-Fi – Phần mềm cloud
- D: Cảm biến độ ẩm – LoRa, 4G/Wi-Fi & cloud – Biểu đồ & thông báo app
- dap-an: C
- giai-thich: Slide 1.32 phân bổ rõ: Lớp cảm nhận (cảm biến độ ẩm đất, van điện từ), Lớp mạng (LoRa từ cảm biến đến gateway và 4G/Wi-Fi lên cloud) và Lớp ứng dụng (phần mềm cloud so sánh ngưỡng, quyết định tưới, vẽ biểu đồ, báo trên app).

### Q13
- nguon: ch02.md > 1.34, 1.39 Four Layer Architecture
- goc: false
- cau-hoi: Trong kiến trúc 4 lớp (mục 1.34, 1.39), lớp Support Layer (Data Processing Layer) nằm sau Perception Layer đảm nhiệm hai trách nhiệm chính nào?
- A: Loại bỏ dữ liệu thừa xử lý big data rồi chuyển tiếp lên Application Layer
- B: Xác nhận người dùng xác thực, chống mối đe dọa rồi chuyển tới Network Layer
- C: Quản lý mô hình lợi nhuận, quyền riêng tư và điều phối toàn hệ thống IoT
- D: Định tuyến gói tin qua mạng không dây rồi phân tích ngưỡng điều khiển thiết bị
- dap-an: B
- giai-thich: Theo slides 1.34 và 1.39, Support Layer (Data Processing Layer) nhận dữ liệu từ Perception Layer, xác nhận nguồn từ người dùng xác thực, bảo vệ khỏi mối đe dọa rồi mới gửi tới Network Layer.

### Q14
- nguon: ch02.md > 1.25, 1.36 Five Layer Architecture
- goc: false
- cau-hoi: Trong kiến trúc 5 lớp (mục 1.36), nhận định nào sau đây mô tả ĐÚNG về Processing Layer (middleware layer)?
- A: Nhận tin từ Transport Layer, bỏ dữ liệu thừa và xử lý bài toán big data
- B: Nhận tin từ Perception Layer, xác thực người dùng rồi chuyển sang Network Layer
- C: Quản lý mô hình kinh doanh, lợi nhuận, quyền riêng tư và hành vi ứng dụng
- D: Thu thập dữ liệu từ Transport Layer và miễn nhiễm với các cuộc tấn công mạng
- dap-an: A
- giai-thich: Slide 1.36 nêu Processing Layer nhận thông tin từ Transport Layer, loại bỏ dữ liệu thừa để trích xuất thông tin hữu ích, giải quyết bài toán big data và lưu ý lớp này vẫn chịu ảnh hưởng bởi nhiều cuộc tấn công làm giảm hiệu năng.

### Q15
- nguon: ch02.md > 1.37 Five Layer Architecture
- goc: false
- cau-hoi: Trong kiến trúc 5 lớp (mục 1.37), lớp nào đóng vai trò “manager of a whole system”, quản lý mô hình lợi nhuận, quyền riêng tư người dùng và cách thông tin được tạo, lưu trữ, thay đổi?
- A: Processing Layer
- B: Application Layer
- C: Business Layer
- D: Transport Layer
- dap-an: C
- giai-thich: Slide 1.37 xác định Business Layer đóng vai trò người quản lý toàn hệ thống, kiểm soát ứng dụng, mô hình kinh doanh/lợi nhuận, quyền riêng tư người dùng và cách thông tin được tạo, lưu trữ, thay đổi.

### Q16
- nguon: ch02.md > 1.40 Main Design Principles
- goc: false
- cau-hoi: Theo mục 1.40, ba hướng tiếp cận SENSEI, ngành Viễn thông và IoT-A lần lượt tập trung vào mục tiêu nào?
- A: Lõi dịch vụ M2M – Tích hợp thế giới thực – Kiến trúc tham chiếu ARM
- B: Tích hợp thế giới thực – Kiến trúc tham chiếu ARM – Lõi dịch vụ M2M
- C: Kiến trúc tham chiếu ARM – Tích hợp thế giới thực – Lõi dịch vụ M2M
- D: Tích hợp thế giới thực – Lõi dịch vụ M2M – Kiến trúc tham chiếu ARM
- dap-an: D
- giai-thich: Slide 1.40 đối chiếu: SENSEI hướng tới tích hợp thế giới thực vào Internet tương lai; ngành viễn thông định nghĩa common service core cho M2M; IoT-A xây dựng kiến trúc tham chiếu Architectural Reference Model (ARM).

### Q17
- nguon: ch02.md > 1.41 Main Design Principles
- goc: false
- cau-hoi: Trong 9 nguyên tắc thiết kế chính của IoT (mục 1.41), nguyên tắc “Design for lifecycle support” xác định 4 giai đoạn vòng đời nào theo đúng thứ tự?
- A: Analysis, Design, Integration và Maintenance
- B: Planning, Development, Deployment và Execution
- C: Gathering, Ingest, Processing và Analysis
- D: Sensing, Transmission, Storage và Management
- dap-an: B
- giai-thich: Slide 1.41 nêu 4 giai đoạn vòng đời gồm planning, development, deployment và execution, cùng các khía cạnh quản trị như deployment efficiency, design time tools và run-time management.

### Q18
- nguon: ch02.md > 1.43–1.45 M2M IoT Standardized Architecture
- goc: false
- cau-hoi: Trong kiến trúc chuẩn oneM2M (mục 1.43–1.45), phát biểu nào phân biệt ĐÚNG cấu trúc và chức năng giữa các lớp?
- A: Application Layer là khung ngang (horizontal) chứa mạng backhaul MPLS và VPN
- B: Services Layer là thực thể dọc đặc thù ngành, chuẩn hóa northbound API với BI
- C: Application là thực thể dọc chuẩn hóa northbound API–BI; Services là khung ngang
- D: Network Layer cung cấp common services layer và middleware cho bên thứ ba
- dap-an: C
- giai-thich: Slides 1.43–1.45 quy định Application Layer là các vertical entities (northbound API–BI), Services Layer là horizontal framework kèm common services layer (API & middleware), còn Network Layer là miền truyền thông thiết bị/endpoint (như IEEE 802.15.4).

### Q19
- nguon: ch02.md > 1.47–1.49 A Simplified IoT Architecture
- goc: false
- cau-hoi: Trong kiến trúc IoT đơn giản hóa (mục 1.47–1.49), hai ngăn xếp Core IoT Functional Stack và IoT Data Management and Compute Stack được bố trí ra sao, trước dự báo năm 2020 nào của Cisco?
- A: Bố trí song song, căn chỉnh; Cisco dự báo hơn 50 tỷ thiết bị nối mạng IP
- B: Xếp chồng nối tiếp từ dưới lên; Cisco dự báo hơn 50 tỷ thiết bị nối mạng IP
- C: Bố trí song song, căn chỉnh; Cisco dự báo hơn 5 tỷ thiết bị nối mạng IP
- D: Tách biệt theo tầng dọc–ngang; Cisco dự báo hơn 500 triệu thiết bị nối mạng IP
- dap-an: A
- giai-thich: Slides 1.47–1.49 tổ chức hai ngăn xếp song song và căn chỉnh để làm rõ chức năng từng tầng, trong bối cảnh Cisco dự báo hơn 50 tỷ thiết bị kết nối mạng IP vào năm 2020.

### Q20
- nguon: ch02.md > 1.50 Fog Computing
- goc: false
- cau-hoi: Theo mục 1.50 về Fog Computing, điều kiện để một thiết bị trở thành fog node và đơn vị phát triển khái niệm này đầu tiên là gì?
- A: Thiết bị có cảm biến, bộ truyền động và nguồn pin; do Google phát triển
- B: Máy chủ trung tâm dữ liệu có tính toán và lưu trữ lớn; do IBM phát triển
- C: Thiết bị có tính toán, lưu trữ và kết nối mạng; do Microsoft phát triển
- D: Thiết bị có tính toán, lưu trữ và kết nối mạng; do Cisco Systems phát triển
- dap-an: D
- giai-thich: Slide 1.50 nêu bất kỳ thiết bị nào có computing, storage và network connectivity đều có thể là fog node (sát thiết bị IoT như sương mù gần mặt đất), do Flavio Bonomi và Rodolfo Milito của Cisco Systems phát triển đầu tiên.

### Q21
- nguon: ch02.md > 1.52, 1.54 Edge Computing & Cloud vs Fog vs Edge
- goc: false
- cau-hoi: Theo mục 1.52 và 1.54, “mist computing” mở rộng tính toán đến vị trí nào và mô hình thuần Cloud kém khả năng mở rộng vì 3 rào cản chính nào?
- A: Ngay tại gateway trung gian; do thiếu chuẩn IP, tốn pin và suy hao đường truyền
- B: Thẳng thiết bị đầu cuối IoT; do chi phí định tuyến/lưu trữ, báo hiệu và độ trễ
- C: Trên cụm máy chủ biên gần đất; do chi phí phần cứng, mã hóa dữ liệu và phân mảnh OS
- D: Tại tầng dịch vụ đám mây lõi; do chi phí định tuyến/lưu trữ, báo hiệu và thiếu cảm biến
- dap-an: B
- giai-thich: Slide 1.52 giải thích mist computing (Edge Computing) mở rộng fog thẳng vào thiết bị đầu cuối IoT (“on the ground”); slide 1.54 nêu thuần Cloud khó mở rộng vì routing/storage costs, signalling overheads và latency không phù hợp ứng dụng real-time.

### Q22
- nguon: ch02.md > 1.57 Example of ABCD’s of IoT
- goc: false
- cau-hoi: Trong mô hình ABCD của IoT (A: Applications, B: Big data analytics, C: Connectivity, D: Devices, smart and platforms) ở mục 1.57, sai sót thường gặp nào khiến hệ thống chỉ dừng ở thu thập dữ liệu thô?
- A: Tập trung vào phần cứng (D) mà quên đầu tư cho phân tích dữ liệu (B)
- B: Tập trung vào kết nối mạng (C) mà quên đầu tư cho ứng dụng đầu cuối (A)
- C: Tập trung vào ứng dụng di động (A) mà bỏ qua phần cứng và cảm biến (D)
- D: Tập trung vào phân tích dữ liệu lớn (B) mà bỏ qua hạ tầng kết nối (C)
- dap-an: A
- giai-thich: Slide 1.57 cảnh báo sai sót phổ biến là chỉ tập trung vào phần cứng (D) mà quên đầu tư cho phân tích dữ liệu (B), khiến hệ thống chỉ thu thập dữ liệu thô mà không tạo giá trị tối ưu thực sự.
