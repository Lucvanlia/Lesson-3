# Chương 03: Lớp, Đối tượng & Class Diagram

> Tổng số câu: **50** (Đề cương ôn tập: 43 · Vận dụng slide: 7)

### Q1
- nguon: OOSD330879_Review.pdf (Câu 58)
- goc: true
- cau-hoi: Điểm khác biệt chính giữa Composition và Aggregation là gì?
- A: Composition: bộ phận có thể dùng chung nhiều toàn thể; Aggregation: bộ phận thuộc đúng một toàn thể
- B: Composition: bộ phận thuộc đúng một toàn thể, không sống độc lập; Aggregation: bộ phận sống độc lập, dùng chung được
- C: Composition chỉ dùng cho các thuộc tính kiểu nguyên thủy; Aggregation chỉ dùng cho các thuộc tính kiểu lớp
- D: Hai quan hệ hoàn toàn giống nhau về ý nghĩa, chỉ khác nhau ở hình thoi rỗng hay đặc
- dap-an: B
- giai-thich: Composition ràng buộc vòng đời chặt (bộ phận thuộc đúng một toàn thể, không sống độc lập), còn Aggregation lỏng lẻo hơn (bộ phận tồn tại độc lập và dùng chung được).

### Q2
- nguon: OOSD330879_Review.pdf (Câu 59)
- goc: true
- cau-hoi: Khi đối tượng toàn thể trong một Composition bị hủy, điều nào là ĐÚNG?
- A: Các bộ phận luôn tiếp tục tồn tại độc lập và hoàn toàn không ai chịu trách nhiệm gì
- B: Nó phải hủy toàn bộ bộ phận, hoặc chuyển trách nhiệm về các bộ phận cho đối tượng khác
- C: Chỉ một bộ phận đầu tiên bị hủy theo, còn các bộ phận khác vẫn được giữ nguyên
- D: Các bộ phận tự động trở thành lớp con của lớp đối tượng toàn thể đã bị hủy
- dap-an: B
- giai-thich: Trong Composition, đối tượng toàn thể chịu trách nhiệm định đoạt bộ phận nên khi bị hủy phải hủy toàn bộ bộ phận hoặc chuyển giao trách nhiệm cho đối tượng khác.

### Q3
- nguon: OOSD330879_Review.pdf (Câu 60)
- goc: true
- cau-hoi: Một lớp OrderService cần hai operation: một trả về boolean cho biết thanh toán thành công hay không, một trả về PaymentResult; cả hai cùng tên thanhToan() và cùng danh sách tham số. Nhận định nào là ĐÚNG?
- A: Cả UML và Java đều cho phép vì hai operation này có kiểu trả về hoàn toàn khác nhau
- B: UML cấm hoàn toàn, còn Java cho phép nên hai bên không có vấn đề gì xảy ra cả
- C: Cả UML và Java đều cấm vì hai operation đang bị trùng tên với nhau trong lớp
- D: UML cho phép vì chữ ký gồm cả kiểu trả về, nhưng mã Java sinh ra sẽ lỗi biên dịch
- dap-an: D
- giai-thich: Chữ ký UML gồm tên, kiểu tham số và kiểu trả về nên hợp lệ, nhưng chữ ký Java bỏ qua kiểu trả về nên hai phương thức cùng tên và tham số sẽ gây lỗi biên dịch.

### Q4
- nguon: OOSD330879_Review.pdf (Câu 61)
- goc: true
- cau-hoi: Quan hệ Dependency trong Class Diagram được vẽ bằng ký hiệu nào?
- A: Đường nét liền, đầu mũi tên hở chỉ về lớp được phụ thuộc
- B: Đường nét đứt, đầu mũi tên là tam giác đặc chỉ về lớp được phụ thuộc
- C: Đường nét liền, có hình thoi rỗng ở đầu phía lớp toàn thể
- D: Đường nét đứt, đầu mũi tên hở chỉ về lớp được phụ thuộc
- dap-an: D
- giai-thich: Quan hệ phụ thuộc (Dependency) được ký hiệu bằng đường nét đứt với đầu mũi tên hở trỏ về phía lớp cung cấp (Supplier) được phụ thuộc.

### Q5
- nguon: OOSD330879_Review.pdf (Câu 62)
- goc: true
- cau-hoi: Class Diagram: lớp Lop và lớp SinhVien nối bằng Composition; phía Lop có bội số 1, phía SinhVien có bội số 1..3 (mỗi lớp có từ 1 đến 3 sinh viên). Xét các đối tượng lop1, lop2 (kiểu Lop) và a, b, c, d (kiểu SinhVien). Phương án nào mô tả Object Diagram HỢP LỆ và hệ quả đúng khi xóa lop2?
- A: lop1 chứa a, b; lop2 chứa c, d; xóa lop2 thì c, d bị xóa theo, còn a, b không bị ảnh hưởng
- B: lop1 chứa a, b; lop2 chứa c, d; xóa lop2 thì c, d vẫn tồn tại độc lập và có thể chuyển sang lop1
- C: lop1 chứa a, b; lop2 chứa b, c; d không thuộc lớp nào; xóa lop2 thì chỉ c bị xóa
- D: lop1 chứa a, b, c, d; lop2 không chứa sinh viên nào; xóa lop2 thì không đối tượng nào bị xóa
- dap-an: A
- giai-thich: Với Composition 1 – 1..3, mỗi Lop có 1–3 SinhVien độc quyền (không dùng chung), nên lop1 chứa a, b và lop2 chứa c, d là hợp lệ; khi xóa lop2 thì c, d bị hủy theo còn a, b không ảnh hưởng.

