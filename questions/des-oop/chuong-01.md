# Chương 01: Tổng quan & Nguyên tắc Thiết kế Hướng đối tượng

> Tổng số câu: **33** (Đề cương gốc: 25 · Vận dụng slide: 8)

### Q1
- nguon: OOSD330879_Review.pdf (Câu 1)
- goc: true
- cau-hoi: Trong mô hình 4+1 View, Use Case Diagram thuộc góc nhìn nào và có vai trò gì?
- A: Logical: mô tả cấu trúc các lớp và mối quan hệ giữa các lớp trong hệ thống
- B: Physical: mô tả việc triển khai phần mềm lên phần cứng và mạng
- C: Scenarios (+1): kết nối và kiểm chứng sự nhất quán giữa 4 góc nhìn còn lại
- D: Process: mô tả các luồng chạy song song, đồng bộ của hệ thống
- dap-an: C
- giai-thich: Trong mô hình 4+1 View của Kruchten, Use Case Diagram thuộc góc nhìn Scenarios (+1) để kết nối và kiểm chứng sự nhất quán giữa 4 góc nhìn còn lại.

### Q2
- nguon: OOSD330879_Review.pdf (Câu 2)
- goc: true
- cau-hoi: Khi yêu cầu của khách hàng thay đổi giữa chừng, cách xử lý nào phản ánh đúng mô hình Agile?
- A: Quay lại giai đoạn xác định yêu cầu rồi làm lại toàn bộ các giai đoạn phía sau
- B: Từ chối thay đổi vì tài liệu thiết kế đầy đủ đã được duyệt từ đầu dự án
- C: Đưa thay đổi vào sprint kế tiếp và chỉ điều chỉnh phần thiết kế có liên quan
- D: Dừng dự án cho đến khi khách hàng chốt xong toàn bộ yêu cầu mới tiếp tục
- dap-an: C
- giai-thich: Agile đón nhận thay đổi yêu cầu bằng cách đưa vào sprint kế tiếp và chỉ điều chỉnh phần thiết kế liên quan thay vì làm lại toàn bộ từ đầu.

### Q3
- nguon: OOSD330879_Review.pdf (Câu 3)
- goc: true
- cau-hoi: Sản phẩm đầu ra nào sau đây thuộc giai đoạn Phân tích?
- A: Danh sách yêu cầu và Use Case Diagram của hệ thống
- B: Class Diagram chi tiết có đầy đủ kiểu dữ liệu và visibility
- C: Quyết định dùng mẫu Adapter để gọi API bên ngoài
- D: Sơ đồ triển khai phần mềm lên các máy chủ
- dap-an: A
- giai-thich: Giai đoạn Phân tích tập trung trả lời hệ thống làm gì (What), cho ra sản phẩm là danh sách yêu cầu và Use Case Diagram.

### Q4
- nguon: OOSD330879_Review.pdf (Câu 4)
- goc: true
- cau-hoi: Một đội muốn kiểm tra xem cách tổ chức mã nguồn thành các module và package có hợp lý không. Họ nên xem góc nhìn nào của mô hình 4+1?
- A: Development View, qua Component Diagram và Package Diagram
- B: Logical View, qua Class Diagram và Object Diagram
- C: Process View, qua Sequence Diagram và Activity Diagram
- D: Physical View, qua Deployment Diagram
- dap-an: A
- giai-thich: Development View (góc nhìn Phát triển) biểu diễn cách tổ chức mã nguồn thành module, package thông qua Component Diagram và Package Diagram.

### Q5
- nguon: OOSD330879_Review.pdf (Câu 5)
- goc: true
- cau-hoi: Mô hình Waterfall chia dự án thành các giai đoạn theo cách nào?
- A: Lặp ngắn: mỗi chu kỳ làm lại toàn bộ các giai đoạn từ đầu
- B: Song song: mọi giai đoạn chạy cùng lúc ngay từ ngày đầu
- C: Tự do: thứ tự các giai đoạn do từng lập trình viên tự chọn
- D: Tuần tự: giai đoạn sau chỉ bắt đầu khi giai đoạn trước đã hoàn tất
- dap-an: D
- giai-thich: Mô hình Waterfall thực hiện các giai đoạn theo trình tự tuần tự, giai đoạn sau chỉ bắt đầu khi giai đoạn trước đã hoàn tất.

