# Chương 02: UML & Xác định Yêu cầu Người dùng

> Tổng số câu: **40** (Đề cương gốc: 32 · Vận dụng slide: 8)

### Q1
- nguon: OOSD330879_Review.pdf (Câu 26)
- goc: true
- cau-hoi: Main Flow của use case “Tạo đơn hàng” có 25 bước, gộp cả tạo đơn, tính tiền, thanh toán, in hóa đơn và cập nhật tồn kho. Cách khắc phục đúng là gì?
- A: Tách các phần con thành use case riêng, nối bằng <<include>>, để Main Flow còn khoảng 7 đến 8 bước
- B: Giữ nguyên 25 bước vì Main Flow càng chi tiết thì càng dễ cho lập trình viên cài đặt sau này
- C: Chuyển toàn bộ phần thừa sang Alternative Flow để Main Flow ngắn lại còn vài bước chính
- D: Xóa bớt các bước tính tiền và thanh toán vì chúng không thuộc phạm vi của use case này
- dap-an: A
- giai-thich: Main Flow dài trên 15 bước là anti-pattern; cần tách các bước con thành use case riêng nối bằng <<include>> để Main Flow gọn khoảng 5–12 bước.

### Q2
- nguon: OOSD330879_Review.pdf (Câu 27)
- goc: true
- cau-hoi: Trong Use Case Diagram, hình chữ nhật bao quanh các use case thể hiện điều gì?
- A: Một lớp trong hệ thống phần mềm đang xây dựng
- B: Một actor chính tương tác với hệ thống
- C: Ranh giới hệ thống (System boundary)
- D: Một gói (package) chứa các lớp
- dap-an: C
- giai-thich: Trong Use Case Diagram, hình chữ nhật bao quanh tập hợp các use case biểu diễn ranh giới hệ thống (System boundary).

### Q3
- nguon: OOSD330879_Review.pdf (Câu 28)
- goc: true
- cau-hoi: Một nhân viên kho của ShopVN vừa cập nhật tồn kho khi làm việc, vừa tự mua hàng cho mình trên chính hệ thống. Khẳng định nào là ĐÚNG?
- A: Đó chỉ là một actor, vì actor là người thật chứ không phải là một vai trò
- B: Đó là một người thật nhưng ứng với hai actor, vì vai trò và mục tiêu tương tác khác nhau
- C: Đó là hai người khác nhau trong hệ thống, vì mỗi vai trò là một người riêng
- D: Đó không phải actor nào cả, vì nhân viên luôn nằm bên trong hệ thống ShopVN
- dap-an: B
- giai-thich: Actor đại diện cho vai trò tương tác chứ không phải cá nhân cụ thể, nên một nhân viên kho vừa quản lý kho vừa tự mua hàng sẽ tương ứng với hai actor khác nhau.

### Q4
- nguon: OOSD330879_Review.pdf (Câu 29)
- goc: true
- cau-hoi: Xét 5 phát biểu về Use Case Diagram: (1) quan hệ include được vẽ bằng mũi tên nét đứt từ use case gọi tới use case được include; (2) quan hệ extend được vẽ bằng mũi tên nét đứt từ use case mở rộng tới use case cơ sở; (3) Use Case Diagram là công cụ phù hợp nhất để mô tả yêu cầu phi chức năng như hiệu năng và bảo mật; (4) use case “Nhập mã giảm giá” chỉ xảy ra khi khách có mã nên được nối với “Đặt hàng” bằng quan hệ include; (5) một người thật có thể ứng với nhiều actor nếu họ đóng nhiều vai trò. Có bao nhiêu phát biểu đúng?
- A: 2 phát biểu
- B: 3 phát biểu
- C: 4 phát biểu
- D: 5 phát biểu
- dap-an: B
- giai-thich: Các phát biểu đúng là (1), (2) và (5); phát biểu (3) sai vì UC Diagram không chuyên mô tả NFR, còn (4) sai vì mã giảm giá là tùy chọn (<<extend>>) chứ không phải <<include>>.

### Q5
- nguon: OOSD330879_Review.pdf (Câu 30)
- goc: true
- cau-hoi: Phát biểu nào về Pre-condition và Trigger là ĐÚNG?
- A: Pre-condition là một hành động của actor; Trigger là một trạng thái của hệ thống
- B: Cả hai đều là trạng thái của hệ thống sau khi use case đã kết thúc thành công
- C: Cả hai đều là các bước nằm trong Main Flow, được đánh số theo thứ tự thực hiện
- D: Pre-condition là trạng thái cần có trước khi chạy; Trigger là sự kiện khởi động use case
- dap-an: D
- giai-thich: Pre-condition là trạng thái hệ thống phải thỏa mãn trước khi use case chạy, còn Trigger là sự kiện/hành động cụ thể khởi động use case.