### Q6
- nguon: OOSD330879_Review.pdf (Câu 63)
- goc: true
- cau-hoi: Operation và method khác nhau như thế nào?
- A: Operation là phần code cụ thể cho biết làm như thế nào; method chỉ là khai báo tên hàm
- B: Operation chỉ khai báo làm gì (tên, đầu vào, đầu ra); method là code cụ thể cho biết làm như thế nào
- C: Hai thuật ngữ này giống hệt nhau trong mọi trường hợp, chỉ khác tên gọi mỗi ngôn ngữ
- D: Operation chỉ có ở lớp trừu tượng; method chỉ có ở lớp cụ thể trong hệ thống
- dap-an: B
- giai-thich: Operation là khai báo chức năng (làm cái gì: tên, đầu vào, đầu ra), còn method là phần cài đặt chi tiết (code/thuật toán làm như thế nào).

### Q7
- nguon: OOSD330879_Review.pdf (Câu 64)
- goc: true
- cau-hoi: Phương pháp phân tích CRC nên được thực hiện như thế nào?
- A: Một pha: vừa thu thập ý tưởng vừa loại bỏ ý tưởng ngay để tiết kiệm thời gian
- B: Hai pha: brainstorm thu thập ý tưởng trước, rồi mới phân tích để chọn lớp hay thuộc tính
- C: Hai pha: phân tích để chọn lớp trước, rồi mới brainstorm để thu thập thêm ý tưởng mới
- D: Ba pha: vẽ sơ đồ lớp, viết mã nguồn, rồi kiểm thử từng lớp một cách riêng lẻ
- dap-an: B
- giai-thich: Phân tích CRC tách riêng việc thu thập và phân tích thành 2 pha: pha 1 brainstorm thu thập ý tưởng (không tranh luận), pha 2 mới phân tích chọn lớp hay thuộc tính.

### Q8
- nguon: OOSD330879_Review.pdf (Câu 65)
- goc: true
- cau-hoi: Một sơ đồ đặt JaguarXJS (một mẫu xe cụ thể) cùng cấp với Truck (một loại xe) dưới lớp cha Vehicle. Vấn đề và cách khắc phục là gì?
- A: Lớp Vehicle thiếu thuộc tính nên cần thêm thuộc tính mới cho lớp Vehicle ở tầng trên
- B: JaguarXJS phải kế thừa Truck nên cần vẽ lại mũi tên kế thừa cho đúng với thực tế
- C: Mức trừu tượng không đồng nhất trong một tầng; chèn lớp trung gian Car ngang hàng Truck
- D: Không có vấn đề gì cả vì mọi lớp con đều nên nằm chung ở cùng một tầng
- dap-an: C
- giai-thich: Đặt mẫu xe cụ thể (JaguarXJS) ngang hàng với loại xe chung (Truck) làm mất đồng nhất mức trừu tượng cùng tầng; cần chèn lớp trung gian Car ngang hàng Truck.

### Q9
- nguon: OOSD330879_Review.pdf (Câu 66)
- goc: true
- cau-hoi: Nguyên tắc thay thế (Substitution Principle) trong Generalization phát biểu điều gì?
- A: Có thể dùng phần tử cụ thể hơn ở nơi mong đợi phần tử tổng quát mà không làm hỏng hệ thống
- B: Lớp cha bắt buộc phải là lớp trừu tượng và không được có bất kỳ đối tượng cụ thể nào
- C: Lớp con không được phép có thêm bất kỳ thuộc tính mới nào so với lớp cha của nó
- D: Một lớp chỉ được phép kế thừa từ đúng một lớp con duy nhất trong cả hệ thống
- dap-an: A
- giai-thich: Nguyên tắc thay thế (Substitution Principle / LSP) khẳng định có thể dùng phần tử cụ thể hơn (lớp con) tại mọi nơi mong đợi phần tử tổng quát (lớp cha) mà không làm hỏng hệ thống.

### Q10
- nguon: OOSD330879_Review.pdf (Câu 67)
- goc: true
- cau-hoi: Khi nào nên dùng Association thay vì Attribute để thể hiện mối liên hệ của một lớp?
- A: Khi lớp đích chỉ là kiểu nguyên thủy như int, boolean hoặc double
- B: Khi lớp đích là một lớp nghiệp vụ quan trọng như Customer, Order, Product
- C: Khi lớp đích chỉ là kiểu dữ liệu đơn giản như String hoặc Date
- D: Khi người vẽ không muốn ghi bản số ở hai đầu của quan hệ trên sơ đồ
- dap-an: B
- giai-thich: Nên dùng Association khi lớp đích là một lớp nghiệp vụ quan trọng (Domain Class) trong bài toán, còn Attribute dành cho kiểu nguyên thủy hoặc kiểu tiện ích như String, int, Date.

### Q11
- nguon: OOSD330879_Review.pdf (Câu 68)
- goc: true
- cau-hoi: Visibility protected trong Java khác với UML ở điểm nào?
- A: Java còn cho phép truy cập từ mọi lớp nằm cùng package
- B: Java không hỗ trợ visibility protected
- C: Java chỉ cho phép các lớp con ở khác package truy cập
- D: Hai bên giống hệt nhau, không có điểm khác nào
- dap-an: A
- giai-thich: Trong UML, protected chỉ cho lớp đó và lớp con truy cập, còn trong Java protected mở rộng thêm cho mọi lớp nằm trong cùng package.

### Q12
- nguon: OOSD330879_Review.pdf (Câu 69)
- goc: true
- cau-hoi: Quan hệ kế thừa (Generalization) giữa lớp Xe và lớp XeTai trong Class Diagram được vẽ như thế nào?
- A: Đường nét đứt, đầu mũi tên là tam giác rỗng chỉ về lớp con XeTai
- B: Đường nét liền, đầu mũi tên là tam giác rỗng chỉ về lớp cha Xe
- C: Đường nét liền, có hình thoi đặc ở đầu phía lớp Xe
- D: Đường nét đứt, đầu mũi tên hở chỉ về lớp Xe
- dap-an: B
- giai-thich: Quan hệ kế thừa (Generalization) được vẽ bằng đường nét liền có mũi tên tam giác rỗng trỏ từ lớp con (XeTai) về phía lớp cha (Xe).