### Q6
- nguon: OOSD330879_Review.pdf (Câu 6)
- goc: true
- cau-hoi: Trong Agile, một sprint thường kéo dài bao lâu và tạo ra gì?
- A: Khoảng 1 đến 2 năm, tạo ra toàn bộ tài liệu thiết kế của dự án
- B: Khoảng 1 đến 2 ngày, chỉ tạo ra bản kế hoạch cho cả dự án
- C: Khoảng 6 tháng, tạo ra sản phẩm hoàn chỉnh để bàn giao cho khách
- D: Khoảng 1 đến 4 tuần, tạo ra một phần sản phẩm chạy được
- dap-an: D
- giai-thich: Một sprint trong Agile thường kéo dài 1 đến 4 tuần và kết thúc bằng một phần sản phẩm chạy được để khách hàng phản hồi.

### Q7
- nguon: OOSD330879_Review.pdf (Câu 7)
- goc: true
- cau-hoi: Bốn loại biểu đồ UML nào được dùng nhiều nhất trong thực tế theo môn học?
- A: Class, Object, Deployment, Activity
- B: Use Case, Component, Communication, Deployment
- C: Sequence, Activity, Object, Component
- D: Use Case, Class, Sequence, Statechart
- dap-an: D
- giai-thich: Bốn loại biểu đồ UML phổ biến nhất trong thực tế gồm Use Case, Class, Sequence và Statechart vì bao phủ đủ chức năng, cấu trúc, tương tác và trạng thái.

### Q8
- nguon: OOSD330879_Review.pdf (Câu 8)
- goc: true
- cau-hoi: Tình huống nào phù hợp nhất với UML ở chế độ Blueprint?
- A: Vẽ nhanh vài lớp lên bảng trắng trong buổi họp thiết kế kéo dài 15 phút
- B: Bàn giao đặc tả chi tiết cho một đội khác cài đặt, trong dự án hệ thống hàng không
- C: Dùng công cụ sinh trực tiếp mã chạy được từ mô hình đã đặc tả đầy đủ
- D: Ghi chú tạm trên giấy note rồi bỏ đi sau khi buổi họp kết thúc
- dap-an: B
- giai-thich: Chế độ UML as Blueprint dùng để đặc tả chi tiết, đầy đủ nhằm bàn giao cho đội khác cài đặt trong các dự án lớn hoặc yêu cầu an toàn cao như hàng không.

### Q9
- nguon: OOSD330879_Review.pdf (Câu 9)
- goc: true
- cau-hoi: Giai đoạn Phân tích (Analysis) trong phát triển phần mềm hướng đối tượng chủ yếu trả lời câu hỏi nào?
- A: Hệ thống làm điều đó như thế nào? (How)
- B: Hệ thống cần làm gì? (What)
- C: Hệ thống chạy trên phần cứng nào?
- D: Hệ thống được kiểm thử bằng công cụ nào?
- dap-an: B
- giai-thich: Phân tích (Analysis) trả lời câu hỏi “Hệ thống cần làm gì?” (What), tập trung vào miền nghiệp vụ thay vì cách cài đặt kỹ thuật.

### Q10
- nguon: OOSD330879_Review.pdf (Câu 10)
- goc: true
- cau-hoi: Chế độ sử dụng UML nào phổ biến nhất trong thực tế và cũng là chế độ môn học này dùng xuyên suốt?
- A: Blueprint (bản thiết kế chi tiết)
- B: Programming Language (ngôn ngữ lập trình)
- C: Sketch (phác thảo)
- D: Documentation (tài liệu hóa)
- dap-an: C
- giai-thich: UML as Sketch (phác thảo nhanh để trao đổi ý tưởng) là chế độ dùng UML phổ biến nhất trong thực tế và được sử dụng xuyên suốt môn học.

### Q11
- nguon: OOSD330879_Review.pdf (Câu 11)
- goc: true
- cau-hoi: Communication Diagram khác Sequence Diagram chủ yếu ở điểm nào?
- A: Nhấn mạnh cấu trúc liên kết giữa các đối tượng hơn là thứ tự thời gian
- B: Chỉ dùng được cho lớp, không dùng được cho đối tượng cụ thể trong hệ thống
- C: Không thể hiện được thông điệp mà các đối tượng trao đổi với nhau khi cộng tác
- D: Chỉ thể hiện các trạng thái khác nhau của một đối tượng duy nhất theo thời gian
- dap-an: A
- giai-thich: Communication Diagram cũng mô tả trao đổi thông điệp như Sequence Diagram nhưng nhấn mạnh cấu trúc liên kết giữa các đối tượng hơn là thứ tự thời gian.

