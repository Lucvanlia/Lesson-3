# Chương 01: Giới thiệu về IoT

> Tổng số câu: **15** (Đề cương gốc: 0 · Vận dụng slide: 15)

### Q1
- nguon: ch01_eng.md > 1.3 The concepts of IoT
- goc: false
- cau-hoi: Theo mục 1.3, IoT là mạng thiết bị vật lý nhúng cảm biến, bộ truyền động, phần mềm để thu thập và trao đổi dữ liệu qua Internet; trong đó “Things” được hiểu là gì?
- A: Các thiết bị phần cứng có cảm biến và địa chỉ IP, tách biệt với thực thể sinh học
- B: Nhóm cảm biến, bộ truyền động và phần mềm nhúng lắp đặt trong nhà máy, đô thị
- C: Mọi thứ như đồ gia dụng, tòa nhà, ô tô, con người, động vật, cây cối
- D: Đồ gia dụng, phương tiện cơ giới và các thiết bị điện tử kết nối không dây
- dap-an: C
- giai-thich: Slide 1.3 xác định Things = anything, everything, bao gồm đồ gia dụng, tòa nhà, ô tô cùng cả con người, động vật, cây cối.

### Q2
- nguon: ch01_eng.md > 1.4 The concepts of IoT
- goc: false
- cau-hoi: Theo mục 1.4, tầm nhìn kết nối liền mạch của IoT hướng tới kết nối con người và sự vật theo 6 chiều lý tưởng nào?
- A: Anytime, Anyplace, Anything, Anyone, qua Any path/network và Any service
- B: Anytime, Anyplace, Anything, Anyone, qua Any sensor/actuator và Any protocol
- C: Anytime, Anyplace, Anything, Anyone, sử dụng Any cloud/edge và Any platform
- D: Anytime, Anyplace, Anything, Any device, qua Any bandwidth và Any application
- dap-an: A
- giai-thich: Slide 1.4 nêu IoT cho phép con người và sự vật kết nối Anytime, Anyplace, with Anything and Anyone, lý tưởng qua Any path/network và Any service.

### Q3
- nguon: ch01_eng.md > 1.6 Components of IoT
- goc: false
- cau-hoi: Trong thành phần Sensors và Actuators (mục 1.6), điểm phân biệt chính xác giữa hai bộ phận vật lý này là gì?
- A: Sensors tạo hành động vật lý, còn Actuators thu thập nhiệt độ và chuyển động
- B: Sensors chuyển dữ liệu về hệ thống trung tâm, còn Actuators xử lý tín hiệu số
- C: Sensors chuẩn hóa thông số đầu vào, còn Actuators trực quan hóa dữ liệu hệ thống
- D: Sensors thu thập dữ liệu thực tế; Actuators tạo hành động từ dữ liệu đã xử lý
- dap-an: D
- giai-thich: Theo slide 1.6, Sensors ghi nhận dữ liệu môi trường (nhiệt độ, độ ẩm, chuyển động...), còn Actuators thực hiện hành động dựa trên thông tin đã xử lý.

### Q4
- nguon: ch01_eng.md > 1.7 Components of IoT
- goc: false
- cau-hoi: Theo mục 1.7, các công nghệ Connectivity phổ biến (Wi-Fi, Bluetooth, Zigbee, LoRaWAN, cellular) khác nhau ở 3 đặc trưng cốt lõi nào để phù hợp từng ứng dụng?
- A: Phạm vi truyền dẫn, độ trễ đám mây và khả năng lưu trữ dữ liệu cục bộ
- B: Phạm vi (range), tốc độ dữ liệu (data rate) và mức tiêu thụ năng lượng
- C: Tốc độ dữ liệu (data rate), giao thức tầng ứng dụng và cơ chế mã hóa
- D: Phạm vi phủ sóng (range), chi phí phần cứng và dung lượng bộ nhớ đệm
- dap-an: B
- giai-thich: Slide 1.7 chỉ rõ mỗi lựa chọn Connectivity (Wi-Fi, Bluetooth, Zigbee, LoRaWAN, cellular) có đặc trưng riêng về range, data rate và power consumption.

### Q5
- nguon: ch01_eng.md > 1.8–1.9 Components of IoT
- goc: false
- cau-hoi: Khi dữ liệu cảm biến được truyền không dây tới hệ thống biên để phân tích rồi hiển thị trạng thái, điều khiển thiết bị qua trợ lý giọng nói, hai công đoạn này lần lượt thuộc thành phần nào (mục 1.8–1.9)?
- A: Cloud & Analysis → User Interface
- B: Connectivity → Cloud & Analysis
- C: Sensors & Actuators → User Interface
- D: Cloud & Analysis → Connectivity
- dap-an: A
- giai-thich: Slide 1.8 nêu dữ liệu truyền không dây tới hệ thống cloud-based hoặc edge-based để xử lý và phân tích (Cloud & Analysis); slide 1.9 xếp ứng dụng di động, web dashboard, trợ lý giọng nói vào User Interface.