### Q13
- nguon: OOSD330879_Review.pdf (Câu 70)
- goc: true
- cau-hoi: Lớp ChiTietDonHang không được nhắc tới trong mô tả bài toán (chỉ nói “đơn hàng gồm nhiều sản phẩm với số lượng khác nhau”) nhưng vẫn cần có trong mô hình. Đây là loại lớp nào?
- A: Lớp ẩn (hidden class), thuộc miền bài toán nhưng không được nêu rõ
- B: Lớp trừu tượng, vì không thể khởi tạo đối tượng từ lớp này
- C: Lớp biên (boundary), vì có tương tác trực tiếp với người dùng
- D: Lớp tiện ích, vì chỉ phục vụ cho các phép tính của hệ thống
- dap-an: A
- giai-thich: Lớp ẩn (hidden class) là lớp thuộc miền bài toán và rất cần thiết để lưu dữ liệu nghiệp vụ (như số lượng, đơn giá từng dòng) dù không được nêu tên trực tiếp trong đề bài.

### Q14
- nguon: OOSD330879_Review.pdf (Câu 71)
- goc: true
- cau-hoi: Thuộc tính /tuoi (có dấu “/” đứng trước tên) của lớp NhanVien là loại thuộc tính nào?
- A: Thuộc tính phạm vi lớp (static), dùng chung cho mọi NhanVien
- B: Thuộc tính bất biến (final), không đổi sau khi được gán
- C: Thuộc tính dẫn xuất, được tính từ thuộc tính khác như ngaySinh
- D: Thuộc tính protected, chỉ lớp con của NhanVien truy cập được
- dap-an: C
- giai-thich: Dấu xẹt '/' trước tên thuộc tính trong UML biểu thị thuộc tính dẫn xuất (derived attribute), có giá trị được suy ra hoặc tính toán từ các thuộc tính khác như ngaySinh.

### Q15
- nguon: OOSD330879_Review.pdf (Câu 72)
- goc: true
- cau-hoi: Cho đoạn mã Java của lớp TaiKhoan: class TaiKhoan { static int dem = 0; int id; TaiKhoan() { dem++; id = dem; } } // Trong main: TaiKhoan a = new TaiKhoan(); TaiKhoan b = new TaiKhoan(); TaiKhoan c = new TaiKhoan(); System.out.println(a.id + " " + c.id + " " + TaiKhoan.dem); Kết quả in ra màn hình là gì?
- A: 1 3 3
- B: 1 1 3
- C: 3 3 3
- D: 1 3 0
- dap-an: A
- giai-thich: Biến static dem dùng chung cho cả lớp nên sau 3 lần khởi tạo, a.id = 1, b.id = 2, c.id = 3 và TaiKhoan.dem = 3, in ra '1 3 3'.

### Q16
- nguon: OOSD330879_Review.pdf (Câu 73)
- goc: true
- cau-hoi: Trong UML, nếu một đầu của association không ghi bản số thì hiểu thế nào?
- A: Mặc định bằng 1, theo quy ước chung của UML khi không ghi bản số
- B: Mặc định bằng 0..*, theo quy ước chung của UML khi không ghi bản số
- C: Mặc định bằng 0..1, theo quy ước chung của UML khi không ghi bản số
- D: Chưa quyết định (unspecified); coi mặc nhiên bằng 1 là lỗi mô hình hóa
- dap-an: D
- giai-thich: UML không có bản số mặc định: một đầu association bỏ trống bản số nghĩa là chưa quyết định (unspecified), mặc nhiên coi là 1 là lỗi mô hình hóa phổ biến.

### Q17
- nguon: OOSD330879_Review.pdf (Câu 74)
- goc: true
- cau-hoi: Lớp con kế thừa những thứ nào từ lớp cha?
- A: Chỉ thuộc tính và operation, không kế thừa quan hệ nào
- B: Thuộc tính, operation và cả constructor của lớp cha
- C: Chỉ các đặc tính public, không kế thừa quan hệ và ràng buộc
- D: Thuộc tính, operation, quan hệ (association) và ràng buộc
- dap-an: D
- giai-thich: Trong cây Generalization, lớp con kế thừa đủ 4 thành phần từ lớp cha: thuộc tính, operation, quan hệ (association) và ràng buộc (constraint).

### Q18
- nguon: OOSD330879_Review.pdf (Câu 75)
- goc: true
- cau-hoi: Cặp nào sau đây là ví dụ của Aggregation (không phải Composition)?
- A: Con chuột Mouse và các nút Button của chính nó
- B: Máy tính và các thiết bị ngoại vi gắn vào nó
- C: Đơn hàng và các dòng chi tiết của đơn hàng đó
- D: Cuốn sách và các trang của cuốn sách đó
- dap-an: B
- giai-thich: Thiết bị ngoại vi có thể tháo rời, tồn tại độc lập và gắn sang máy tính khác nên là Aggregation; còn nút chuột, dòng chi tiết đơn hàng và trang sách đều gắn chặt vòng đời (Composition).

### Q19
- nguon: OOSD330879_Review.pdf (Câu 76)
- goc: true
- cau-hoi: Hai đối tượng SanPham có mọi giá trị thuộc tính giống hệt nhau. Khẳng định nào là ĐÚNG?
- A: Vẫn là hai đối tượng khác nhau vì có định danh (identity) khác nhau
- B: Là cùng một đối tượng vì mọi giá trị thuộc tính đều bằng nhau
- C: Là cùng một đối tượng vì chúng thuộc cùng một lớp
- D: Là hai lớp khác nhau vì chúng có hai định danh khác nhau
- dap-an: A
- giai-thich: Mỗi đối tượng có một định danh (identity) duy nhất trong không gian và thời gian nên hai đối tượng dù giống hệt giá trị thuộc tính vẫn là hai đối tượng khác nhau.