### Q6
- nguon: OOSD330879_Review.pdf (Câu 31)
- goc: true
- cau-hoi: Khách chọn thanh toán bằng QR thay vì tiền mặt và vẫn đặt hàng thành công. Đây là luồng nào trong UC Spec?
- A: Exception Flow, vì cách thanh toán này khác với Main Flow ban đầu
- B: Main Flow, vì mọi cách thanh toán đều là luồng chính của use case
- C: Alternative Flow, vì use case vẫn hoàn tất thành công qua một đường khác
- D: Không cần ghi vào đặc tả vì không ảnh hưởng đến kết quả của use case
- dap-an: C
- giai-thich: Alternative Flow mô tả con đường khác với Main Flow nhưng use case vẫn hoàn tất thành công và đạt được post-condition.

### Q7
- nguon: OOSD330879_Review.pdf (Câu 32)
- goc: true
- cau-hoi: Một spec chỉ viết Main Flow, không có Alternative Flow hay Exception Flow vì “không quan trọng”. Hậu quả nào đúng?
- A: Spec trở nên quá dài và khó đọc đối với các thành viên của nhóm phát triển
- B: Pre-condition bị nhầm thành Trigger khi các thành viên đọc và hiểu spec
- C: Nhiều use case khác nhau bị gộp chung vào trong một spec duy nhất
- D: Spec không đầy đủ: test thiếu bao phủ, code không xử lý đủ tình huống lỗi
- dap-an: D
- giai-thich: Bỏ qua Alternative Flow và Exception Flow khiến đặc tả thiếu hụt, dẫn đến kiểm thử thiếu độ bao phủ và mã nguồn không xử lý đầy đủ tình huống lỗi.

### Q8
- nguon: OOSD330879_Review.pdf (Câu 33)
- goc: true
- cau-hoi: Yêu cầu (Requirement) của phần mềm là gì?
- A: Một đặc điểm hệ thống phải có, hoặc ràng buộc hệ thống phải thỏa, để khách hàng chấp nhận
- B: Một dòng mã nguồn mà hệ thống phải thực thi mỗi khi hệ thống chạy trên máy của người dùng
- C: Một báo cáo tiến độ mà nhóm phát triển phải nộp cho khách hàng vào cuối mỗi tuần
- D: Một công cụ dùng để vẽ sơ đồ Use Case trong giai đoạn phân tích yêu cầu
- dap-an: A
- giai-thich: Yêu cầu phần mềm (Requirement) là đặc điểm hệ thống phải có hoặc ràng buộc hệ thống phải thỏa mãn để được khách hàng chấp nhận.

### Q9
- nguon: OOSD330879_Review.pdf (Câu 34)
- goc: true
- cau-hoi: Secondary Actor khác Primary Actor ở điểm nào?
- A: Nó luôn là con người, còn Primary Actor luôn là một hệ thống bên ngoài
- B: UML có ký hiệu hình học riêng, khác nhau, để phân biệt hai loại actor này
- C: Hệ thống cần nó trợ giúp, nhưng nó không chủ động khởi động use case
- D: Nó khởi động use case nhưng không có mục tiêu cụ thể nào cần đạt
- dap-an: C
- giai-thich: Secondary Actor không chủ động khởi động use case mà chỉ được hệ thống gọi tới để hỗ trợ hoàn thành mục tiêu của use case.

### Q10
- nguon: OOSD330879_Review.pdf (Câu 35)
- goc: true
- cau-hoi: Khẳng định nào sau đây về Primary Actor và Secondary Actor trong một use case là ĐÚNG?
- A: Primary Actor luôn là hệ thống bên ngoài, còn Secondary Actor luôn là người dùng trực tiếp thao tác
- B: Primary Actor khởi động use case để đạt mục tiêu của mình; Secondary Actor được hệ thống gọi tới để hỗ trợ hoàn thành use case
- C: Vai trò Primary hay Secondary được quyết định bởi vị trí vẽ actor trong sơ đồ, không phụ thuộc vào ai khởi động use case
- D: Secondary Actor không được nối với use case nào vì chỉ có Primary Actor mới tham gia vào use case
- dap-an: B
- giai-thich: Primary Actor khởi động use case nhằm đạt mục tiêu của mình, còn Secondary Actor cung cấp dịch vụ hỗ trợ khi hệ thống yêu cầu.

