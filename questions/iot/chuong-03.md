# Chương 03: Cơ sở về Mạng IoT

> Tổng số câu: **24** (Đề cương gốc: 0 · Vận dụng slide: 24)

### Q1
- nguon: ch03.md > 1.5 IoT Networking
- goc: false
- cau-hoi: Trong mô hình IoT Networking 5 tầng, thứ tự từ thiết bị đến máy chủ và vai trò của tầng `Gateway` là gì?
- A: `Things → Gateway → Network → Internet → Servers` (phối hợp thiết bị mạng)
- B: `Things → Network → Internet → Gateway → Servers` (lưu trữ, phân tích dữ liệu)
- C: `Things → Network → Gateway → Internet → Servers` (nối mạng nội bộ, Internet)
- D: `Things → Network → Gateway → Servers → Internet` (hạ tầng truyền tải TCP/IP)
- dap-an: C
- giai-thich: Slide 1.5 nêu 5 tầng tuần tự: Things (thiết bị/cảm biến) → Network (hệ thống phân tán phối hợp) → Gateway (kết nối mạng nội bộ với Internet) → Internet (hạ tầng TCP/IP sẵn có) → Servers (lưu trữ, xử lý & phân tích dữ liệu).

### Q2
- nguon: ch03.md > 1.7 Ex 1
- goc: false
- cau-hoi: Trong ví dụ theo dõi nhiệt độ kho lạnh (logistics thực phẩm), tầng `Network` và tầng `Internet` dùng những công nghệ nào trước khi `Servers` cảnh báo qua app?
- A: Network: ZigBee (tới Gateway tại kho); Internet: TCP/IP, 4G hoặc Ethernet
- B: Network: Bluetooth (tới Gateway kho); Internet: TCP/IP, 5G hoặc Wi-Fi
- C: Network: Wi-Fi (tới Gateway tại kho); Internet: NB-IoT hoặc Ethernet
- D: Network: LoRaWAN (tới Gateway kho); Internet: TCP/IP, 3G hoặc Ethernet
- dap-an: A
- giai-thich: Theo slide 1.7, cảm biến nhiệt độ trong kho gửi dữ liệu qua ZigBee đến Gateway đặt tại kho để tổng hợp, đẩy qua hạ tầng Internet (TCP/IP, 4G hoặc Ethernet) lên Servers lưu trữ, phân tích và tự động cảnh báo qua ứng dụng di động.

### Q3
- nguon: ch03.md > 1.8 & 1.18 Long Range technologies
- goc: false
- cau-hoi: Trong nhóm công nghệ tầm xa (Long Range Technologies), danh sách nào gồm toàn bộ các chuẩn **Non-3GPP (LPWAN)**?
- A: LTE-M (LTE Cat-M1), NB-IoT, EC-GSM-IoT và 5G
- B: LoRaWAN, NB-IoT, Weightless và EC-GSM-IoT
- C: Sigfox, LTE-M (LTE Cat-M1), RPMA và 5G
- D: LoRaWAN, Sigfox, Weightless và RPMA
- dap-an: D
- giai-thich: Theo slide 1.8 và 1.18, nhóm Non-3GPP Standards (LPWAN) gồm LoRaWAN, Sigfox, Weightless, RPMA; còn LTE-M (LTE Cat-M1), NB-IoT, EC-GSM-IoT và 5G thuộc nhóm chuẩn 3GPP.

### Q4
- nguon: ch03.md > 1.12 IOT Fixed & Short Range Systems (NFC)
- goc: false
- cau-hoi: Tần số, tầm hoạt động và ứng dụng tiêu biểu của **NFC (Near-Field Communication)** theo bài giảng là bộ thông số nào?
- A: `2.4 GHz`, tầm `1–100 m`; headsets, key dongles, fitness trackers
- B: `13.56 MHz`, tầm `< 0.2 m`; Smart Wallets/Cards, Action Tags, Access Control
- C: `865–868 MHz`, tầm `10 cm – 200 m`; road tolls, inventory, building access
- D: `13.56 MHz`, tầm `10 cm – 200 m`; road tolls, building access, hệ thống ETC
- dap-an: B
- giai-thich: Theo slide 1.12, NFC hoạt động ở tần số 13.56 MHz với tầm rất ngắn (< 0.2 m), ứng dụng cho Smart Wallets/Cards, Action Tags và Access Control (còn 2.4 GHz / 1–100 m là Bluetooth; 10 cm – 200 m là RFID).