### Q20
- nguon: OOSD330879_Review.pdf (Câu 77)
- goc: true
- cau-hoi: Vì sao đa hình (polymorphism) quan trọng trong thiết kế hướng đối tượng?
- A: Cho phép viết mã làm việc với lớp cha mà không cần biết đối tượng thật thuộc lớp con nào
- B: Giúp lớp con không bao giờ phải ghi đè bất kỳ operation nào của lớp cha trong hệ thống
- C: Giúp mọi đối tượng trong toàn hệ thống cùng dùng chung duy nhất một cách cài đặt có sẵn
- D: Giúp ẩn hoàn toàn các thuộc tính private của lớp cha khỏi mọi lớp con kế thừa nó
- dap-an: A
- giai-thich: Đa hình cho phép mã nguồn làm việc qua kiểu lớp cha mà không cần biết đối tượng thực tế thuộc lớp con nào, giúp mở rộng thêm lớp con mới mà không phải sửa mã cũ.

### Q21
- nguon: OOSD330879_Review.pdf (Câu 78)
- goc: true
- cau-hoi: Thuộc tính emailAddress [0..1] : String có nghĩa là gì?
- A: Mảng cố định gồm đúng một String
- B: Tập hợp từ 0 đến 1 phần tử có thể lặp lại nhiều lần
- C: Có thể chứa một String hoặc không có giá trị (null)
- D: Bắt buộc phải có đúng một String
- dap-an: C
- giai-thich: Bản số [0..1] trên thuộc tính thể hiện tính tùy chọn (optional): thuộc tính có thể chứa đúng một giá trị String hoặc không có giá trị (null).

### Q22
- nguon: OOSD330879_Review.pdf (Câu 79)
- goc: true
- cau-hoi: Với emailAddress [0..1] : String, phân biệt chuỗi rỗng và null thế nào?
- A: Chuỗi rỗng: chưa hỏi nên hệ thống chưa biết; null: đã hỏi và người dùng không có email
- B: Hai trường hợp này luôn mang đúng một ý nghĩa như nhau
- C: Chuỗi rỗng là lỗi mô hình hóa, null mới là giá trị hợp lệ
- D: Chuỗi rỗng: đã hỏi và người dùng không có email; null: chưa hỏi nên hệ thống chưa biết
- dap-an: D
- giai-thich: Chuỗi rỗng "" biểu thị đã hỏi và xác nhận người dùng không có email, còn null biểu thị chưa hỏi nên hệ thống chưa biết họ có email hay không.

### Q23
- nguon: OOSD330879_Review.pdf (Câu 80)
- goc: true
- cau-hoi: Vẽ Object Diagram giúp kiểm tra điều gì đối với một Class Diagram?
- A: Giúp sinh mã nguồn tự động từ Class Diagram của hệ thống ngay trong giai đoạn thiết kế
- B: Giúp đo hiệu năng của các lớp khi hệ thống đang được chạy thật ở môi trường vận hành
- C: Nếu không vẽ được ví dụ cụ thể hợp lệ từ Class Diagram thì sơ đồ lớp đó có vấn đề
- D: Giúp thay thế hoàn toàn Use Case Diagram trong giai đoạn phân tích yêu cầu của hệ thống
- dap-an: C
- giai-thich: Object Diagram chụp một ví dụ cụ thể từ Class Diagram; nếu không vẽ nổi một Object Diagram hợp lệ thỏa mãn các ràng buộc thì chính Class Diagram đang có lỗi.

### Q24
- nguon: OOSD330879_Review.pdf (Câu 81)
- goc: true
- cau-hoi: Trong kỹ thuật phân tích danh từ/động từ, động từ trong văn bản thường chỉ ra điều gì?
- A: Các actor tương tác với hệ thống
- B: Các lớp trong mô hình lớp
- C: Quan hệ kế thừa giữa các lớp
- D: Trách nhiệm hoặc operation của lớp
- dap-an: D
- giai-thich: Trong kỹ thuật Noun/Verb Analysis, danh từ gợi ý lớp hoặc thuộc tính, còn động từ và cụm động từ chỉ ra trách nhiệm hoặc operation của lớp.

### Q25
- nguon: OOSD330879_Review.pdf (Câu 82)
- goc: true
- cau-hoi: Trách nhiệm nào sau đây KHÔNG phù hợp với lớp GioHang (giỏ hàng)?
- A: Kiểm tra thẻ tín dụng và nhận thanh toán
- B: Thêm một mặt hàng mới vào giỏ hàng
- C: Xóa một mặt hàng ra khỏi giỏ hàng
- D: Tính tổng số mặt hàng đang có trong giỏ
- dap-an: A
- giai-thich: Kiểm tra thẻ tín dụng và nhận thanh toán không thuộc ý đồ duy trì giỏ hàng (vi phạm High Cohesion) nên phải giao cho lớp khác như CreditCardCompany hoặc Checkout.