### Q12
- nguon: OOSD330879_Review.pdf (Câu 12)
- goc: true
- cau-hoi: Agile phản đối điều gì trong hoạt động thiết kế?
- A: Mọi hoạt động thiết kế, vì Agile cho rằng không cần mô hình hóa trong mọi hoàn cảnh
- B: Việc dùng bảng trắng để vẽ sơ đồ trao đổi ý tưởng giữa các thành viên
- C: Việc điều chỉnh thiết kế sau khi nhận được phản hồi của khách hàng
- D: Thiết kế đầy đủ, chi tiết một lần trước khi viết code (Big Design Up Front)
- dap-an: D
- giai-thich: Agile không phản đối việc thiết kế mà chỉ phản đối Big Design Up Front (thiết kế đầy đủ, chi tiết một lần duy nhất trước khi lập trình).

### Q13
- nguon: OOSD330879_Review.pdf (Câu 13)
- goc: true
- cau-hoi: Môn học giới thiệu tổng quan bao nhiêu loại biểu đồ UML?
- A: 5 loại, đều là biểu đồ cấu trúc
- B: 12 loại, chia làm ba nhóm
- C: 4 loại, gồm Use Case, Class, Sequence và Statechart
- D: 9 loại, gồm 4 loại cấu trúc và 5 loại hành vi
- dap-an: D
- giai-thich: Môn học giới thiệu tổng quan 9 loại biểu đồ UML cơ bản, chia thành 4 biểu đồ cấu trúc (Structure) và 5 biểu đồ hành vi (Behavior).

### Q14
- nguon: OOSD330879_Review.pdf (Câu 14)
- goc: true
- cau-hoi: Nhóm Agile họp 15 phút, vẽ Class Diagram sơ bộ trên bảng; tuần sau phát hiện thiết kế chưa đúng nên sửa lại và cập nhật. Mô tả nào đúng nhất?
- A: UML ở chế độ Blueprint, vì thiết kế đã được sửa nên là bản thiết kế chi tiết
- B: UML ở chế độ Sketch trong quy trình thiết kế liên tục, không phải Analysis Paralysis
- C: UML ở chế độ Programming Language, vì thiết kế được cập nhật liên tục
- D: Analysis Paralysis, vì nhóm phải quay lại sửa thiết kế sau một tuần
- dap-an: B
- giai-thich: Vẽ nhanh sơ đồ trên bảng trắng để trao đổi rồi cập nhật dần qua các tuần là biểu hiện điển hình của UML as Sketch trong thiết kế liên tục (Continuous Design).

### Q15
- nguon: OOSD330879_Review.pdf (Câu 15)
- goc: true
- cau-hoi: Ghép nhu cầu mô hình hóa với loại sơ đồ UML phù hợp nhất: (1) mô tả các lớp và quan hệ giữa chúng; (2) mô tả các thông điệp trao đổi giữa đối tượng, nhấn mạnh liên kết giữa chúng thay vì thời gian; (3) mô tả luồng xử lý nghiệp vụ gần giống lưu đồ; (4) tổ chức hệ thống thành các module độc lập và giao diện kết nối.
- A: (1) Object; (2) Sequence; (3) Activity; (4) Deployment
- B: (1) Class; (2) Communication; (3) Statechart; (4) Deployment
- C: (1) Class; (2) Communication; (3) Activity; (4) Component
- D: (1) Class; (2) Sequence; (3) Activity; (4) Component
- dap-an: C
- giai-thich: Class mô tả lớp và quan hệ; Communication nhấn mạnh liên kết trao đổi thông điệp; Activity mô tả luồng nghiệp vụ dạng lưu đồ; Component tổ chức module và giao diện.