### Q11
- nguon: OOSD330879_Review.pdf (Câu 36)
- goc: true
- cau-hoi: Khi ranh giới đang xét là hệ thống ShopVN thì Cổng thanh toán VNPay là actor. Nếu một nhóm khác phát triển hệ thống cho chính VNPay thì sao?
- A: VNPay vẫn là actor của mọi hệ thống, vì vai trò actor là cố định không đổi
- B: ShopVN và VNPay đều không còn là actor của bất kỳ hệ thống nào nữa
- C: VNPay trở thành một use case nằm bên trong hệ thống ShopVN mới
- D: ShopVN trở thành actor của hệ thống VNPay, vì actor phụ thuộc ranh giới đang xét
- dap-an: D
- giai-thich: Việc một thực thể là hệ thống hay actor phụ thuộc vào ranh giới hệ thống đang xét: khi xét VNPay là hệ thống trung tâm thì ShopVN trở thành actor bên ngoài.

### Q12
- nguon: OOSD330879_Review.pdf (Câu 37)
- goc: true
- cau-hoi: Nhận định nào về use case “Nhấn nút Thêm vào giỏ” là ĐÚNG?
- A: Quá lớn, vì gộp nhiều mục tiêu không liên quan vào một use case
- B: Quá nhỏ, vì chưa phải một mục tiêu trọn vẹn khiến actor cảm thấy xong việc
- C: Sai nguyên tắc vì đặt theo góc nhìn nội bộ của hệ thống
- D: Hoàn toàn hợp lý vì đây là use case ở mức mục tiêu người dùng
- dap-an: B
- giai-thich: “Nhấn nút Thêm vào giỏ” quá nhỏ (mức thao tác UI/chức năng con), chưa tạo thành một mục tiêu nghiệp vụ trọn vẹn khiến actor thấy xong việc.

### Q13
- nguon: OOSD330879_Review.pdf (Câu 38)
- goc: true
- cau-hoi: Ở một quán cà phê, “Áp dụng Happy Hour” chỉ xảy ra khi khách đặt hàng trong khung giờ 14h đến 17h. Quan hệ đúng giữa nó và “Tạo đơn” là gì?
- A: “Tạo đơn” <<extend>> “Áp dụng Happy Hour”
- B: “Tạo đơn” <<include>> “Áp dụng Happy Hour”
- C: “Áp dụng Happy Hour” <<extend>> “Tạo đơn”
- D: “Áp dụng Happy Hour” <<include>> “Tạo đơn”
- dap-an: C
- giai-thich: Vì “Áp dụng Happy Hour” là hành vi bổ sung có điều kiện (khung giờ 14h–17h), mũi tên <<extend>> hướng từ use case mở rộng về use case cơ sở “Tạo đơn”.

### Q14
- nguon: OOSD330879_Review.pdf (Câu 39)
- goc: true
- cau-hoi: Tên use case “Nhập số điện thoại vào ô input” sai ở điểm nào?
- A: Thiếu danh từ; nên đổi thành “Số điện thoại” để rõ đối tượng hơn
- B: Quá lớn; nên tách thành nhiều use case nhỏ hơn cho từng ô nhập liệu của giao diện
- C: Không sai nguyên tắc nào vì đã đặt theo góc nhìn của actor
- D: Mô tả chi tiết giao diện; nên đổi thành “Cập nhật thông tin cá nhân”
- dap-an: D
- giai-thich: Tên use case không được chứa chi tiết giao diện cụ thể như “ô input” mà phải nêu mục tiêu nghiệp vụ như “Cập nhật thông tin cá nhân”.

### Q15
- nguon: OOSD330879_Review.pdf (Câu 40)
- goc: true
- cau-hoi: Actor trong Use Case Diagram có thể đại diện cho thực thể nào?
- A: Chỉ con người trực tiếp dùng giao diện của hệ thống, không gồm thiết bị
- B: Chỉ các hệ thống phần mềm nằm ở bên ngoài, không gồm con người
- C: Chỉ các lớp được thiết kế bên trong Class Diagram của hệ thống
- D: Một con người, một thiết bị hoặc một hệ thống phần mềm khác
- dap-an: D
- giai-thich: Actor nằm ngoài hệ thống và có thể đại diện cho con người, thiết bị phần cứng hoặc một hệ thống phần mềm bên ngoài khác.