### Q26
- nguon: OOSD330879_Review.pdf (Câu 83)
- goc: true
- cau-hoi: Cho đoạn mã Java về các hình hình học: abstract class HinhHoc { abstract double dienTich(); String moTa() { return "Hinh co dien tich " + dienTich(); } } class HinhChuNhat extends HinhHoc { protected double dai, rong; HinhChuNhat(double d, double r) { dai = d; rong = r; } double dienTich() { return dai * rong; } } class HinhVuong extends HinhChuNhat { HinhVuong(double canh) { super(canh, canh); } String moTa() { return "Vuong, " + super.moTa(); } } // đoạn chạy trong main HinhHoc h = new HinhVuong(3); System.out.println(h.moTa()); Kết quả in ra màn hình là gì?
- A: Hinh co dien tich 9.0
- B: Vuong, Hinh co dien tich 9.0
- C: Vuong, Hinh co dien tich 0.0
- D: Lỗi biên dịch vì không thể khai báo biến có kiểu là lớp trừu tượng HinhHoc
- dap-an: B
- giai-thich: Nhờ đa hình, h.moTa() gọi HinhVuong.moTa(), nối 'Vuong, ' với super.moTa() (trong HinhHoc) gọi dienTich() của HinhChuNhat trả về 3 * 3 = 9.0, kết quả là 'Vuong, Hinh co dien tich 9.0'.

### Q27
- nguon: OOSD330879_Review.pdf (Câu 84)
- goc: true
- cau-hoi: Lợi ích của navigability một chiều từ Order tới Product (Product không giữ link tới Order) là gì?
- A: Tăng coupling để hai lớp luôn biết rõ về nhau trong mọi trường hợp
- B: Giúp truy vấn ngược từ Product sang Order nhanh hơn rất nhiều
- C: Bắt buộc cả hai lớp phải cùng thay đổi mỗi khi một lớp thay đổi
- D: Giảm coupling: Product độc lập hơn và dễ tái sử dụng ở các module khác
- dap-an: D
- giai-thich: Navigability một chiều Order -> Product giúp Product không phải giữ tham chiếu về Order, từ đó giảm coupling và dễ tái sử dụng Product ở các module khác.

### Q28
- nguon: OOSD330879_Review.pdf (Câu 85)
- goc: true
- cau-hoi: Lớp trừu tượng (abstract class) có đặc điểm nào?
- A: Có thể khởi tạo đối tượng và mọi operation của nó đều đã được cài đặt
- B: Không được phép có lớp con kế thừa vì nó chỉ dùng làm lớp cuối
- C: Có ít nhất một operation trừu tượng nên không thể khởi tạo đối tượng từ nó
- D: Chỉ chứa các thuộc tính, không chứa bất kỳ operation nào cả
- dap-an: C
- giai-thich: Lớp trừu tượng (abstract class) có ít nhất một operation trừu tượng chưa cài đặt nên không đầy đủ và không thể khởi tạo trực tiếp đối tượng từ nó.

### Q29
- nguon: OOSD330879_Review.pdf (Câu 86)
- goc: true
- cau-hoi: Identity (định danh) của một đối tượng là gì?
- A: Tập các giá trị thuộc tính của đối tượng tại một thời điểm nhất định
- B: Tập các hàm mà đối tượng có thể thực hiện khi nhận được thông điệp
- C: Sự tồn tại duy nhất của đối tượng, làm nó khác mọi đối tượng khác
- D: Tên của lớp mà đối tượng đó thuộc về trong mô hình lớp
- dap-an: C
- giai-thich: Identity (định danh) là sự tồn tại duy nhất của đối tượng trong không gian và thời gian, giúp phân biệt nó với mọi đối tượng khác.

### Q30
- nguon: OOSD330879_Review.pdf (Câu 87)
- goc: true
- cau-hoi: Lớp phân tích (analysis class) là lớp như thế nào?
- A: Lớp kỹ thuật như DatabaseConnection, phục vụ việc kết nối với cơ sở dữ liệu
- B: Biểu diễn một trừu tượng rõ nét trong miền bài toán, ánh xạ được sang khái niệm nghiệp vụ
- C: Lớp giao diện như ManHinhDangNhap, dùng để hiển thị thông tin cho người dùng
- D: Lớp tiện ích như JsonParser, dùng để đọc và ghi các tệp dữ liệu
- dap-an: B
- giai-thich: Lớp phân tích phải là một trừu tượng hóa rõ nét thuộc miền bài toán và ánh xạ trực tiếp sang khái niệm nghiệp vụ thực tế, loại bỏ mọi lớp kỹ thuật hay giao diện.

### Q31
- nguon: OOSD330879_Review.pdf (Câu 88)
- goc: true
- cau-hoi: Cho mô tả: “Mỗi sinh viên có một họ tên và một ngày sinh; sinh viên đăng ký nhiều lớp học phần.” Khi phân tích danh từ để tìm lớp, danh từ “ngày sinh” nên được xử lý thế nào?
- A: Là một lớp NgaySinh riêng vì mọi danh từ đều trở thành lớp
- B: Là thuộc tính của lớp SinhVien, không phải một lớp riêng
- C: Là một actor của hệ thống vì có liên quan đến sinh viên
- D: Là phương thức tính ngày sinh của lớp LopHocPhan
- dap-an: B
- giai-thich: Danh từ 'ngày sinh' chỉ là một giá trị dữ liệu thuộc về SinhVien và không có hành vi riêng đáng kể nên được mô hình hóa làm thuộc tính chứ không tách thành lớp.

### Q32
- nguon: OOSD330879_Review.pdf (Câu 89)
- goc: true
- cau-hoi: Trên Object Diagram, ký hiệu “dh1 : DonHang” biểu diễn điều gì?
- A: Một lớp có tên dh1, kế thừa từ lớp DonHang
- B: Một thuộc tính tên dh1 có kiểu DonHang của một lớp
- C: Một liên kết giữa hai lớp có tên dh1 và DonHang
- D: Một đối tượng có tên dh1, là thể hiện của lớp DonHang
- dap-an: D
- giai-thich: Trong ký hiệu UML của đối tượng, dạng 'tênĐốiTượng : TênLớp' (gạch chân) đọc là đối tượng dh1 là một thể hiện (instance) của lớp DonHang.

