# Chương 06: Nền tảng IoT & Điện toán Đám mây (IoT Platform & Cloud Computing)

> Tổng số câu: **20** (Vận dụng slide: 20)

### Q1
- nguon: ch06_part1.md > 1.2 Components in IoT System Design: Software Components
- goc: false
- cau-hoi: Theo tài liệu, Device Software đóng vai trò gì và ngăn xếp phần mềm hệ thống IoT được chia thành 3 tầng nào?
- A: Lớp quản lý tài nguyên máy ảo đám mây; chia thành 3 tầng IaaS, PaaS và SaaS
- B: Bộ định tuyến gói tin không dây tại biên; gồm Physical, Network/MAC, Application
- C: Chất kết dính giữa phần cứng và ứng dụng Cloud; gồm Devices, Gateways, Cloud
- D: Cầu nối giữa cơ sở dữ liệu và trình duyệt; gồm Sensors, Actuators và Middleware
- dap-an: C
- giai-thich: Theo mục 1.2, Device Software đóng vai trò "chất kết dính" (glue) giữa phần cứng thế giới thực và ứng dụng đám mây (giao tiếp Cloud/cục bộ, thu thập dữ liệu cảm biến, phân tích thời gian thực và điều khiển); ngăn xếp phần mềm hệ thống IoT chia thành 3 tầng: Devices, Gateways và Cloud.

### Q2
- nguon: ch06_part1.md > 1.3 Software Stack for Devices
- goc: false
- cau-hoi: Trong Software Stack for Devices, hai thành phần lần lượt giúp truy cập flash/GPIO/serial của MCU và nâng cấp firmware/giám sát pin từ xa là gì?
- A: Hardware Abstraction và Remote Management
- B: IoT Operating System và Hardware Abstraction
- C: Communication Support và Remote Management
- D: Hardware Abstraction và Application Enablement
- dap-an: A
- giai-thich: Theo mục 1.3, 4 đặc trưng của Device Software Stack gồm: IoT Operating System (nhúng/thời gian thực cho thiết bị hạn chế tài nguyên), Hardware Abstraction (truy cập flash, GPIO, giao tiếp nối tiếp của MCU), Communication Support (Bluetooth, Z-Wave, Thread, CAN bus, MQTT, CoAP) và Remote Management (cập nhật firmware, theo dõi pin từ xa).

### Q3
- nguon: ch06_part1.md > 1.4–1.5 Software Stack for Gateway
- goc: false
- cau-hoi: Tổ hợp đặc trưng nào thuộc Software Stack for Gateway giúp xử lý độ trễ mạng, chế độ offline và tương tác giữa thiết bị không tương thích?
- A: Chạy RTOS cho MCU tài nguyên thấp, cung cấp lớp Hardware Abstraction
- B: Vận hành Device Registry tập trung và mở rộng dọc trên nhiều Cloud PaaS
- C: Thay thế bộ ảo hóa Hypervisor để chạy trực tiếp máy ảo VM trên cảm biến
- D: Chạy OS đa dụng (Linux), Runtime (Java/Python/Node.js) và lưu trữ cục bộ
- dap-an: D
- giai-thich: Theo mục 1.4 và 1.5, Gateway là điểm gom (aggregation point) xử lý biên và giải quyết tương tác (interoperability) giữa thiết bị không tương thích; ngăn xếp phần mềm gồm OS đa dụng (Linux), Application Container/Runtime (Java, Python, Node.js), Communication & Connectivity, Data Management & Messaging (lưu trữ cục bộ hỗ trợ offline/độ trễ) và Remote Management.

### Q4
- nguon: ch06_part1.md > 1.6 Software Stack for Cloud
- goc: false
- cau-hoi: Trong Software Stack for Cloud, mở rộng ngang (horizontal scale) và mở rộng dọc (vertical scale) lần lượt nhằm đáp ứng yêu cầu nào?
- A: Đáp ứng sự đa dạng giải pháp IoT; hỗ trợ số lượng lớn thiết bị kết nối
- B: Hỗ trợ số lượng lớn thiết bị kết nối; đáp ứng sự đa dạng giải pháp IoT
- C: Giảm độ trễ xử lý ngoại tuyến tại biên; nâng cấp firmware cho từng MCU
- D: Tăng tốc độ truyền tin của Gateway; giảm số giao thức kết nối cần hỗ trợ
- dap-an: B
- giai-thich: Theo mục 1.6, IoT Cloud Platform (như OpenShift, AWS, Microsoft Azure, Cloud Foundry) mở rộng theo chiều ngang (horizontally) để hỗ trợ số lượng lớn thiết bị kết nối và mở rộng theo chiều dọc (vertically) để đáp ứng sự đa dạng của các giải pháp IoT.