### Q16
- nguon: OOSD330879_Review.pdf (Câu 41)
- goc: true
- cau-hoi: Trong Use Case Diagram, actor “Quản lý” có quan hệ Generalization tới actor “Nhân viên” (mũi tên tam giác rỗng từ Quản lý đến Nhân viên). Ý nghĩa nào đúng?
- A: Nhân viên làm được mọi use case của Quản lý, vì actor cha kế thừa từ actor con
- B: Hai actor không được dùng chung bất kỳ use case nào trong cùng một sơ đồ
- C: Quản lý làm được mọi use case của Nhân viên và có thể có thêm use case riêng
- D: Quản lý là một thành phần bên trong của actor Nhân viên
- dap-an: C
- giai-thich: Trong Generalization giữa các actor, mũi tên tam giác rỗng từ Quản lý tới Nhân viên nghĩa là Quản lý kế thừa mọi use case của Nhân viên và có thể có thêm use case riêng.

### Q17
- nguon: OOSD330879_Review.pdf (Câu 42)
- goc: true
- cau-hoi: Mức độ chi tiết chuẩn nên dùng để viết đa số use case là mức nào?
- A: Mục tiêu người dùng (user goal)
- B: Tóm lược (summary goal)
- C: Chức năng con (subfunction goal)
- D: Từng cú nhấp chuột của người dùng
- dap-an: A
- giai-thich: Đa số use case nên được viết ở mức Mục tiêu người dùng (User goal / Sea level) — nơi actor hoàn thành trọn vẹn một mục tiêu trong một phiên làm việc.

### Q18
- nguon: OOSD330879_Review.pdf (Câu 43)
- goc: true
- cau-hoi: Vì sao “Xử lý giao dịch thanh toán trong CSDL” là tên use case sai?
- A: Vì tên use case chỉ được phép gồm một danh từ duy nhất và không có động từ
- B: Vì tên use case không được chứa bất kỳ động từ nào, kể cả khi mô tả mục tiêu
- C: Vì tên use case bắt buộc phải viết bằng tiếng Anh theo quy ước của UML
- D: Vì đó là chi tiết bên trong hệ thống, không phải mục tiêu mà actor cần đạt
- dap-an: D
- giai-thich: Use case phải đặt tên theo mục tiêu mà actor nhìn thấy và muốn đạt được, không mô tả chi tiết xử lý nội bộ như “trong CSDL”.

### Q19
- nguon: OOSD330879_Review.pdf (Câu 44)
- goc: true
- cau-hoi: Quy ước nào về association trong Use Case Diagram là ĐÚNG?
- A: Mọi association đều phải được đặt tên ngay trên đường thẳng nối giữa hai phần tử tham gia
- B: Không nối hai actor bằng association (trừ generalization), không nối hai use case bằng đường liền
- C: Giữa hai use case luôn được nối với nhau bằng một đường thẳng liền có ghi tên quan hệ
- D: Giữa hai actor luôn phải có một association hai chiều có ghi bản số ở cả hai đầu
- dap-an: B
- giai-thich: Trong Use Case Diagram, không nối hai actor bằng association thường (chỉ dùng generalization) và không nối hai use case bằng đường liền (chỉ dùng include/extend/generalization).

### Q20
- nguon: OOSD330879_Review.pdf (Câu 45)
- goc: true
- cau-hoi: Phát biểu nào về Use Case Diagram so với Use Case Specification là ĐÚNG?
- A: Diagram trả lời “AI làm GÌ” ở mức tổng quan; Spec trả lời “làm NHƯ THẾ NÀO” ở mức chi tiết
- B: Diagram mô tả chi tiết từng bước thực hiện; Spec chỉ liệt kê tên các use case
- C: Diagram chỉ dành cho lập trình viên; Spec chỉ dành riêng cho khách hàng sử dụng
- D: Mỗi hệ thống chỉ có đúng một Spec nhưng có thể có hàng chục Diagram khác nhau
- dap-an: A
- giai-thich: Use Case Diagram mang tính tổng quan trả lời “AI làm GÌ”, còn Use Case Specification là văn bản chi tiết trả lời “làm GÌ và NHƯ THẾ NÀO”.

### Q21
- nguon: OOSD330879_Review.pdf (Câu 46)
- goc: true
- cau-hoi: Bước “Hệ thống chạy INSERT INTO Orders …” vi phạm điều gì khi viết UC Spec?
- A: Dùng chi tiết kỹ thuật (SQL) trong tài liệu dành cho người không chuyên
- B: Bước không có chủ ngữ rõ ràng nên không biết ai thực hiện
- C: Pre-condition bị viết thành một hành động thay vì một trạng thái
- D: Main Flow quá ngắn nên thiếu các bước cần thiết của use case
- dap-an: A
- giai-thich: Viết câu lệnh SQL (INSERT INTO...) trong UC Spec là anti-pattern đưa chi tiết kỹ thuật vào tài liệu giao tiếp với stakeholder phi kỹ thuật.