### Q33
- nguon: OOSD330879_Review.pdf (Câu 90)
- goc: true
- cau-hoi: Trong ký hiệu lớp của UML, dấu “-” đặt trước tên thuộc tính biểu thị phạm vi truy cập nào?
- A: public
- B: protected
- C: package
- D: private
- dap-an: D
- giai-thich: Trong 4 mức visibility của UML: '+' là public, '-' là private, '#' là protected và '~' là package.

### Q34
- nguon: OOSD330879_Review.pdf (Câu 91)
- goc: true
- cau-hoi: Trên sơ đồ UML, thuộc tính hoặc operation được gạch chân có nghĩa là gì?
- A: Chỉ có thể được truy cập từ các lớp con
- B: Có phạm vi lớp (static), dùng chung cho mọi đối tượng
- C: Là thuộc tính hoặc operation ở chế độ private
- D: Là thuộc tính dẫn xuất, được tính từ thuộc tính khác
- dap-an: B
- giai-thich: Trong Class Diagram UML, gạch chân tên thuộc tính hoặc operation biểu thị phạm vi lớp (class scope / static), dùng chung cho toàn bộ lớp thay vì từng thể hiện.

### Q35
- nguon: OOSD330879_Review.pdf (Câu 92)
- goc: true
- cau-hoi: Bốn thành phần có thể có của một association là gì?
- A: Tên lớp, thuộc tính, operation, visibility của hai lớp tham gia quan hệ
- B: Actor, use case, quan hệ include, quan hệ extend của hai use case
- C: Tên quan hệ, tên vai trò, bản số (multiplicity), tính khả hướng (navigability)
- D: Tên quan hệ, tên vai trò, constructor, signature của lớp tham gia
- dap-an: C
- giai-thich: Một Association trong UML có thể gồm 4 thành phần: tên quan hệ (association name), tên vai trò (role name), bản số (multiplicity) và tính khả hướng (navigability).

### Q36
- nguon: OOSD330879_Review.pdf (Câu 93)
- goc: true
- cau-hoi: Ba đặc trưng cơ bản của một đối tượng (object) là gì?
- A: Class, Interface, Package
- B: Identity, State, Behavior
- C: Input, Process, Output
- D: Model, View, Controller
- dap-an: B
- giai-thich: Mọi đối tượng đều có 3 đặc trưng cốt lõi là Identity (định danh), State (trạng thái) và Behavior (hành vi).

### Q37
- nguon: OOSD330879_Review.pdf (Câu 94)
- goc: true
- cau-hoi: Mức kết nối (coupling) giữa các lớp thấp khi nào?
- A: Một lớp nắm quyền điều khiển hầu hết các lớp còn lại trong hệ thống
- B: Mọi lớp đều có quan hệ trực tiếp với tất cả các lớp khác trong hệ thống
- C: Một lớp duy nhất gánh gần như toàn bộ trách nhiệm của cả hệ thống
- D: Mỗi lớp chỉ liên quan tới ít lớp khác và trách nhiệm được chia đều giữa các lớp
- dap-an: D
- giai-thich: Mức kết nối (coupling) đo bằng số lớp khác mà một lớp liên hệ tới; coupling thấp đạt được khi mỗi lớp liên kết ít lớp và trách nhiệm được phân bổ đều.

### Q38
- nguon: OOSD330879_Review.pdf (Câu 95)
- goc: true
- cau-hoi: Cho đoạn mã Java tính phí vận chuyển của ShopVN: abstract class PhiVanChuyen { abstract double tinh(double kg); } class PhiCoBan extends PhiVanChuyen { double donGia; PhiCoBan(double donGia) { this.donGia = donGia; } double tinh(double kg) { return kg * donGia; } } class PhiHoaToc extends PhiCoBan { PhiHoaToc(double donGia) { super(donGia); } double tinh(double kg) { return super.tinh(kg) * 2; } } // Trong main: PhiVanChuyen p = new PhiHoaToc(10); System.out.println(p.tinh(3)); Kết quả in ra màn hình là gì?
- A: 60.0
- B: 30.0
- C: 6.0
- D: Lỗi biên dịch vì PhiVanChuyen là lớp trừu tượng
- dap-an: A
- giai-thich: Biến kiểu cha PhiVanChuyen trỏ tới đối tượng PhiHoaToc(10); khi gọi p.tinh(3), đa hình chạy PhiHoaToc.tinh(3) = super.tinh(3) * 2 = (3 * 10) * 2 = 60.0.

### Q39
- nguon: OOSD330879_Review.pdf (Câu 96)
- goc: true
- cau-hoi: Trên sơ đồ UML, tên lớp HinhHoc được in nghiêng. Điều này có ý nghĩa gì?
- A: HinhHoc là lớp có phạm vi static, dùng chung cho cả hệ thống
- B: HinhHoc là lớp chỉ truy cập được từ các lớp trong cùng gói
- C: HinhHoc là lớp trừu tượng (abstract), không tạo đối tượng trực tiếp từ nó được
- D: HinhHoc là lớp đã tạm ngưng sử dụng ở các phiên bản sau
- dap-an: C
- giai-thich: Trong UML, chữ in nghiêng ở tên lớp (hoặc tên operation) ký hiệu lớp trừu tượng (abstract class), không thể khởi tạo đối tượng trực tiếp.

### Q40
- nguon: OOSD330879_Review.pdf (Câu 97)
- goc: true
- cau-hoi: Aggregation (thu nạp) được vẽ trên Class Diagram bằng ký hiệu nào?
- A: Đường liền có hình thoi đặc ở đầu phía lớp toàn thể
- B: Đường nét đứt có mũi tên hở chỉ về phía lớp được dùng
- C: Đường liền có mũi tên tam giác rỗng chỉ về phía lớp cha
- D: Đường liền có hình thoi rỗng ở đầu phía lớp toàn thể
- dap-an: D
- giai-thich: Quan hệ thu nạp (Aggregation) được vẽ bằng đường liền nét có hình thoi rỗng đặt ở đầu phía lớp toàn thể.