### Q6
- nguon: ch01_eng.md > 1.12–1.13 Evolution of IoT
- goc: false
- cau-hoi: Theo mục 1.12–1.13, tiến trình phát triển (Evolution of IoT) dịch chuyển mô hình kết nối theo chiều hướng nào?
- A: Từ Things kết nối với Cloud sang Human kết nối với Cloud
- B: Từ Things kết nối với Things sang Human kết nối với Things
- C: Từ Human kết nối với Things sang Things kết nối với Things
- D: Từ Human kết nối với Human sang Human kết nối trực tiếp Cloud
- dap-an: C
- giai-thich: Slides 1.12 và 1.13 minh họa quá trình tiến hóa của IoT từ “Human connecting with Things” sang “Things connecting with Things”.

### Q7
- nguon: ch01_eng.md > 1.14 Architecture of the IoT system
- goc: false
- cau-hoi: Một hệ thống triển khai lớp trung gian gồm Fog node và Gateway giữa cảm biến với đám mây, còn hệ thống khác cho “Things” nối thẳng với nhau. Theo mục 1.14, hai mô hình này lần lượt là gì?
- A: Simple architecture và Hierarchical architecture
- B: Hierarchical architecture và Future architecture
- C: Simple architecture và Future architecture
- D: Future architecture và Hierarchical architecture
- dap-an: B
- giai-thich: Slide 1.14 phân loại 3 kiến trúc: Simple (thiết bị nối trực tiếp server/cloud), Hierarchical (qua lớp trung gian Fog node, Gateway) và Future (Things nối trực tiếp Things).

### Q8
- nguon: ch01_eng.md > 1.17 Four fundamental "pillars" of IoT
- goc: false
- cau-hoi: Trong 4 trụ cột IoT (mục 1.17), năng lực chuyển hóa dữ liệu thu thập thành chức năng mới và năng lực hình thành tương tác, mô hình kinh doanh mới lần lượt thuộc cặp trụ cột nào?
- A: Connections và Collection
- B: Collection và Computation
- C: Creation và Computation
- D: Computation và Creation
- dap-an: D
- giai-thich: Slide 1.17 định nghĩa Computation là năng lực tính toán chuyển hóa dữ liệu thành chức năng mới, còn Creation là khả năng tạo tương tác mới, mô hình kinh doanh và giải pháp sáng tạo.

### Q9
- nguon: ch01_eng.md > 1.21 Benefits of IoT
- goc: false
- cau-hoi: Theo mục 1.21, nội dung nào sau đây KHÔNG nằm trong danh sách các lợi ích của IoT (Benefits of IoT)?
- A: Tự động hóa (Automation) và nâng cao hiệu quả (Efficient)
- B: Thống nhất mọi chuẩn công nghệ và cơ quan điều tiết mạng
- C: Cải thiện mức độ gắn kết khách hàng (Improved customer engagement)
- D: Rút ra thông tin chuyên sâu, dự đoán có ý nghĩa và ứng dụng đa lĩnh vực
- dap-an: B
- giai-thich: Slide 1.21 liệt kê 5 lợi ích gồm Automation, Improved customer engagement, Efficient, Derive meaningful insights & prediction và ứng dụng đa lĩnh vực; đa dạng chuẩn và thiếu cơ quan điều tiết là thách thức ở mục 1.22.

### Q10
- nguon: ch01_eng.md > 1.22 Challenges of IoT
- goc: false
- cau-hoi: Tại mục 1.22 (Challenges of IoT), ba ví dụ Uber/Grab, Facebook và IP Cameras được gắn tương ứng với nhóm thách thức nào?
- A: Quản lý đổi mới của chính phủ – Riêng tư & bảo mật – Dễ bị tấn công mạng
- B: Đa dạng chuẩn công nghệ – Thiếu cơ quan điều tiết – Dễ bị tấn công mạng
- C: Riêng tư & bảo mật – Quản lý đổi mới của chính phủ – Thiếu cơ quan điều tiết
- D: Quản lý đổi mới của chính phủ – Dễ bị tấn công mạng – Đa dạng chuẩn công nghệ
- dap-an: A
- giai-thich: Slide 1.22 minh họa Uber/Grab cho thách thức quản lý đổi mới công nghệ nhanh của chính phủ, Facebook cho Privacy and Security Issues và IP Cameras cho nguy cơ dễ bị tấn công trên Internet.