### Q22
- nguon: OOSD330879_Review.pdf (Câu 47)
- goc: true
- cau-hoi: Use case A được <<extend>> bởi use case C tại bước 3. Trong UC Spec của A, thông tin này được ghi ở đâu?
- A: Ở mục Post-condition của A
- B: Ở bước 3 của Main Flow, ghi “Hệ thống thực hiện C” vô điều kiện
- C: Ở mục Extension Points: vị trí và điều kiện để thực hiện C
- D: Ở mục Pre-condition của C
- dap-an: C
- giai-thich: Điểm mở rộng của quan hệ <<extend>> được ghi tách riêng ở mục Extension Points gồm vị trí chèn và điều kiện kích hoạt use case mở rộng.

### Q23
- nguon: OOSD330879_Review.pdf (Câu 48)
- goc: true
- cau-hoi: Trong ShopVN, use case “Đặt hàng” luôn phải thực hiện “Kiểm tra tồn kho”, còn “Nhập mã giảm giá” chỉ xảy ra khi khách có mã. Cách vẽ quan hệ nào đúng?
- A: “Đặt hàng” <<include>> “Kiểm tra tồn kho”; “Nhập mã giảm giá” <<extend>> “Đặt hàng”
- B: “Đặt hàng” <<extend>> “Kiểm tra tồn kho”; “Nhập mã giảm giá” <<include>> “Đặt hàng”
- C: Cả hai quan hệ đều là <<include>>
- D: Cả hai quan hệ đều là <<extend>>
- dap-an: A
- giai-thich: “Kiểm tra tồn kho” là bước bắt buộc nên “Đặt hàng” <<include>> “Kiểm tra tồn kho”, còn “Nhập mã giảm giá” là tùy chọn nên “Nhập mã giảm giá” <<extend>> “Đặt hàng”.

### Q24
- nguon: OOSD330879_Review.pdf (Câu 49)
- goc: true
- cau-hoi: ShopVN có: khách hàng đặt hàng, VNPay xử lý thanh toán, nhân viên kho cập nhật tồn kho, hệ thống email gửi thư xác nhận. Nếu ranh giới là hệ thống ShopVN, tập actor nào đúng?
- A: Khách hàng, VNPay, Nhân viên kho, Hệ thống ShopVN
- B: Khách hàng, Nhân viên kho, Cơ sở dữ liệu, Hệ thống email
- C: Khách hàng, VNPay, Nhân viên kho, Hệ thống email
- D: Khách hàng, Nhân viên kho, VNPay, Lớp DonHang
- dap-an: C
- giai-thich: Các actor đều phải nằm bên ngoài ranh giới hệ thống ShopVN: Khách hàng, VNPay, Nhân viên kho và Hệ thống email (loại trừ chính ShopVN, CSDL nội bộ và lớp DonHang).

### Q25
- nguon: OOSD330879_Review.pdf (Câu 50)
- goc: true
- cau-hoi: Use Case Specification là gì?
- A: Một sơ đồ UML mô tả cấu trúc tĩnh các lớp của hệ thống
- B: Danh sách tất cả các actor và vai trò của họ trong hệ thống
- C: Mã nguồn kiểm thử tự động được viết cho một use case
- D: Tài liệu văn bản có cấu trúc, mô tả chi tiết bên trong một use case
- dap-an: D
- giai-thich: Use Case Specification là tài liệu văn bản có cấu trúc mô tả chi tiết hợp đồng hành vi bên trong một use case.

### Q26
- nguon: OOSD330879_Review.pdf (Câu 51)
- goc: true
- cau-hoi: Quan hệ <<extend>> được dùng trong trường hợp nào?
- A: Khi hành vi bổ sung luôn luôn phải xảy ra trong mọi lần use case chạy
- B: Khi hành vi bổ sung chỉ thỉnh thoảng xảy ra, theo một điều kiện nhất định
- C: Khi hai actor cùng đảm nhận một vai trò giống nhau trong hệ thống
- D: Khi cần thể hiện ranh giới của hệ thống đang được xét đến
- dap-an: B
- giai-thich: Quan hệ <<extend>> dùng để mô hình hóa hành vi bổ sung tùy chọn, chỉ thỉnh thoảng xảy ra khi thỏa mãn một điều kiện nhất định.