### Q41
- nguon: OOSD330879_Review.pdf (Câu 98)
- goc: true
- cau-hoi: Một lớp có tên QuanLyDonHangVaKhoVaThanhToan đáng ngờ vì lý do nào?
- A: Liên từ “Va” gợi ý lớp ôm nhiều trách nhiệm không liên quan, nên tách thành các lớp nhỏ
- B: Tên lớp quá dài nên vi phạm quy tắc đặt tên, chỉ cần rút gọn tên lại là đủ
- C: Tên lớp viết liền không có dấu cách nên vi phạm quy tắc đặt tên trong UML
- D: Tên lớp có chữ tiếng Việt không dấu nên không thể sử dụng được trong UML
- dap-an: A
- giai-thich: Tên lớp chứa liên từ 'Va' nối nhiều lĩnh vực khác nhau là dấu hiệu của lớp ôm đồm nhiều trách nhiệm kém kết dính (lớp toàn năng), cần tách thành các lớp riêng.

### Q42
- nguon: OOSD330879_Review.pdf (Câu 99)
- goc: true
- cau-hoi: Cho đoạn mã Java sau: class Xe { private DongCo dongCo = new DongCo(); private List<BanhXe> dsBanh; public Xe(List<BanhXe> dsBanh) { this.dsBanh = dsBanh; } } Quan hệ nào trong Class Diagram phù hợp nhất với đoạn mã trên?
- A: Xe với DongCo là composition; Xe với BanhXe là aggregation
- B: Xe với DongCo là aggregation; Xe với BanhXe là composition
- C: Xe với DongCo và Xe với BanhXe đều là composition
- D: Xe với DongCo và Xe với BanhXe đều là generalization
- dap-an: A
- giai-thich: Xe tự khởi tạo new DongCo() bên trong (toàn thể kiểm soát vòng đời -> Composition), còn dsBanh được truyền từ ngoài qua constructor (vòng đời độc lập -> Aggregation).

### Q43
- nguon: OOSD330879_Review.pdf (Câu 100)
- goc: true
- cau-hoi: Đóng gói (encapsulation) nghĩa là gì?
- A: Cho mọi lớp truy cập tự do vào dữ liệu bên trong đối tượng bất cứ khi nào cần dùng
- B: Gom dữ liệu và hàm vào một chỗ, giấu dữ liệu bên trong, chỉ tương tác qua hàm được phép
- C: Tạo thêm nhiều bản sao của cùng một đối tượng để dùng lại ở nhiều nơi trong hệ thống
- D: Cho phép lớp con kế thừa mọi thứ từ lớp cha mà không cần khai báo thêm gì cả
- dap-an: B
- giai-thich: Đóng gói (encapsulation) là gom dữ liệu và hàm vào cùng một đối tượng, che giấu dữ liệu bên trong và chỉ cho bên ngoài tương tác thông qua các hàm được phép.

### Q44
- nguon: vận dụng slide 6C03-D1, tr. 48–49
- goc: false
- cau-hoi: Trong giai đoạn phân tích ShopVN bằng kỹ thuật Noun/Verb Analysis, danh sách danh từ rút ra gồm: SanPham, ManHinhGioHang, viecThanhToan, heThong, ngayDatHang. Áp dụng bộ tiêu chí lọc ứng viên lớp phân tích, danh từ nào NÊN được giữ lại làm lớp phân tích?
- A: SanPham (có dữ liệu, hành vi riêng và ánh xạ trực tiếp sang khái niệm miền bài toán)
- B: ManHinhGioHang (vì người dùng tương tác trực tiếp với màn hình này)
- C: viecThanhToan (vì đây là hoạt động quan trọng nhất của hệ thống bán hàng)
- D: ngayDatHang (vì hệ thống cần lưu thời điểm khách hàng đặt đơn)
- dap-an: A
- giai-thich: SanPham thỏa đủ 3 tiêu chí lớp phân tích; còn ManHinhGioHang là chi tiết giao diện, viecThanhToan là thao tác/trách nhiệm, heThong quá mơ hồ và ngayDatHang chỉ là thuộc tính.

### Q45
- nguon: vận dụng slide 6C03-D1, tr. 42
- goc: false
- cau-hoi: Khi rà soát mô hình lớp phân tích, nhóm thiết kế phát hiện hàng chục lớp nhỏ chỉ có đúng một operation là doIt() (như TinhThue, GuiEmail, KiemTraTonKho) và một lớp tên ShopVNSystemController ôm hơn 15 trách nhiệm. Hai dấu hiệu xấu này lần lượt là gì?
- A: Lớp ẩn (hidden class) và lớp trừu tượng (abstract class)
- B: Functoid (hàm thủ tục đội lốt lớp) và lớp “toàn năng” (God class)
- C: Lớp tiện ích (utility class) và lớp quan hệ (association class)
- D: Lớp dẫn xuất (derived class) và lớp biên (boundary class)
- dap-an: B
- giai-thich: Lớp chỉ bọc một hàm doIt() là bẫy Functoid (tư duy phân rã chức năng), còn lớp có tên chứa System/Controller ôm quá nhiều trách nhiệm là lớp “toàn năng” cần tách nhỏ.