### Q5
- nguon: ch06_part1.md > 1.7 Software Stack for Cloud
- goc: false
- cau-hoi: Trong 5 chức năng của IoT Cloud Platform, thành phần nào chuẩn hóa (normalize) đa giao thức/định dạng và thành phần nào quản lý sổ định danh thiết bị tập trung?
- A: Connectivity & Message Routing; Device Management & Device Registry
- B: Data Management & Storage; Event Management, Analytics & UI
- C: Application Enablement (API); Connectivity & Message Routing
- D: Event Management, Analytics & UI; Device Management & Device Registry
- dap-an: A
- giai-thich: Theo mục 1.7, Connectivity & Message Routing tương tác với số lượng rất lớn thiết bị/gateway dùng giao thức và định dạng khác nhau rồi chuẩn hóa (normalize) để dễ tích hợp; Device Management & Device Registry cung cấp sổ đăng ký tập trung định danh thiết bị/gateway, cấp phát cập nhật phần mềm và quản lý thiết bị.

### Q6
- nguon: ch06_part1.md > 1.8 Cross-Stack Functionality
- goc: false
- cau-hoi: Ba nhóm chức năng xuyên tầng (Cross-Stack) trong kiến trúc IoT gồm những gì và Ontologies đảm nhận vai trò nào?
- A: Security, Device Registry, APIs; định danh và cấp phát cập nhật phần mềm
- B: Virtualization, Middleware, Runtime; điều phối máy ảo giữa các tầng IoT
- C: Security, Ontologies, Dev Tools/SDKs; mô tả định dạng dữ liệu và metadata
- D: Security, Ontologies, Local Persistence; lưu trữ tạm dữ liệu khi ngoại tuyến
- dap-an: C
- giai-thich: Theo mục 1.8, 3 chức năng Cross-Stack gồm: Security (xác thực, mã hóa, phân quyền xuyên suốt từ thiết bị tới Cloud), Ontologies (định nghĩa định dạng, mô tả dữ liệu thiết bị và metadata giữa các miền không đồng nhất để phân tích và tương tác dữ liệu) và Development Tools & SDKs.

### Q7
- nguon: ch06_part1.md > 1.9 IoT Stack Characteristics
- goc: false
- cau-hoi: Khả năng kết hợp Cloud hãng A, Gateway hãng B, Device Stack hãng C và khả năng chạy Device Stack trên nhiều MCU lần lượt thể hiện hai đặc trưng nào của IoT Stack?
- A: Modular và Based on open standards
- B: Based on open standards và Platform-independent
- C: Platform-independent và Loosely coupled
- D: Loosely coupled và Platform-independent
- dap-an: D
- giai-thich: Theo mục 1.9, Loosely coupled cho phép dùng độc lập 3 tầng IoT Stack từ các nhà cung cấp khác nhau (khác với Modular là lấy nhiều tính năng trong cùng một tầng từ nhiều hãng); còn Platform-independent đảm bảo mỗi tầng độc lập phần cứng chủ hay hạ tầng đám mây (nhiều MCU, nhiều Cloud PaaS).

### Q8
- nguon: ch06_part1.md > 1.10–1.11 What is IoT Platform?
- goc: false
- cau-hoi: Khái niệm cốt lõi và đặc trưng dịch vụ nào sau đây mô tả ĐÚNG về IoT Platform trong tài liệu?
- A: Mọi thứ giữa cảm biến và vi điều khiển; đòi hỏi lập trình sâu cho AI
- B: Mọi thứ giữa thiết bị và ứng dụng; pay-what-you-use, tích hợp AI/dashboard
- C: Lớp trừu tượng phần cứng MCU; thu phí cố định theo số nút kết nối
- D: Hệ điều hành nhúng trên Gateway; kết nối thiết bị bằng giao thức riêng
- dap-an: B
- giai-thich: Theo mục 1.10 và 1.11, IoT Platform là "everything in between devices and applications", cung cấp chuẩn kết nối thiết bị không đồng nhất, API chuẩn, hạ tầng mở rộng hàng tỷ thiết bị, cơ chế trả theo mức dùng (pay what you use) cùng công cụ phân tích, AI và dashboard tích hợp dễ áp dụng với vài cú nhấp chuột.