### Q27
- nguon: OOSD330879_Review.pdf (Câu 52)
- goc: true
- cau-hoi: “Thanh toán bằng tiền mặt” và “Thanh toán bằng QR” đều là những cách cụ thể của “Thanh toán”. Quan hệ nào phù hợp nhất?
- A: <<include>>, vì “Thanh toán” luôn gọi cả hai cách cùng lúc
- B: <<extend>>, vì hai cách này chỉ thỉnh thoảng mới xảy ra
- C: Generalization: hai use case con kế thừa từ use case “Thanh toán”
- D: Association, vì hai cách này cùng dùng chung một actor
- dap-an: C
- giai-thich: “Thanh toán bằng tiền mặt” và “Thanh toán bằng QR” là các dạng cụ thể của “Thanh toán”, phù hợp nhất với quan hệ Generalization (kế thừa giữa use case).

### Q28
- nguon: OOSD330879_Review.pdf (Câu 53)
- goc: true
- cau-hoi: Tại bước 3, hệ thống phát hiện món đã hết hàng, hiển thị cảnh báo; khách hủy đơn và use case kết thúc mà không tạo đơn. Đây là luồng nào?
- A: Alternative Flow, vì khách hàng chủ động chọn hủy đơn của mình
- B: Exception Flow, vì use case không thành công và post-condition không đạt
- C: Main Flow, vì kịch bản hết hàng xảy ra thường xuyên trong thực tế
- D: Alternative Flow, vì hệ thống vẫn hiển thị thông báo cho khách hàng
- dap-an: B
- giai-thich: Do món hết hàng khiến đơn không được tạo và post-condition không đạt được, đây là Exception Flow (luồng ngoại lệ).

### Q29
- nguon: OOSD330879_Review.pdf (Câu 54)
- goc: true
- cau-hoi: Với use case “Rút tiền” tại ATM, nội dung nào được viết ĐÚNG vào mục Pre-condition?
- A: Khách hàng đưa thẻ vào khe đọc thẻ của máy ATM
- B: Khách hàng đã xác thực thành công bằng thẻ và mã PIN
- C: Tiền được trừ khỏi tài khoản của khách hàng sau khi rút
- D: Màn hình ATM hiển thị số dư còn lại trong tài khoản
- dap-an: B
- giai-thich: Pre-condition phải là trạng thái đã có sẵn trước khi use case chạy (“Khách hàng đã xác thực thành công bằng thẻ và mã PIN”), không phải hành động trigger hay kết quả sau.

### Q30
- nguon: OOSD330879_Review.pdf (Câu 55)
- goc: true
- cau-hoi: Phát biểu nào sau đây đúng về Actor trong sơ đồ Use Case của hệ thống ShopVN?
- A: Actor là một module nằm bên trong ShopVN và xử lý nghiệp vụ của hệ thống
- B: Actor như Khách hàng hay Cổng thanh toán là vai trò nằm bên ngoài ShopVN và có tương tác với ShopVN
- C: Actor luôn là người dùng thao tác trực tiếp trên màn hình của ShopVN
- D: Actor là một lớp được thiết kế trong Class Diagram của ShopVN
- dap-an: B
- giai-thich: Actor là vai trò nằm bên ngoài hệ thống (như Khách hàng hay Cổng thanh toán) có tương tác với hệ thống, không phải module hay lớp bên trong.

### Q31
- nguon: OOSD330879_Review.pdf (Câu 56)
- goc: true
- cau-hoi: Quan hệ <<include>> giữa hai use case có ý nghĩa gì?
- A: Use case gọi luôn cần use case được include để hoàn thành (phần bắt buộc)
- B: Use case được include chỉ chạy khi thỏa một điều kiện nhất định
- C: Hai use case chỉ đơn giản là cùng dùng chung một actor với nhau
- D: Use case con kế thừa mọi hành vi và thuộc tính của use case cha
- dap-an: A
- giai-thich: Quan hệ <<include>> biểu thị use case gọi luôn bắt buộc phải thực hiện hành vi của use case được include để hoàn tất.