### Q5
- nguon: ch03.md > 1.14 IOT Fixed & Short Range Systems (Zigbee)
- goc: false
- cau-hoi: Bộ thông số kỹ thuật đúng của **ZigBee 3.0** về chuẩn nền tảng, băng tần, tầm phủ và tốc độ dữ liệu là gì?
- A: `IEEE 802.15.4`, `2.4 GHz`, tầm `10–100 m`, tốc độ `250 kbps`
- B: `IEEE 802.15.4`, `13.56 MHz`, tầm `1–100 m`, tốc độ `250 kbps`
- C: `IEEE 802.11`, `2.4/5.0 GHz`, tầm tới `100 m`, tốc độ `250 kbps`
- D: `IEEE 802.15.4`, `2.4 GHz`, tầm `10 cm – 200 m`, tốc độ `1 Mbps`
- dap-an: A
- giai-thich: Theo slide 1.14, ZigBee 3.0 dựa trên chuẩn IEEE 802.15.4, hoạt động ở băng tần 2.4 GHz, phạm vi 10–100 m và tốc độ dữ liệu 250 kbps.

### Q6
- nguon: ch03.md > 1.11, 1.13 & 1.15 Short Range Systems
- goc: false
- cau-hoi: Khi đối chiếu **RFID**, **Bluetooth** và **Wi-Fi** theo bài giảng, nhận định nào mô tả đúng băng tần và tầm phủ?
- A: Bluetooth 2.4/3.6 GHz (10–100 m); Wi-Fi 4.9/5.0 GHz (10 cm – 200 m)
- B: RFID 865–928 MHz (1–100 m); Bluetooth 2.4 GHz (10–100 m, 250 kbps)
- C: Wi-Fi 2.4/3.6 GHz (cố định 100 m); RFID 13.56 MHz và 2.4 GHz (tầm 1–100 m)
- D: RFID 10 cm–200 m; Bluetooth 2.4 GHz (1–100 m); Wi-Fi 2.4/3.6/4.9–5.0 GHz
- dap-an: D
- giai-thich: Theo slide 1.11, 1.13 và 1.15: RFID trải nhiều dải tần (LF, HF, UHF, microwave) với tầm 10 cm – 200 m; Bluetooth ở 2.4 GHz tầm 1–100 m; Wi-Fi dùng băng 2.4 GHz, 3.6 GHz và 4.9/5.0 GHz, tầm phổ biến tới 100 m và có thể mở rộng.

### Q7
- nguon: ch03.md > 1.20 & 1.21 IoT Protocol Stack
- goc: false
- cau-hoi: Trong chồng giao thức IoT (điều chỉnh từ OSI/TCP-IP cho thiết bị bộ nhớ nhỏ, pin giới hạn, băng thông thấp), các giao thức không dây khác nhau chủ yếu ở 5 tiêu chí nào?
- A: Tầm phủ, năng lượng, dung lượng RAM, mức mã hóa và kích thước gói
- B: Khoảng cách, công suất pin, băng thông, độ trễ định tuyến, ăng-ten
- C: Tầm phủ, tiêu thụ năng lượng, băng thông, bảo mật và chi phí
- D: Tần số sóng mang, băng thông, bảo mật, hệ điều hành nhúng, chi phí
- dap-an: C
- giai-thich: Theo slide 1.20–1.21, các giao thức truyền thông không dây IoT khác nhau chủ yếu ở 5 tiêu chí: coverage range (vài cm–vài km), power consumption (vài mW–vài W), bandwidth (vài byte/ngày–hàng trăm MB/s), security và cost (thiết bị & truyền tin).

### Q8
- nguon: ch03.md > 1.22 Connectivity Terminologies
- goc: false
- cau-hoi: Theo thuật ngữ kết nối IoT, điểm khác biệt cốt lõi về tầng hoạt động giữa **IoT Gateway** và **IoT Proxy** là gì?
- A: Gateway xử lý ở tầng ứng dụng; Proxy chuyển tiếp gói LAN–WAN ở tầng IP
- B: Gateway chuyển tiếp gói ở tầng IP; Proxy xử lý chủ động ở tầng ứng dụng
- C: Gateway định tuyến ở tầng liên kết; Proxy chuyển tiếp gói ở tầng giao vận
- D: Gateway nối mạng ở tầng vật lý; Proxy chuyển tiếp gói LAN–WAN ở tầng mạng
- dap-an: B
- giai-thich: Slide 1.22 phân biệt rõ: IoT Gateway là router nối IoT LAN tới WAN/Internet (có thể triển khai nhiều LAN/WAN) và chuyển tiếp gói tin ở tầng IP; còn IoT Proxy thực hiện các chức năng chủ động ở tầng ứng dụng giữa các IoT node và thực thể khác.