### Q9
- nguon: ch06_part1.md > 1.15–1.16 Distributed Computing: Goals & Challenges
- goc: false
- cau-hoi: Hệ thống phân tán hiển thị như một hệ thống thống nhất duy nhất; nhóm nào sau đây gồm ĐÚNG các thách thức (Challenges) của nó theo mục 1.16?
- A: Mutual exclusion, replication/migration, concurrency, heterogeneity
- B: Distribution Transparency, Openness, Scalability, Resource Availability
- C: Loosely coupled, Modular, Platform-independent, Open standards
- D: Scalability, Data Mobility, Time to Market, Cost effectiveness
- dap-an: A
- giai-thich: Theo mục 1.16, Challenges của Distributed System gồm Naming & Access control, Security, Performance, Mutual exclusion of users, replication & migration, failure modes, concurrency và heterogeneity; trong khi Distribution Transparency, Openness, Scalability, Making Resources Available thuộc nhóm Goals.

### Q10
- nguon: ch06_part1.md > 1.18–1.21 Trends in Distributed Computing
- goc: false
- cau-hoi: Khi đối chiếu 4 xu hướng điện toán phân tán (Cluster, Grid, Utility, Cloud), nhận định nào phân biệt ĐÚNG bản chất của từng mô hình?
- A: Cluster: nút không đồng nhất diện rộng; Grid: nút đồng nhất kết nối cục bộ
- B: Utility: bước phát triển từ Cloud nhằm tách rời tính toán khỏi tài nguyên lưu trữ
- C: Cloud: tập nút đồng nhất cố định, cấp phát chậm và đòi hỏi công quản trị cao
- D: Cluster: nút đồng nhất; Grid: nút không đồng nhất diện rộng cho tác vụ lớn
- dap-an: D
- giai-thich: Theo mục 1.18–1.21, Cluster dùng các nút tính toán đồng nhất (homogeneous); Grid dùng các nút không đồng nhất (heterogeneous) phân bố diện rộng cho tác vụ rất lớn; Utility đóng gói tài nguyên tính toán và lưu trữ; còn Cloud phát triển từ Utility giúp cấp phát/thu hồi nhanh tài nguyên chia sẻ với công quản trị thấp.

### Q11
- nguon: ch06_part1.md > 1.25 Definitions
- goc: false
- cau-hoi: Theo mục Definitions (1.25), việc tạo tài nguyên ảo (server, OS, storage, network) và phần mềm cầu nối giữa OS/CSDL với ứng dụng lần lượt là gì?
- A: Middleware và Runtime
- B: Runtime và Virtualization
- C: Virtualization và Middleware
- D: Virtualization và Runtime
- dap-an: C
- giai-thich: Theo mục 1.25, Virtualization là việc tạo tài nguyên ảo (server, desktop, OS, file, storage, network); Middleware là phần mềm làm cầu nối giữa hệ điều hành/cơ sở dữ liệu và ứng dụng (đặc biệt trên mạng); còn Runtime là phần mềm thiết kế để hỗ trợ thực thi các chương trình máy tính.

### Q12
- nguon: ch06_part1.md > 1.26 Virtualization
- goc: false
- cau-hoi: Trong cơ chế ảo hóa bằng máy ảo (VMs), Hypervisor thực hiện chức năng gì và hai ví dụ tiêu biểu nào được nêu trong tài liệu?
- A: Chuyển đổi giao thức biên tại Gateway; ví dụ Nimbits, Xen
- B: Chặn, mô phỏng lệnh từ các VM và quản lý VM; ví dụ VMWare, Xen
- C: Định danh và chuẩn hóa gói tin thiết bị IoT; ví dụ Xively, Thingspeak
- D: Cung cấp không gian chạy mã động tại biên; ví dụ Node.js, Cloud Foundry
- dap-an: B
- giai-thich: Theo mục 1.26, Virtual workspaces triển khai trên Virtual Machines (trừu tượng hóa máy chủ vật lý); Hypervisor chặn và mô phỏng (intercepts and emulates) các lệnh từ VM đồng thời cho phép quản lý các VM, với hai ví dụ tiêu biểu là VMWare và Xen.