### Q16
- nguon: OOSD330879_Review.pdf (Câu 16)
- goc: true
- cau-hoi: Phát biểu nào sau đây đúng về UML?
- A: UML là một quy trình phát triển phần mềm giống như mô hình Waterfall
- B: UML là một ngôn ngữ lập trình hướng đối tượng dùng để viết mã nguồn
- C: UML là một phương pháp quản lý dự án theo kiểu Agile
- D: UML là ngôn ngữ mô hình hóa, không quy định quy trình phát triển
- dap-an: D
- giai-thich: UML là ngôn ngữ mô hình hóa trực quan chuẩn hóa để đặc tả và trực quan hóa hệ thống, không phải là quy trình phát triển hay ngôn ngữ lập trình.

### Q17
- nguon: OOSD330879_Review.pdf (Câu 17)
- goc: true
- cau-hoi: Một ngân hàng đang dùng Waterfall quyết định chuyển sang Agile. Phát biểu nào về vai trò của thiết kế sau khi chuyển là ĐÚNG?
- A: Bỏ hẳn việc thiết kế và vẽ UML vì Agile không cần mô hình hóa trong bất kỳ trường hợp nào
- B: Giữ nguyên thiết kế toàn bộ hệ thống một lần ở đầu dự án nhưng chia nhỏ tài liệu theo tuần
- C: Vẫn thiết kế, nhưng theo từng sprint, vừa đủ cho tính năng sắp làm, kiến trúc tiến hóa theo phản hồi
- D: Chỉ thiết kế ở sprint cuối cùng, sau khi toàn bộ mã nguồn đã được viết xong và kiểm thử
- dap-an: C
- giai-thich: Khi chuyển sang Agile, đội vẫn thiết kế nhưng làm theo từng sprint vừa đủ cho tính năng sắp triển khai để kiến trúc tiến hóa dần theo phản hồi.

### Q18
- nguon: OOSD330879_Review.pdf (Câu 18)
- goc: true
- cau-hoi: Martin Fowler hoài nghi điều gì ở chế độ UML as Programming Language?
- A: Việc công cụ không thể biên dịch được bất kỳ mô hình UML nào
- B: Việc mô hình UML luôn quá đơn giản để mô tả một hệ thống thực
- C: Việc chế độ này bắt buộc phải làm việc trên bảng trắng
- D: Lời hứa rằng vẽ mô hình rồi sinh mã sẽ năng suất hơn viết mã trực tiếp
- dap-an: D
- giai-thich: Martin Fowler hoài nghi chế độ UML as Programming Language vì không tin rằng vẽ mô hình chi tiết để sinh mã sẽ năng suất hơn viết mã văn bản trực tiếp.

### Q19
- nguon: OOSD330879_Review.pdf (Câu 19)
- goc: true
- cau-hoi: Nhóm Agile làm ShopVN có 5 tính năng. Cách làm nào phù hợp với thiết kế cuốn chiếu (incremental design)?
- A: Vẽ trọn Class Diagram cho cả 5 tính năng trước, các sprint sau chỉ viết code và không đổi lại thiết kế
- B: Bỏ thiết kế, viết code ngay cho cả 5 tính năng rồi mới vẽ UML bổ sung khi bàn giao sản phẩm cho khách
- C: Mỗi sprint chỉ phân tích, thiết kế vừa đủ cho tính năng của sprint đó, rồi cập nhật Class Diagram theo phản hồi
- D: Giao toàn bộ thiết kế cho một nhóm khác làm hết rồi nhóm mình chỉ việc cài đặt đúng như bản đó
- dap-an: C
- giai-thich: Thiết kế cuốn chiếu (Incremental Design) chỉ phân tích và thiết kế vừa đủ cho tính năng của từng sprint rồi liên tục cập nhật Class Diagram theo phản hồi.

### Q20
- nguon: OOSD330879_Review.pdf (Câu 20)
- goc: true
- cau-hoi: Môn học đi sâu vào bộ 4 mẫu thiết kế nào?
- A: Singleton, Builder, Strategy, Decorator
- B: Singleton, Builder, Strategy, Adapter
- C: Singleton, Factory, Strategy, Adapter
- D: Prototype, Builder, Strategy, Adapter
- dap-an: B
- giai-thich: Trong phần Design Patterns trọng tâm của đề cương, môn học đi sâu vào 4 mẫu thiết kế: Singleton, Builder, Strategy và Adapter.