### Q9
- nguon: ch03.md > 1.22 Connectivity Terminologies
- goc: false
- cau-hoi: Theo định nghĩa các thuật ngữ kết nối IoT (**IoT Node**, **IoT LAN**, **IoT WAN**), phát biểu nào sau đây đúng?
- A: IoT LAN tầm ngắn (có thể không nối Internet); Node đôi khi nối thẳng qua WAN
- B: IoT LAN luôn nối trực tiếp Internet; Node phải đi qua Proxy mới kết nối WAN
- C: IoT WAN phạm vi một tòa nhà; IoT LAN nối nhiều phân đoạn mạng địa lý rộng
- D: IoT WAN tách khỏi Internet; IoT LAN định tuyến gói tin giữa các vùng địa lý xa
- dap-an: A
- giai-thich: Theo slide 1.22, IoT LAN mang tính cục bộ, tầm ngắn quy mô tòa nhà/tổ chức và có thể kết nối Internet hoặc không; IoT WAN liên kết nhiều phân đoạn mạng diện rộng và kết nối Internet; IoT Node kết nối trong LAN nhưng đôi khi nối trực tiếp Internet qua WAN.

### Q10
- nguon: ch03.md > 1.23 & 1.24 Gateway Prefix Allotment & Mobility
- goc: false
- cau-hoi: Trong chiến lược bảo tồn địa chỉ (**Gateway Prefix Allotment**) khi Gateway di chuyển làm đổi network prefix, vai trò của **ULA** là gì?
- A: Cấp lại toàn bộ địa chỉ cục bộ cho từng IoT node theo prefix mới
- B: Giữ nguyên địa chỉ WAN của Gateway trong khi đổi địa chỉ IoT LAN
- C: Giúp địa chỉ WAN của Gateway thay đổi mà không làm đổi địa chỉ IoT LAN
- D: Cho phép Gateway gán ngược prefix lên router để tránh trùng IP
- dap-an: C
- giai-thich: Theo slide 1.23–1.24, router gán prefix cho các Gateway và mỗi node giữ địa chỉ cục bộ duy nhất trong miền Gateway. Khi di chuyển làm đổi network prefix, nhờ ULA mà địa chỉ WAN của IoT Gateway thay đổi nhưng địa chỉ IoT LAN vẫn giữ nguyên.

### Q11
- nguon: ch03.md > 1.24 Impact of Mobility on Addressing
- goc: false
- cau-hoi: Trong xử lý di động IoT, cặp giao thức nào lần lượt gắn Gateway với điểm neo từ xa (miễn nhiễm đổi prefix) và tạo đường hầm (`tunnelling`) cho node nối thẳng Internet?
- A: `IKEv2` cho điểm neo Gateway; `Mobile IPv6` cho tunnelling trực tiếp
- B: `BGP` cho điểm neo Gateway; `Mobile IPv6` cho tunnelling trực tiếp
- C: `Mobile IPv6` cho điểm neo Gateway; `TCP/IP` cho tunnelling trực tiếp
- D: `Mobile IPv6` cho điểm neo Gateway; `IKEv2` cho tunnelling trực tiếp
- dap-an: D
- giai-thich: Theo slide 1.24, Gateway có prefix gắn với remote anchor point bằng các giao thức như Mobile IPv6 sẽ miễn nhiễm với thay đổi prefix; khi node cần giao tiếp trực tiếp Internet, hệ thống dùng tunnelling tới điểm neo từ xa bằng các giao thức như IKEv2.