### Q13
- nguon: ch06_part1.md > 1.22, 1.30 Cloud Computing: Characteristics
- goc: false
- cau-hoi: Trong các đặc trưng của Cloud Computing (1.30), hai khái niệm "Multi-tenancy" và "Ubiquitous" lần lượt thể hiện ý nghĩa nào?
- A: Chia sẻ tài nguyên–chi phí nhiều người dùng; truy cập mọi thiết bị, vị trí
- B: Truy cập độc lập thiết bị và vị trí; chia sẻ tài nguyên–chi phí nhiều người
- C: Cân bằng tải động giữa các máy chủ; cấp phát linh hoạt hạn mức CPU và RAM
- D: Cô lập hạ tầng vật lý riêng cho từng thuê bao; tăng cường kiểm soát truy cập
- dap-an: A
- giai-thich: Theo mục 1.30, Multi-tenancy là việc chia sẻ tài nguyên và chi phí giữa một nhóm lớn người dùng, còn Ubiquitous là khả năng truy cập phổ quát độc lập với thiết bị và vị trí địa lý (bên cạnh agility, dynamic load balancing, độ tin cậy/mở rộng cao, chi phí thấp và cải thiện bảo mật).

### Q14
- nguon: ch06_part1.md > 1.32–1.33 Cloud Service Models: SaaS vs PaaS
- goc: false
- cau-hoi: Trong mô hình PaaS (VD: Google App Engine, Windows Azure), quyền kiểm soát của người dùng khác với SaaS (VD: Google Apps) ở điểm nào?
- A: Quản trị trực tiếp máy chủ vật lý và lớp ảo hóa Hypervisor đám mây
- B: Kiểm soát hệ điều hành, lưu trữ và một số thành phần mạng chọn lọc
- C: Chạy ứng dụng nhà cung cấp qua trình duyệt, không kiểm soát nền tảng
- D: Triển khai và cấu hình ứng dụng của mình, không kiểm soát hạ tầng
- dap-an: D
- giai-thich: Theo mục 1.32 và 1.33, ở SaaS (Google Apps) người dùng chạy ứng dụng nhà cung cấp qua trình duyệt/app và không kiểm soát nền tảng; ở PaaS (Google App Engine, Windows Azure) người dùng triển khai ứng dụng tự tạo/mua, không kiểm soát hạ tầng đám mây nhưng kiểm soát được ứng dụng đã triển khai qua cấu hình cho sẵn (còn kiểm soát OS/Storage/Network thuộc IaaS).

### Q15
- nguon: ch06_part1.md > 1.34 Cloud Service Models: IaaS
- goc: false
- cau-hoi: Đặc trưng quyền truy cập và hai ví dụ tiêu biểu nào khớp chính xác với mô hình IaaS trong tài liệu?
- A: Truy cập OS, Storage, Network, cài mọi phần mềm; VD: App Engine, Azure
- B: Triển khai và cấu hình ứng dụng riêng; VD: Amazon EC2, GoGrid
- C: Truy cập OS, Storage, Network, cài mọi phần mềm; VD: Amazon EC2, GoGrid
- D: Chạy ứng dụng nhà cung cấp qua trình duyệt web; VD: Google Apps, EC2
- dap-an: C
- giai-thich: Theo mục 1.34, IaaS cung cấp quyền truy cập tài nguyên tính toán gồm Operating System, Storage và Network, cho phép triển khai/chạy bất kỳ phần mềm nào và đôi khi kiểm soát thành phần mạng chọn lọc; hai ví dụ nêu trong slide là Amazon EC2 và GoGrid (Google App Engine/Windows Azure là PaaS, Google Apps là SaaS).

### Q16
- nguon: ch06_part1.md > 1.36 Cloud Computing for IoT
- goc: false
- cau-hoi: Theo mục Cloud Computing for IoT (1.36), bộ 5 lợi ích chính của Cloud đối với IoT gồm những yếu tố nào?
- A: Scalability, Openness, Distribution Transparency, Security, Concurrency
- B: Scalability, Data Mobility, Time to Market, Security, Cost effectiveness
- C: Loosely coupled, Modular, Platform-independent, Open standards, Defined APIs
- D: Ubiquitous, Multi-tenancy, Dynamic load balancing, Virtualization, Agility
- dap-an: B
- giai-thich: Theo mục 1.36, Cloud là yếu tố thúc đẩy IoT (lưu trữ/truy xuất/quản lý dữ liệu IoT khổng lồ và phân tích nhanh để dự báo, ra quyết định) với 5 lợi ích: Scalability, Data Mobility, Time to Market, Security và Cost effectiveness.