### Q21
- nguon: OOSD330879_Review.pdf (Câu 21)
- goc: true
- cau-hoi: Hạn chế lớn nhất của Waterfall khi yêu cầu hay thay đổi là gì?
- A: Khách hàng chỉ thấy sản phẩm ở cuối dự án nên lỗi lệch yêu cầu phát hiện muộn, sửa rất tốn kém
- B: Mô hình này không có giai đoạn kiểm thử nên lỗi không bao giờ bị phát hiện ra trong dự án
- C: Mô hình này cấm dùng UML ở mọi giai đoạn nên nhóm không thể mô hình hóa được hệ thống
- D: Mô hình này chỉ áp dụng được với những dự án có dưới ba lập trình viên tham gia
- dap-an: A
- giai-thich: Hạn chế lớn nhất của Waterfall khi yêu cầu thay đổi là khách hàng chỉ thấy sản phẩm ở cuối dự án, khiến sai lệch phát hiện muộn và chi phí sửa rất cao.

### Q22
- nguon: OOSD330879_Review.pdf (Câu 22)
- goc: true
- cau-hoi: Ba tác giả nào được xem là những người đặt nền móng cho UML?
- A: Martin Fowler, Robert Martin, Craig Larman
- B: Erich Gamma, Richard Helm, Ralph Johnson
- C: Grady Booch, Ivar Jacobson, James Rumbaugh
- D: Bertrand Meyer, Barbara Liskov, Alistair Cockburn
- dap-an: C
- giai-thich: UML ra đời giữa thập niên 1990 từ sự hợp nhất phương pháp của bộ ba “Three Amigos”: Grady Booch, Ivar Jacobson và James Rumbaugh.

### Q23
- nguon: OOSD330879_Review.pdf (Câu 23)
- goc: true
- cau-hoi: Lợi ích nào sau đây KHÔNG phải của việc dùng mẫu thiết kế?
- A: Tiết kiệm thời gian thiết kế nhờ tái sử dụng giải pháp đã được kiểm chứng
- B: Tự động sinh toàn bộ mã nguồn của dự án mà không cần lập trình
- C: Tạo ngôn ngữ chung giúp các lập trình viên trao đổi thiết kế
- D: Giúp mã nguồn dễ bảo trì và dễ mở rộng hơn về sau
- dap-an: B
- giai-thich: Mẫu thiết kế giúp tiết kiệm thời gian, tạo ngôn ngữ chung và dễ bảo trì/mở rộng, nhưng không tự động sinh toàn bộ mã nguồn mà không cần lập trình.

### Q24
- nguon: OOSD330879_Review.pdf (Câu 24)
- goc: true
- cau-hoi: Trong mô hình 4+1 View, góc nhìn Physical quan tâm điều gì và dùng biểu đồ nào?
- A: Cách tổ chức mã nguồn thành module, package; Component Diagram
- B: Tính đồng thời giữa các tiến trình; Sequence Diagram
- C: Các kịch bản sử dụng điển hình; Use Case Diagram
- D: Cách phần mềm được cài lên phần cứng, máy chủ; Deployment Diagram
- dap-an: D
- giai-thich: Physical View (góc nhìn Vật lý/Triển khai) quan tâm cách cài đặt phần mềm lên phần cứng và máy chủ, được mô hình hóa bằng Deployment Diagram.

### Q25
- nguon: OOSD330879_Review.pdf (Câu 25)
- goc: true
- cau-hoi: Hiện tượng “Analysis Paralysis” thể hiện rõ nhất trong tình huống nào?
- A: Nhóm viết code ngay khi chưa hiểu yêu cầu nên phải làm lại gần như toàn bộ sản phẩm sau đó
- B: Nhóm họp nhiều tuần để vẽ chi tiết mọi lớp, kể cả chức năng chưa chắc làm, nên chưa có dòng code nào
- C: Khách hàng đổi yêu cầu ở mỗi sprint nên nhóm phải điều chỉnh lại thiết kế liên tục theo từng lần
- D: Nhóm vẽ nhanh sơ đồ UML trên bảng trắng rồi bắt tay viết code ngay trong cùng sprint đó
- dap-an: B
- giai-thich: Analysis Paralysis xảy ra khi nhóm dành quá nhiều thời gian phân tích, vẽ chi tiết cả những phần chưa chắc chắn khiến dự án trì trệ mà chưa tạo ra sản phẩm chạy được.