### Q12
- nguon: ch03.md > 1.25 & 1.26 Multihoming
- goc: false
- cau-hoi: Trong 3 cách tiếp cận **Multihoming**, đặc trưng nào mô tả đúng **Classical multihoming**?
- A: Một host đơn lẻ nối đồng thời nhiều mạng mà không cần giao thức BGP
- B: Dùng dải PI riêng và BGP trên edge router, chuyển tuyến trong suốt
- C: Nhận nhiều dải địa chỉ theo nhà cung cấp và gán nhiều địa chỉ cho mỗi host
- D: Dùng một dải địa chỉ của nhà cung cấp và để từng host tự đổi tuyến khi lỗi
- dap-an: B
- giai-thich: Slide 1.25–1.26 phân biệt: Classical multihoming dùng dải địa chỉ riêng (Provider Independent – PI) và định tuyến động BGP trên edge router quảng bá tới các nhà cung cấp, tự cấu hình lại tuyến trong vài giây–vài phút một cách trong suốt với host khi lỗi link (A là Host multihoming; C là Multihoming with multiple addresses).

### Q13
- nguon: ch03.md > 1.27 & 1.29 Data Exchange & Request/Response
- goc: false
- cau-hoi: Trong mô hình **Request/Response** cho IoT, phát biểu nào đúng về quyền khởi tạo giao tiếp và hai chiều **push / pull**?
- A: Client khởi tạo; push là cảm biến gửi dữ liệu, pull là actuator hỏi cấu hình
- B: Server chủ động gọi; push là server đẩy lệnh, pull là cảm biến đọc dữ liệu
- C: Client khởi tạo; push là actuator hỏi cấu hình, pull là cảm biến gửi dữ liệu
- D: Giao tiếp qua broker; push là cảm biến gửi dữ liệu, pull là actuator hỏi cấu hình
- dap-an: A
- giai-thich: Theo slide 1.27 và 1.29, Request/Response là giao tiếp trực tiếp client–server và trao đổi chỉ xảy ra khi client khởi tạo (server không tự liên hệ client); trong IoT, push là cảm biến gửi dữ liệu lên server còn pull là actuator yêu cầu cấu hình mới từ server.

### Q14
- nguon: ch03.md > 1.27 & 1.28 Data Exchange Protocols
- goc: false
- cau-hoi: Cặp phân loại nào ghép đúng chiều tương tác và nhóm giao thức cho **Request/Response** và **Publish/Subscribe**?
- A: Req/Res: pull (REST/HTTP, CoAP) · Pub/Sub: push hoặc pull (MQTT, AMQP, XMPP)
- B: Req/Res: push hoặc pull (AMQP, DDS) · Pub/Sub: push (REST/HTTP, MQTT, Modbus)
- C: Req/Res: push/pull (REST, CoAP) · Pub/Sub: thường push (MQTT, AMQP, DDS)
- D: Req/Res: push (REST/HTTP, MQTT) · Pub/Sub: push/pull (AMQP, DDS, LonWorks)
- dap-an: C
- giai-thich: Theo slide 1.27–1.28, mô hình Request/Response có thể là push hoặc pull (tiêu biểu REST/HTTP, CoAP — trong đó CoAP cũng hỗ trợ pub/sub); còn Publish/Subscribe thường chỉ là push (tiêu biểu MQTT, AMQP, DDS).

### Q15
- nguon: ch03.md > 1.30 & 1.31 REST
- goc: false
- cau-hoi: Theo bài giảng, nhận định nào mô tả đúng bản chất và cách tương tác tài nguyên của **REST**?
- A: Giao thức tầng ứng dụng trên UDP, lưu trạng thái phiên qua URI
- B: Phong cách kiến trúc stateful, dùng broker đẩy thẳng tài nguyên
- C: Giao thức thay HTTP, định danh bằng topic và không dùng caching
- D: Phong cách kiến trúc stateless dùng URI, truyền bản biểu diễn qua HTTP
- dap-an: D
- giai-thich: Slide 1.30–1.31 nêu REST không phải giao thức thực sự mà là phong cách kiến trúc thúc đẩy tương tác client/server stateless, tận dụng caching và code-on-demand, dùng URI định danh bền vững và truyền bản biểu diễn (representations) của tài nguyên qua HTTP.

### Q16
- nguon: ch03.md > 1.33 & 1.34 CoAP
- goc: false
- cau-hoi: Giao thức **CoAP (Constrained Application Protocol)** được thiết kế cho nhóm nút/mạng nào và chạy trên giao thức giao vận nào?
- A: MCU 8-bit, 16 KB RAM, mạng WSN; chạy trên TCP giống chuẩn HTTP
- B: MCU 8-bit, 16 KB RAM, mạng WSN; chạy trên UDP có multicast và tin cậy nhẹ
- C: Thiết bị biên dùng TCP/IP; chạy qua broker trên UDP để phân phối theo topic
- D: Nút cảm biến phi-TCP/IP như ZigBee; chạy trên XML để khám phá dịch vụ cloud
- dap-an: B
- giai-thich: Theo slide 1.33–1.34, CoAP thiết kế cho nút hạn chế (MCU 8-bit, 16 KB RAM, chạy pin) và mạng WSN, hoạt động trên UDP (hỗ trợ multicast) với cơ chế tin cậy nhẹ thay vì TCP, hỗ trợ khám phá tài nguyên và tương thích dịch vụ RESTful.