### Q11
- nguon: ch01_eng.md > 1.29 IoT và Cloud
- goc: false
- cau-hoi: Theo mục 1.29 (IoT và Cloud), hạn chế trực tiếp khi gửi lượng lớn dữ liệu từ thiết bị IoT lên đám mây là gì?
- A: Buộc thiết bị cảm biến phải dừng thu thập dữ liệu để chờ giải phóng bộ nhớ
- B: Mất tương thích giữa các chuẩn kết nối không dây tầm ngắn và mạng di động
- C: Không thể thực hiện lưu trữ dài hạn và phân tích ngoại tuyến trên máy chủ
- D: Làm chậm quá trình xử lý và đòi hỏi thêm băng thông truyền nhận dữ liệu
- dap-an: D
- giai-thich: Slide 1.29 nêu rõ gửi lượng lớn dữ liệu lên cloud làm chậm quá trình xử lý và đòi hỏi thêm băng thông cho việc truyền nhận dữ liệu.

### Q12
- nguon: ch01_eng.md > 1.30 IoT Cloud Platform
- goc: false
- cau-hoi: Theo mục 1.30, cơ chế hoạt động cốt lõi của Edge Computing (tính toán cận biên) trong nền tảng IoT Cloud là gì?
- A: Chuyển toàn bộ dữ liệu thô lên đám mây trung tâm để làm sạch và phân tích
- B: Lưu trữ vĩnh viễn dữ liệu trên cảm biến và ngắt kết nối với nền tảng đám mây
- C: Xử lý, làm sạch, phân tích cục bộ ở biên rồi gửi dữ liệu tiền xử lý lên cloud
- D: Nén luồng dữ liệu thô tại thiết bị đầu cuối để phân tích thời gian thực trên cloud
- dap-an: C
- giai-thich: Slide 1.30 mô tả Edge Computing xử lý ngay trên các node thiết bị IoT ở biên mạng (cleaning, processing, analyzing data locally) và chỉ gửi dữ liệu đã xử lý trước lên cloud.

### Q13
- nguon: ch01_eng.md > 1.32–1.34 IoT Cloud Platforms & Google Cloud IoT
- goc: false
- cau-hoi: Trong 4 nền tảng IoT Cloud (IBM Watson IoT, AWS IoT, Google Cloud IoT, Microsoft Azure IoT), kiến trúc Google Cloud IoT (mục 1.34) gồm 4 thành phần theo đúng trình tự nào?
- A: Data ingest → Data gathering → Data processing → Data analysis
- B: Data gathering → Data ingest → Data processing → Data analysis
- C: Data gathering → Data processing → Data ingest → Data analysis
- D: Data gathering → Data ingest → Data analysis → Data processing
- dap-an: B
- giai-thich: Slide 1.34 chia Google Cloud IoT thành 4 thành phần theo trình tự: Data gathering (thu thập trên thiết bị) → Data ingest (tiếp nhận trên Cloud) → Data processing (xử lý) → Data analysis (phân tích).

### Q14
- nguon: ch01_eng.md > 1.37–1.39 Google Cloud IoT
- goc: false
- cau-hoi: Theo mục 1.37 và 1.39 về Google Cloud IoT, tổ hợp thông tin nào sau đây mô tả đúng về Cloud IoT Edge?
- A: Chạy Android Things OS hoặc Linux-based OS; gồm Edge IoT Core và Edge ML
- B: Chạy Android Things OS hoặc Linux-based OS; gồm Cloud IoT Core và Data Ingest
- C: Chạy trên hệ điều hành nhúng thời gian thực; gồm Edge IoT Core và Data Storage
- D: Dùng Linux-based OS; gồm Edge ML và Data Ingest, còn ML nâng cao chạy trên Cloud
- dap-an: A
- giai-thich: Slide 1.37 nêu Cloud IoT Edge dùng Android Things OS hoặc Linux-based OS và gồm 2 thành phần Edge IoT Core, Edge ML; slide 1.39 khẳng định Data Analytics và ML thực hiện được trên cả Edge hoặc Cloud.

### Q15
- nguon: ch01_eng.md > 1.40 Các công nghệ cần thiết để hỗ trợ triển khai hệ thống IoT
- goc: false
- cau-hoi: Theo mục 1.40, 4 nhóm công nghệ cần thiết để hỗ trợ triển khai hệ thống IoT bao gồm những nhóm nào?
- A: Cảm biến & thiết bị; chuẩn truyền thông IoT; bảo mật mạng biên; nền tảng dữ liệu lớn
- B: Cảm biến & thiết bị; hệ điều hành nhúng IoT; giao thức ứng dụng IoT; đám mây phân tán
- C: Cảm biến & thiết bị; chuẩn truyền thông IoT; giao thức ứng dụng IoT; nền tảng đám mây IoT
- D: Thiết bị đầu cuối IoT; chuẩn định tuyến IP; giao thức ứng dụng IoT; nền tảng phân tích
- dap-an: C
- giai-thich: Slide 1.40 liệt kê 4 nhóm công nghệ hỗ trợ triển khai IoT gồm: cảm biến và thiết bị; một số chuẩn truyền thông cho IoT; các giao thức cho ứng dụng IoT; và nền tảng đám mây IoT.