### Q32
- nguon: OOSD330879_Review.pdf (Câu 57)
- goc: true
- cau-hoi: Post-condition nào dưới đây được viết ĐÚNG?
- A: Đơn hàng mới được lưu trong CSDL với trạng thái “Đã thanh toán”
- B: Màn hình hiển thị dòng chữ “Đặt hàng thành công” cho khách hàng
- C: Khách hàng nhấn nút Xác nhận đặt hàng ở cuối quy trình
- D: Hệ thống đang chờ khách hàng nhập thông tin giao hàng
- dap-an: A
- giai-thich: Post-condition phải là trạng thái lưu trữ/bền vững có thể kiểm chứng sau khi use case thành công, như đơn hàng đã được lưu trong CSDL với trạng thái “Đã thanh toán”.

### Q33
- nguon: vận dụng slide 4C02-D2, tr. 6-9
- goc: false
- cau-hoi: Trong danh sách yêu cầu của ShopVN có hai câu: (1) “Hệ thống phải gửi email xác nhận sau khi đặt hàng thành công”; (2) “Trang chủ phải tải xong trong vòng 2 giây và hỗ trợ tối thiểu 1.000 người dùng đồng thời”. Phân loại nào sau đây là ĐÚNG?
- A: Cả (1) và (2) đều là yêu cầu chức năng và phải vẽ thành 2 hình oval trên Use Case Diagram
- B: (1) là yêu cầu chức năng (mô tả bằng Use Case); (2) là yêu cầu phi chức năng (ghi thành danh sách văn bản riêng)
- C: (1) là yêu cầu phi chức năng; (2) là yêu cầu chức năng
- D: Cả (1) và (2) đều là yêu cầu phi chức năng nên không cần đưa vào tài liệu yêu cầu
- dap-an: B
- giai-thich: (1) mô tả việc hệ thống phải làm (Functional Requirement), còn (2) mô tả ràng buộc chất lượng/hiệu năng (Non-functional Requirement) nên thường ghi thành văn bản riêng.

### Q34
- nguon: vận dụng slide 4C02-D2, tr. 34
- goc: false
- cau-hoi: Một đội Scrum viết yêu cầu theo mẫu: “Là Khách hàng, tôi muốn lọc sản phẩm theo khoảng giá để nhanh chóng tìm được món phù hợp ngân sách”. Cách viết này là gì và khác Use Case ở điểm nào?
- A: Là Use Case Specification chuẩn Cockburn 12 trường, chi tiết hơn Use Case Diagram
- B: Là User Story (mẫu AS–I WANT–SO THAT), ngắn gọn hơn Use Case và chi tiết được bổ sung dần qua trao đổi trong sprint
- C: Là Non-functional Requirement vì không nêu rõ tên cơ sở dữ liệu
- D: Là Exception Flow vì mô tả điều kiện lọc sản phẩm của khách hàng
- dap-an: B
- giai-thich: Mẫu “Là <vai trò>, tôi muốn <mục tiêu> để <lợi ích>” là User Story phổ biến trong Agile/Scrum, ngắn gọn hơn Use Case và bổ sung chi tiết dần qua trao đổi.

### Q35
- nguon: vận dụng slide 4C02-D2, tr. 35
- goc: false
- cau-hoi: Khi vẽ Use Case Diagram cho ShopVN, một sinh viên liệt kê các use case: “Trang chủ”, “Trang chi tiết sản phẩm”, “Trang giỏ hàng”. Sơ đồ này mắc lỗi thường gặp nào?
- A: Phân rã theo màn hình giao diện thay vì theo mục tiêu nghiệp vụ của actor
- B: Đặt tên quá dài theo quy tắc động từ + tân ngữ
- C: Nhầm lẫn giữa Secondary Actor và Primary Actor
- D: Lạm dụng quan hệ Generalization giữa các actor
- dap-an: A
- giai-thich: Xem mỗi màn hình/trang web là một use case là lỗi phân rã theo giao diện, không phản ánh mục tiêu nghiệp vụ mà actor cần hoàn thành.

### Q36
- nguon: vận dụng slide 5C01-D3, tr. 18
- goc: false
- cau-hoi: Trong hệ thống quán cà phê, có 3 sự kiện kích hoạt: (1) Thu ngân chọn “Tạo đơn hàng”; (2) Mỗi ngày lúc 23:00 hệ thống tự động lập báo cáo cuối ngày; (3) Hệ thống nhận callback thanh toán từ VNPay. Ba sự kiện này tương ứng với 3 loại Trigger nào?
- A: (1) Event-triggered; (2) User-triggered; (3) Time-triggered
- B: (1) Time-triggered; (2) Event-triggered; (3) User-triggered
- C: (1) User-triggered; (2) Time-triggered; (3) Event-triggered
- D: Cả 3 đều là Pre-condition vì xảy ra trước khi use case kết thúc
- dap-an: C
- giai-thich: Ba loại Trigger phổ biến trong UC Spec gồm User-triggered (từ người dùng), Time-triggered (theo lịch thời gian) và Event-triggered (từ sự kiện/hệ thống ngoài).