### Q17
- nguon: ch03.md > 1.34 & 1.35 CoAP Architecture
- goc: false
- cau-hoi: Kiến trúc của giao thức **CoAP** được chia thành hai lớp con (`sub-layers`) chính nào?
- A: `Transport` và `Service Discovery`
- B: `Publish/Subscribe` và `Topic Routing`
- C: `Messaging` và `Request/response`
- D: `Confirmable` và `Non-confirmable`
- dap-an: C
- giai-thich: Theo slide 1.34–1.35, kiến trúc CoAP chia thành hai lớp con chính là Messaging (phát hiện trùng lặp và độ tin cậy tùy chọn) và Request/response; còn Confirmable và Non-confirmable là hai trong 4 chế độ bản tin.

### Q18
- nguon: ch03.md > 1.35 & 1.37 CoAP Messaging Modes
- goc: false
- cau-hoi: Trong 4 chế độ bản tin của **CoAP**, điểm phân biệt giữa chế độ **Piggyback** và **Separate** là gì?
- A: Piggyback truyền tin cậy (reliable); Separate truyền không tin cậy (unreliable)
- B: Piggyback tách phản hồi riêng; Separate gộp phản hồi trong ACK
- C: Piggyback dùng cho mô hình pub/sub; Separate dùng giao tiếp trực tiếp trên TCP
- D: Piggyback gộp phản hồi trong gói ACK; Separate gửi phản hồi ở bản tin riêng
- dap-an: D
- giai-thich: Theo slide 1.37, Confirmable/Non-confirmable tương ứng truyền tin cậy/không tin cậy; còn ở Request/Response, Piggyback gửi phản hồi ngay trong bản tin ACK, trong khi Separate gửi phản hồi ở bản tin tách biệt khỏi ACK khi server cần thời gian xử lý.

### Q19
- nguon: ch03.md > 1.38 & 1.39 MQTT & MQTT-SN
- goc: false
- cau-hoi: Phát biểu nào đúng về nguồn gốc phát triển của **MQTT** và mục đích của biến thể **MQTT-SN**?
- A: MQTT tiến hóa từ IBM WebSphere MQ (TCP/IP); MQTT-SN cho mạng phi-TCP/IP như ZigBee
- B: MQTT chạy trên mạng phi-TCP/IP như ZigBee; MQTT-SN bổ sung TCP/IP từ WebSphere
- C: MQTT tiến hóa từ REST/HTTP trên UDP; MQTT-SN tối ưu cho mạng di động 4G/5G
- D: MQTT phát triển từ XMPP dùng XML; MQTT-SN bổ sung broker trung tâm cho WSN
- dap-an: A
- giai-thich: Slide 1.38–1.39 nêu MQTT tiến hóa từ IBM WebSphere MQ (chuẩn mở được IBM hỗ trợ mạnh), chạy trên TCP/IP cho thiết bị hạn chế ở biên mạng; còn MQTT-SN dành cho mạng cảm biến không dây phi-TCP/IP như ZigBee.

### Q20
- nguon: ch03.md > 1.39 MQTT Features (1)
- goc: false
- cau-hoi: Về tối ưu lưu lượng và tính năng **Retained messages** của giao thức **MQTT**, mô tả nào sau đây chính xác?
- A: Header 4 bytes, 4 lệnh; broker phát tin cài sẵn khi rớt mạng
- B: Header 2 bytes, 4 lệnh cơ bản; broker giữ bản tin gửi client mới subscribe
- C: Header 2 bytes, 4 lệnh cơ bản; broker giữ tin QoS cao gửi sau khi tái kết nối
- D: Header 20 bytes, 4 lệnh cơ bản; broker gửi tin lưu giữ cho mọi publisher mới
- dap-an: B
- giai-thich: Theo slide 1.39, MQTT có minimal header chỉ 2 bytes, bộ 4 lệnh gọn nhẹ (connect, subscribe, publish, disconnect) và Retained messages cho phép broker giữ lại một bản tin để gửi cho client mới subscribe (A mô tả Wills; C mô tả Durable connection).