### Q17
- nguon: ch06_part1.md > 1.38 Cloud Based IoT Platforms - Characteristics
- goc: false
- cau-hoi: Trong nền tảng IoT dựa trên đám mây (1.38), các đối tượng trao đổi dữ liệu, được định danh và khám phá (discovery) bằng cơ chế nào?
- A: HTTP (POST/GET) qua máy chủ trung gian; định danh API key, tìm theo tag
- B: HTTP (POST/GET) giao tiếp ngang hàng trực tiếp; định danh MAC, tìm theo IP
- C: MQTT qua máy chủ trung gian; định danh bằng URI và tìm qua Device Registry
- D: HTTP qua máy chủ trung gian; định danh bằng tag và khám phá qua API key
- dap-an: A
- giai-thich: Theo mục 1.38, các đối tượng dùng giao thức HTTP (POST/GET) thông qua máy chủ trung gian (không giao tiếp trực tiếp với nhau); mỗi đối tượng có data point trên máy chủ gắn tag để khám phá qua công cụ tìm kiếm nội bộ (internal search engine) và được hệ thống định danh bằng API key.

### Q18
- nguon: ch06_part1.md > 1.39 Cloud Based IoT Platforms - RESTful Architecture
- goc: false
- cau-hoi: Trong kiến trúc RESTful của nền tảng IoT đám mây, tài nguyên đối tượng được định danh, thao tác qua HTTP và đóng gói payload bằng gì?
- A: Định danh bằng API key; thao tác GET, HEAD, OPTIONS; payload XML hoặc CSV
- B: Định danh bằng URI; thao tác qua CoAP/MQTT; payload dạng văn bản thuần
- C: Định danh bằng URI; thao tác GET, DELETE, POST, PUT; payload XML hoặc JSON
- D: Định danh bằng Tag nội bộ; thao tác GET, PUT, PATCH; payload JSON/HTML
- dap-an: C
- giai-thich: Theo mục 1.39, kiến trúc RESTful nhẹ, dễ mở rộng và tương thích với giao thức Internet hiện tại: tài nguyên đại diện đối tượng được định danh duy nhất bằng URI, thao tác qua HTTP (GET, DELETE, POST, PUT) với payload đóng gói theo định dạng thỏa thuận như XML hoặc JSON.

### Q19
- nguon: ch06_part1.md > 1.40 IoT Platform Implementation
- goc: false
- cau-hoi: Về các nền tảng triển khai ở mục IoT Platform Implementation (Cosm, Xively, Nimbits, Thingspeak), nhận định nào ĐÚNG?
- A: Cosm là tên mới của Xively từ năm 2011, chạy mã nguồn mở trên Google App Engine
- B: Nimbits là ứng dụng mã nguồn mở chạy trên Windows Azure, tích hợp với LinkedIn
- C: Thingspeak là tiền thân của Pachube năm 2011, chuyên ảo hóa hạ tầng đám mây
- D: Xively đổi tên từ Cosm (trước là Pachube – 2011), khai thác một phần PaaS
- dap-an: D
- giai-thich: Theo mục 1.40, Cosm (trước đây là Pachube – 2011) sau đổi tên thành Xively (khai thác một phần mô hình PaaS); Nimbits là ứng dụng web mã nguồn mở xây dựng trên Google App Engine tích hợp Twitter và Facebook; cùng với nền tảng Thingspeak.

### Q20
- nguon: ch06_part1.md > 1.41 Specialization of IoT Platform
- goc: false
- cau-hoi: Ghép cặp nền tảng IoT thương mại với thế mạnh chuyên biệt nào sau đây KHỚP ĐÚNG với tài liệu (1.41)?
- A: ThingWorx: CRM trên đám mây; AWS IoT Core: tổ chức, quản lý, chia sẻ tài liệu
- B: ThingWorx: Industrial IoT ít viết mã; SalesForce IoT Cloud: CRM trên đám mây
- C: SalesForce IoT Cloud: Industrial IoT ít viết mã; IBM Watson IoT: có free guide
- D: Microsoft Azure IoT Suite: giá phải chăng; Google Cloud: tích hợp tốt dịch vụ khác
- dap-an: B
- giai-thich: Theo mục 1.41, ThingWorx nổi tiếng cho Industrial IoT và ít phải viết mã; SalesForce IoT Cloud mạnh về giao diện và CRM trên đám mây; trong khi Google Cloud mạnh về quản lý/chia sẻ tài liệu trên mọi OS, AWS IoT Core tích hợp tốt dịch vụ khác, Microsoft Azure IoT Suite có hướng dẫn miễn phí (free guide) và IBM Watson IoT có giá phải chăng.