### Q46
- nguon: vận dụng slide 7C03-D1, tr. 25
- goc: false
- cau-hoi: Lớp BankAccount có thuộc tính accountNumber (instance scope), thuộc tính gạch chân _count_ (class scope) và operation gạch chân _getCount()_ (class scope). Khẳng định nào sau đây là ĐÚNG theo quy tắc truy cập phạm vi?
- A: _getCount()_ truy cập trực tiếp được cả _count_ lẫn accountNumber mà không cần tham chiếu đối tượng
- B: Operation ở instance scope không thể truy cập _count_ vì _count_ thuộc phạm vi lớp
- C: _getCount()_ chỉ truy cập trực tiếp được đặc tính class scope (_count_), KHÔNG truy cập trực tiếp được accountNumber
- D: Cả accountNumber và _count_ đều dùng chung một vùng nhớ duy nhất cho mọi đối tượng BankAccount
- dap-an: C
- giai-thich: Theo bảng Access Rules, operation phạm vi lớp (static) chỉ truy cập được đặc tính class scope và không truy cập trực tiếp được đặc tính instance scope vì không gắn với đối tượng cụ thể nào.

### Q47
- nguon: vận dụng slide 7C03-D1, tr. 41–42
- goc: false
- cau-hoi: Trên Class Diagram, lớp NhanVien có quan hệ phản thân (Reflexive Association) với chính nó: đầu vai trò quanLy ghi bản số 0..1, đầu vai trò capDuoi ghi bản số 0..*. Cách đọc ĐÚNG quy tắc nghiệp vụ từ sơ đồ này là gì?
- A: Mọi nhân viên bắt buộc có đúng 1 quản lý trực tiếp và quản lý ít nhất 1 cấp dưới
- B: Một nhân viên có tối đa 1 quản lý trực tiếp (hoặc không có, như giám đốc) và có thể quản lý 0 hoặc nhiều cấp dưới
- C: Một nhân viên có thể có nhiều quản lý trực tiếp cùng lúc, nhưng mỗi quản lý chỉ có tối đa 1 cấp dưới
- D: Quan hệ phản thân là lỗi mô hình hóa vì một lớp không được phép liên kết với chính nó
- dap-an: B
- giai-thich: Quan hệ phản thân hợp lệ cho cây tổ chức: bản số 0..1 ở đầu quanLy nghĩa là mỗi nhân viên có 0 hoặc 1 sếp, còn 0..* ở đầu capDuoi nghĩa là có thể quản lý từ 0 đến nhiều nhân viên.

### Q48
- nguon: vận dụng slide 7C03-D1, tr. 51–53
- goc: false
- cau-hoi: Trong ShopVN, một DonHang (DH01) có thể mua cùng một SanPham (Máy in) trên 2 dòng khác nhau (1 dòng giá gốc, 1 dòng giá giảm lỗi vỏ). Vì sao KHÔNG dùng Association Class mà phải dùng Reification tạo lớp trung gian ChiTietDonHang?
- A: Vì Association Class không được phép chứa thuộc tính như soLuong hay donGia
- B: Vì thể hiện của Association Class định danh theo cặp [ID_DonHang + ID_SanPham] nên tối đa chỉ có 1 liên kết giữa DH01 và Máy in; Reification cấp ID riêng để lưu nhiều dòng
- C: Vì Association Class chỉ dùng được cho quan hệ 1–1, không dùng được cho quan hệ N–N
- D: Vì ngôn ngữ Java không hỗ trợ tạo quan hệ 1–N từ DonHang sang ChiTietDonHang
- dap-an: B
- giai-thich: Association Class không có ID riêng mà định danh bằng cặp [ID_A + ID_B], nên khi nghiệp vụ cho phép hai đối tượng liên kết nhiều lần phải dùng Reification tách thành lớp trung gian có ID riêng.

### Q49
- nguon: vận dụng slide 7C03-D1, tr. 55
- goc: false
- cau-hoi: Trong ShopVN, lớp HoaDonService không khai báo thuộc tính kiểu MayIn mà chỉ nhận một đối tượng MayIn làm tham số trong phương thức inHoaDon(MayIn m) để in tạm thời rồi thôi. Quan hệ đúng nhất trên Class Diagram giữa HoaDonService và MayIn là gì?
- A: Dependency — đường nét đứt, đầu mũi tên hở từ HoaDonService trỏ về MayIn (Supplier)
- B: Composition — đường nét liền, hình thoi đặc đặt ở phía HoaDonService nối tới MayIn
- C: Aggregation — đường nét liền, hình thoi rỗng đặt ở phía MayIn nối tới HoaDonService
- D: Generalization — đường nét liền, mũi tên tam giác rỗng từ HoaDonService trỏ về MayIn
- dap-an: A
- giai-thich: Khi lớp A chỉ dùng tạm lớp B qua tham số phương thức hoặc biến cục bộ mà không giữ tham chiếu dài hạn, quan hệ phù hợp nhất là Dependency (nét đứt, mũi tên hở trỏ về Supplier).

### Q50
- nguon: vận dụng slide 8C03-D1, tr. 29
- goc: false
- cau-hoi: Khi kiểm tra một Class Diagram có dùng quan hệ Composition/Aggregation, nhóm phát hiện thiết kế vẽ: A chứa B, B chứa C, và C lại chứa A (tạo thành chu trình). Thiết kế này vi phạm tính chất nào của quan hệ Toàn thể – Bộ phận (Whole-Part)?
- A: Tính bắc cầu (Transitivity) — vì C không thể là bộ phận của A
- B: Tính phi đối xứng (Asymmetry) — một đối tượng không bao giờ có thể là bộ phận của chính nó (trực tiếp hay gián tiếp)
- C: Nguyên tắc thay thế (Substitution Principle) — vì A không kế thừa từ C
- D: Tính đóng gói (Encapsulation) — vì các thuộc tính của B bị lộ ra ngoài A
- dap-an: B
- giai-thich: Quan hệ Whole-Part (Aggregation và Composition) có tính phi đối xứng (Asymmetry): cấm mọi chu trình vì một đối tượng không thể là bộ phận của chính nó dù trực tiếp hay gián tiếp.