### Q21
- nguon: ch03.md > 1.40 MQTT Features (2)
- goc: false
- cau-hoi: Bên cạnh 3 mức **QoS** (`at most once`, `at least once`, `exactly once`), cặp tính năng **Durable connection** và **Wills** trong MQTT có tác dụng gì?
- A: Durable lưu tin cho client mới subscribe; Wills chọn mức QoS truyền tin
- B: Durable phát cảnh báo khi rớt mạng đột ngột; Wills giữ subscription cũ
- C: Durable giữ phiên stateless qua URI; Wills gửi xác nhận khi gọi disconnect
- D: Durable giữ subscription và tin QoS cao; Wills phát tin khi rớt đột ngột
- dap-an: D
- giai-thich: Theo slide 1.40, Durable connection duy trì subscription khi mất kết nối và lưu các bản tin QoS cao để gửi sau khi nối lại; còn Wills cho phép client cài sẵn bản tin (như cảnh báo) sẽ được publish nếu ngắt kết nối bất ngờ.

### Q22
- nguon: ch03.md > 1.41, 1.42 & 1.43 MQTT Components
- goc: false
- cau-hoi: Trong kiến trúc **MQTT**, vai trò của **Broker** và cơ chế giúp **Publishers** tách rời (`decoupling`) khỏi **Subscribers** là gì?
- A: Broker cấp URI tài nguyên; Publishers gửi dữ liệu thẳng tới Subscriber
- B: Broker đồng bộ hiện diện XML; Subscribers chủ động pull từ từng cảm biến
- C: Broker phân loại và điều phối theo topic; các client giao tiếp thông qua topic
- D: Broker chuyển tiếp gói tầng IP LAN–WAN; các client tự định tuyến ngang hàng
- dap-an: C
- giai-thich: Theo slide 1.42–1.43, MQTT Broker là điểm trung tâm phân loại và điều phối bản tin theo topic (thông tin định tuyến); Publishers (cảm biến) và Subscribers (ứng dụng) không cần biết nhau mà chỉ giao tiếp qua topic nên đạt decoupling và mở rộng cao.

### Q23
- nguon: ch03.md > 1.44 MQTT Applications
- goc: false
- cau-hoi: Nhóm ứng dụng và nền tảng thực tế nào đều được bài giảng liệt kê là sử dụng giao thức **MQTT**?
- A: Facebook Messenger, AWS IoT, Azure IoT Hub, EVRYTHNG và Adafruit IO
- B: Facebook Messenger, Smart Grid, báo hiệu VoIP, chuyển tệp và gaming
- C: AWS IoT, Azure IoT Hub, thu phí đường bộ ETC và kiểm soát truy cập NFC
- D: EVRYTHNG, Adafruit IO, báo hiệu VoIP, truyền video và mạng xã hội
- dap-an: A
- giai-thich: Slide 1.44 liệt kê 5 ứng dụng tiêu biểu của MQTT: Facebook Messenger (chat), AWS (Amazon IoT), Microsoft Azure IoT Hub (giao thức telemetry chính), nền tảng EVRYTHNG (M2M) và dịch vụ đám mây Adafruit IO; còn VoIP, video, file transfer, gaming, Smart grid, social networking là ứng dụng của XMPP.

### Q24
- nguon: ch03.md > 1.45 & 1.46 XMPP
- goc: false
- cau-hoi: Đặc trưng kiến trúc nổi bật của **XMPP** khiến nó phù hợp môi trường đám mây và tường lửa là gì?
- A: Chuẩn nhị phân header 2 bytes qua broker trung tâm, phân phối tin theo topic
- B: Chuẩn mở XML, client-server phi tập trung, có service discovery và presence
- C: Phong cách kiến trúc stateless dùng URI trên HTTP, tối ưu caching, code-on-demand
- D: Giao thức UDP có multicast, gồm 2 lớp Messaging, Request/response
- dap-an: B
- giai-thich: Slide 1.45–1.46 nêu XMPP là chuẩn mở dựa trên XML cho trao đổi dữ liệu có cấu trúc thời gian thực, mô hình client-server phi tập trung (không cần central server), mạnh về service discovery và presence nên phù hợp cloud/firewall, ứng dụng trong pub/sub, VoIP, video, file transfer, gaming, Smart grid và mạng xã hội.