### Q26
- nguon: vận dụng slide 2C01-D2, tr. 10-13
- goc: false
- cau-hoi: Trong hệ thống ShopVN, lớp Order hiện vừa tính tổng tiền đơn hàng, vừa kết nối CSDL để lưu đơn, vừa gửi email xác nhận cho khách. Thiết kế này vi phạm nguyên tắc SOLID nào và nên xử lý ra sao?
- A: Vi phạm SRP; nên tách thành Order (nghiệp vụ đơn), OrderRepository (lưu CSDL) và NotificationService (gửi email)
- B: Vi phạm OCP; nên dùng kế thừa để tạo lớp con OrderEmail kế thừa từ Order
- C: Vi phạm LSP; nên xóa bỏ phương thức tính tổng tiền khỏi lớp Order
- D: Không vi phạm nguyên tắc nào vì cả 3 thao tác đều liên quan đến đơn hàng
- dap-an: A
- giai-thich: Lớp Order đang gánh 3 lý do thay đổi độc lập (nghiệp vụ, CSDL, email), vi phạm Single Responsibility Principle (SRP) và cần tách riêng từng trách nhiệm.

### Q27
- nguon: vận dụng slide 2C01-D2, tr. 18-21
- goc: false
- cau-hoi: Lớp XuLyThanhToan dùng chuỗi if/else để xử lý thanh toán bằng Tiền mặt và Thẻ tín dụng; mỗi khi thêm ví điện tử mới như MoMo hay VNPay lại phải mở lớp này ra sửa code. Cách cải thiện đúng theo nguyên tắc OCP là gì?
- A: Gộp toàn bộ logic thanh toán vào lớp OrderController để giảm số lượng lớp
- B: Định nghĩa interface PhuongThucThanhToan và tạo các lớp cài đặt riêng cho từng phương thức nhờ tính đa hình
- C: Chuyển chuỗi if/else sang câu lệnh switch/case trong cùng lớp XuLyThanhToan
- D: Tạo một biến toàn cục lưu danh sách phương thức thanh toán rồi kiểm tra bằng vòng lặp
- dap-an: B
- giai-thich: Open/Closed Principle (OCP) đạt được bằng trừu tượng hóa (interface) và đa hình để mở rộng phương thức mới bằng cách thêm lớp mới mà không sửa code cũ.

### Q28
- nguon: vận dụng slide 2C01-D2, tr. 27-29
- goc: false
- cau-hoi: Trong ShopVN, lớp Order nắm danh sách các OrderDetail (mỗi OrderDetail có donGia và soLuong). Theo nguyên tắc GRASP Information Expert, lớp nào nên đảm nhận phương thức tinhTongTien()?
- A: Customer, vì khách hàng là người trực tiếp trả tiền cho đơn hàng
- B: TrangDatHangUI, vì màn hình này hiển thị tổng tiền cho người dùng xem
- C: Order (phối hợp với OrderDetail.thanhTien()), vì đây là các lớp nắm trực tiếp dữ liệu cần thiết
- D: NotificationService, vì dịch vụ này cần ghi tổng tiền vào nội dung email xác nhận
- dap-an: C
- giai-thich: Theo GRASP Information Expert, trách nhiệm nên giao cho lớp có đủ thông tin cần thiết nhất: OrderDetail tính thành tiền từng dòng và Order cộng tổng.

### Q29
- nguon: vận dụng slide 2C01-D2, tr. 30-33
- goc: false
- cau-hoi: Trong ShopVN, lớp Order có quan hệ Composite (chứa) các đối tượng OrderDetail. Theo nguyên tắc GRASP Creator, nơi nào phù hợp nhất để gọi lệnh new OrderDetail(...) khi thêm sản phẩm vào đơn?
- A: Bên trong phương thức themSanPham() của lớp Order
- B: Bên trong lớp TrangDatHangUI ngay khi người dùng bấm nút
- C: Bên trong lớp Customer rồi truyền danh sách OrderDetail sang cho Order
- D: Bên trong lớp OrderController rồi gọi order.themChiTiet(chiTiet)
- dap-an: A
- giai-thich: Theo GRASP Creator, lớp chứa/tổng hợp (Composite) là tín hiệu mạnh nhất để đảm nhận việc khởi tạo đối tượng thành phần, nên Order nên tạo OrderDetail.