### Q37
- nguon: vận dụng slide 5C01-D3, tr. 39-40
- goc: false
- cau-hoi: Trong Main Flow của một UC Spec có hai bước: “1. Tạo đơn hàng mới.” và “2. Thu ngân click nút màu xanh ở góc phải màn hình.”. Hai bước này lần lượt vi phạm những anti-pattern nào?
- A: Bước 1 thiếu chủ ngữ rõ ràng; Bước 2 mô tả chi tiết giao diện (UI) thay vì tương tác nghiệp vụ
- B: Bước 1 dùng chi tiết SQL; Bước 2 viết nhầm Post-condition vào Main Flow
- C: Bước 1 trộn nhiều use case; Bước 2 thiếu số thứ tự thực hiện
- D: Cả hai bước đều đúng chuẩn vì ngắn gọn và mô tả rõ nút bấm cho lập trình viên
- dap-an: A
- giai-thich: Mỗi bước Main Flow phải có chủ ngữ rõ ràng (Actor hoặc System) và mô tả tương tác nghiệp vụ thay vì chi tiết UI như màu sắc hay vị trí nút bấm.

### Q38
- nguon: vận dụng slide 5C01-D3, tr. 31-37
- goc: false
- cau-hoi: Khi chuyển UC Spec thành các kịch bản kiểm thử (Test Case), phát biểu nào phân biệt ĐÚNG giữa Alternative Flow và Exception Flow?
- A: Alternative Flow tạo ra Negative test (kiểm thử lỗi); Exception Flow tạo ra Positive test
- B: Alternative Flow tạo ra Positive test (vẫn hoàn tất đạt post-condition); Exception Flow tạo ra Negative test (lỗi/không hoàn tất bình thường)
- C: Cả Alternative Flow và Exception Flow đều không cần viết Test Case vì đã test Main Flow
- D: Exception Flow chỉ xảy ra khi người dùng chủ động chọn hình thức thanh toán khác
- dap-an: B
- giai-thich: Alternative Flow dẫn đến kết quả thành công nên tương ứng Positive test, còn Exception Flow là tình huống lỗi/sự cố nên tương ứng Negative test.

### Q39
- nguon: vận dụng slide 5C01-D3, tr. 11-14
- goc: false
- cau-hoi: Theo cấu trúc UC Spec 12 trường của Cockburn, một nhóm phát triển ứng dụng web nội bộ dạng prototype muốn rút gọn tài liệu để làm nhanh mà vẫn đủ cốt lõi. Nhóm nên giữ lại những trường bắt buộc nào?
- A: Chỉ cần giữ Actor phụ, Alternative Flow, Exception Flow và NFR liên quan
- B: Các trường cốt lõi như Use Case ID, Tên UC, Actor chính, Pre-condition, Main Flow và Post-condition
- C: Chỉ cần viết Tên UC và danh sách câu lệnh SQL tương ứng
- D: Bắt buộc phải viết đầy đủ cả 12 trường cộng thêm 5 trường mở rộng cho mọi loại dự án
- dap-an: B
- giai-thich: Với hệ thống nội bộ hoặc prototype, có thể rút gọn còn 6–8 trường cốt lõi (ID, Tên, Actor chính, Pre-condition, Main Flow, Post-condition) vừa đủ để lập trình và kiểm thử.

### Q40
- nguon: vận dụng slide 3C02-D1, tr. 15-16
- goc: false
- cau-hoi: Trong ký hiệu lớp UML (Class Diagram), một lớp NhanVien khai báo thuộc tính `-[maNhanVien]: String` và `#[luongCoBan]: Double`. Các ký hiệu dấu hiển thị (visibility) `-` và `#` lần lượt có nghĩa là gì?
- A: `-` là public (truy cập mọi nơi); `#` là private (chỉ nội bộ lớp)
- B: `-` là private (chỉ nội bộ lớp); `#` là protected (lớp con cũng truy cập được)
- C: `-` là protected (lớp con truy cập được); `#` là public (truy cập mọi nơi)
- D: `-` là thuộc tính tĩnh (static); `#` là thuộc tính dẫn xuất (derived)
- dap-an: B
- giai-thich: Trong UML, ba ký hiệu visibility cơ bản là `+` (public), `-` (private — chỉ nội bộ lớp) và `#` (protected — lớp con cũng truy cập được).