### Q30
- nguon: vận dụng slide 2C01-D2, tr. 34-36
- goc: false
- cau-hoi: Một lập trình viên viết toàn bộ logic kiểm tra giỏ hàng, tính tổng tiền, lưu CSDL và gửi email ngay trong hàm onClickDatHangButton() của lớp TrangDatHangUI. Thiết kế này vi phạm nguyên tắc GRASP nào rõ nhất?
- A: Creator, vì lớp giao diện không được phép tạo bất kỳ đối tượng nào
- B: Controller, vì trách nhiệm tiếp nhận và điều phối use case phải giao cho lớp điều phối riêng biệt thay vì Boundary
- C: Polymorphism, vì nút bấm không sử dụng kế thừa
- D: Information Expert, vì TrangDatHangUI không hiển thị được tổng tiền
- dap-an: B
- giai-thich: GRASP Controller yêu cầu tách việc điều phối use case sang một lớp Controller chuyên biệt (như OrderController), không nhồi logic nghiệp vụ vào lớp giao diện (Boundary).

### Q31
- nguon: vận dụng slide 2C01-D2, tr. 16
- goc: false
- cau-hoi: Nhóm phát triển tách một lớp nhỏ chỉ có 2 thuộc tính thành 6 lớp siêu nhỏ “phòng khi tương lai cần mở rộng”, khiến luồng xử lý phải nhảy qua lại rất khó đọc. Nhận định nào phản ánh đúng lưu ý thực dụng về SRP?
- A: Nên tách càng nhỏ càng tốt vì mỗi phương thức bắt buộc phải nằm ở một lớp riêng
- B: Chỉ nên tách lớp khi thực sự tồn tại từ 2 tác nhân thay đổi độc lập trở lên, tránh lạm dụng SRP gây phân mảnh
- C: Không bao giờ được tách lớp trong giai đoạn thiết kế ban đầu của Agile
- D: Việc tách thành nhiều lớp siêu nhỏ luôn giúp giảm chi phí bảo trì trong mọi dự án
- dap-an: B
- giai-thich: Theo lưu ý thực dụng về SRP, không nên tách lớp phòng xa quá mức; chỉ tách khi thực sự có từ 2 lý do/tác nhân thay đổi độc lập trở lên.

### Q32
- nguon: vận dụng slide 2C01-D2, tr. 40
- goc: false
- cau-hoi: Khi kiểm thử phần mềm hướng đối tượng theo 4 tầng (Unit → Class → Module → Integration), phát biểu nào mô tả ĐÚNG quy luật khi đi từ tầng thấp lên tầng cao?
- A: Phạm vi kiểm thử hẹp dần, số lượng test tăng lên và mỗi lần chạy nhanh hơn
- B: Phạm vi kiểm thử rộng dần, số lượng test ít dần nhưng mỗi lần chạy tốn thời gian hơn
- C: Cả 4 tầng đều chỉ kiểm thử từng method riêng lẻ với số lượng test như nhau
- D: Integration Test luôn chạy nhanh nhất vì không cần kiểm tra các method bên trong
- dap-an: B
- giai-thich: Trong 4 tầng kiểm thử HĐT (Unit, Class, Module, Integration), càng lên cao phạm vi càng rộng, số lượng test càng ít nhưng thời gian mỗi lần chạy càng lớn.

### Q33
- nguon: vận dụng slide 1C01-D1, tr. 12 & 17
- goc: false
- cau-hoi: Trong một dự án thương mại điện tử quy mô lớn có 20 lập trình viên, kiến trúc sư cần quyết định cách chia hệ thống thành các services/modules và giao tiếp giữa chúng. Hoạt động này thuộc khái niệm nào?
- A: Kiến trúc phần mềm (Software Architecture) — tầng thiết kế ở mức cao nhất với các quyết định khó thay đổi về sau
- B: Phân tích yêu cầu (Analysis) — chỉ quan tâm khách hàng cần gì mà không quan tâm cấu trúc hệ thống
- C: Kiểm thử đơn vị (Unit Testing) — kiểm tra từng phương thức độc lập của mỗi lớp
- D: Analysis Paralysis — phân tích quá đà những chi tiết không cần thiết
- dap-an: A
- giai-thich: Kiến trúc phần mềm là tầng thiết kế mức cao nhất, quyết định phân chia services/modules, cơ chế giao tiếp và các lựa chọn công nghệ nền tảng khó thay đổi về sau.
