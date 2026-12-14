# Chương 04: Mô hình hóa hành vi — Sequence Diagram

> Tổng số câu: **15** (Câu gốc Review PDF: 0 · Tự soạn vận dụng slide: 15)

### Q1
- nguon: vận dụng slide 9C04-D1, tr. 5-6
- goc: false
- cau-hoi: Trong nhóm lược đồ tương tác (Interaction Diagrams) của UML, khi cần mô tả chi tiết thứ tự thời gian của các thông điệp kèm nhánh điều kiện và vòng lặp cho một ca sử dụng, loại lược đồ nào phù hợp nhất?
- A: Sequence Diagram (Lược đồ tuần tự)
- B: Communication Diagram (Lược đồ giao tiếp)
- C: Timing Diagram (Lược đồ thời gian)
- D: Class Diagram (Lược đồ lớp)
- dap-an: A
- giai-thich: Sequence Diagram nhấn mạnh thứ tự thời gian tuyến tính của các thông điệp và hỗ trợ rõ nhánh điều kiện, vòng lặp; Communication tập trung quan hệ cấu trúc, Timing dành cho hệ thống thời gian thực.

### Q2
- nguon: vận dụng slide 9C04-D1, tr. 11-12
- goc: false
- cau-hoi: Khung bao quanh toàn bộ Sequence Diagram (Frame) có nhãn ở góc trên trái viết đúng chuẩn UML cho kịch bản Thanh toán là gì?
- A: seq ThanhToan
- B: sd ThanhToan
- C: uc ThanhToan
- D: ref ThanhToan
- dap-an: B
- giai-thich: Nhãn Frame của Sequence Diagram tuân theo cú pháp `sd TênDiagram` (viết tắt của sequence diagram) nhằm xác định phạm vi và tên tương tác.

### Q3
- nguon: vận dụng slide 9C04-D1, tr. 14, 16
- goc: false
- cau-hoi: Trong một tương tác chuyển khoản, hệ thống cần phân biệt hai tài khoản khác nhau cùng thuộc lớp `Account` (tài khoản nguồn và tài khoản đích) và một dịch vụ ẩn danh thuộc lớp `TransferService`. Cách đặt nhãn Lifeline nào đúng chuẩn UML?
- A: Gộp cả hai tài khoản vào một lifeline `Account` và vẽ `:TransferService`
- B: Vẽ hai lifeline `fromAcc:Account` và `toAcc:Account`, cùng một lifeline `:TransferService`
- C: Chỉ ghi tên lớp `Account` cho cả hai và `TransferService` không có dấu hai chấm
- D: Dùng ký hiệu hình người (Actor) cho `fromAcc:Account` và hình chữ nhật cho khách hàng
- dap-an: B
- giai-thich: Mỗi thực thể riêng biệt cần một lifeline riêng với cú pháp `objectName:ClassName`, còn đối tượng ẩn danh chỉ biết lớp ghi là `:ClassName`.

### Q4
- nguon: vận dụng slide 9C04-D1, tr. 18-19
- goc: false
- cau-hoi: Trên Sequence Diagram, thanh hình chữ nhật hẹp nằm chồng lên đường nét đứt của Lifeline (Activation Bar) biểu diễn điều gì?
- A: Khoảng thời gian đối tượng bị hủy và giải phóng khỏi bộ nhớ
- B: Khoảng thời gian đối tượng đang thực sự thực thi xử lý thông điệp hoặc chờ kết quả từ lời gọi đồng bộ
- C: Số lượng thuộc tính private mà đối tượng đang lưu giữ trong lớp
- D: Tập hợp các phương thức static có thể gọi mà không cần tạo đối tượng
- dap-an: B
- giai-thich: Activation Bar bắt đầu khi đối tượng nhận thông điệp, kéo dài trong lúc xử lý hoặc chờ lời gọi đồng bộ (tạo activation bar lồng nhau), và kết thúc khi trả kết quả.

### Q5
- nguon: vận dụng slide 9C04-D1, tr. 22
- goc: false
- cau-hoi: Khi `OrderService` hoàn tất lưu đơn hàng và đẩy sự kiện gửi email xác nhận vào hàng đợi RabbitMQ mà KHÔNG cần chờ email gửi xong mới phản hồi cho khách, thông điệp gửi sang `EmailQueue` nên dùng loại mũi tên nào?
- A: Synchronous message — nét liền, đầu mũi tên đặc tô kín
- B: Asynchronous message — nét liền, đầu mũi tên mở
- C: Return message — nét đứt, đầu mũi tên mở
- D: Destroy message — nét liền kết thúc bằng dấu X
- dap-an: B
- giai-thich: Asynchronous message (đầu mũi tên mở) cho phép sender gửi thông điệp rồi tiếp tục chạy ngay mà không chờ receiver, phù hợp với message queue và tác vụ nền.

### Q6
- nguon: vận dụng slide 9C04-D1, tr. 22, 47
- goc: false
- cau-hoi: Trong kịch bản Đăng nhập, `authService` gọi đồng bộ `findByUsername(username)` sang `userRepo`, nhận lại đối tượng `User`, rồi tự kiểm tra mật khẩu bằng `checkPassword(inputPwd, storedHash)`. Nhận định nào sau đây ĐÚNG?
- A: Lệnh `userRepo` trả về `User` dùng mũi tên nét đứt mở (Return message), còn `checkPassword(...)` là Self-message quay lại chính lifeline `authService`
- B: Cả `findByUsername` và `User` trả về đều phải dùng mũi tên nét đứt có đầu đặc
- C: Vì `checkPassword` là hàm nội bộ nên không được phép vẽ trên Sequence Diagram
- D: Sau khi nhận `findByUsername`, activation bar của `authService` phải kết thúc ngay trước khi `userRepo` trả kết quả
- dap-an: A
- giai-thich: Return message dùng mũi tên nét đứt mở để trả kết quả và kết thúc activation bar của receiver; lời gọi phương thức nội bộ trên cùng đối tượng là self-message.

### Q7
- nguon: vận dụng slide 9C04-D1, tr. 22
- goc: false
- cau-hoi: Trong quá trình thanh toán, `CheckoutService` khởi tạo một đối tượng tạm `session:PaymentSession` và giải phóng nó ngay sau khi giao dịch kết thúc. Ký hiệu UML nào diễn tả đúng hai thao tác tạo và hủy này?
- A: Mũi tên Create trỏ vào giữa đường nét đứt lifeline; hủy đối tượng bằng mũi tên nét đứt quay ngược lại
- B: Mũi tên Create trỏ thẳng vào hộp tên lifeline của `session:PaymentSession`; kết thúc lifeline bằng dấu `X` tại điểm Destroy
- C: Vẽ hộp tên `session:PaymentSession` ở hàng trên cùng như mọi đối tượng có sẵn và xóa tên khi hủy
- D: Bọc cả hai thao tác trong Combined Fragment `neg` để đánh dấu đối tượng tạm
- dap-an: B
- giai-thich: Thông điệp Create (`<<create>>`) trỏ thẳng tới hộp đầu lifeline (hộp đặt thấp hơn tại thời điểm tạo), còn Destroy kết thúc lifeline bằng dấu `X` lớn.

### Q8
- nguon: vận dụng slide 9C04-D1, tr. 24, 51-52
- goc: false
- cau-hoi: Theo nguyên tắc đặt tên thông điệp (Message) trong Sequence Diagram để dễ chuyển thành code, cách đặt tên nào sau đây là TỐT NHẤT?
- A: Xử lý đơn hàng
- B: Gửi dữ liệu sang service
- C: placeOrder(cart, userId)
- D: Bước 1: Tạo đơn
- dap-an: C
- giai-thich: Tên message nên là tên phương thức thực tế viết theo `camelCase` kèm tham số rõ nghĩa (như `placeOrder(cart, userId)`), tránh cụm từ chung chung mơ hồ.

### Q9
- nguon: vận dụng slide 9C04-D1, tr. 28, 30, 52
- goc: false
- cau-hoi: Trong kịch bản Đăng nhập: (1) Nếu mật khẩu đúng thì tạo JWT và chuyển trang chủ, ngược lại thì báo lỗi; (2) Trong nhánh báo lỗi, nếu `failCount >= 3` thì khóa nút đăng nhập 5 phút (không có nhánh ngược lại). Nên dùng cặp Combined Fragment nào cho (1) và (2)?
- A: (1) dùng `opt`, (2) dùng `alt`
- B: (1) dùng `alt` với `[else]`, (2) dùng `opt` lồng bên trong nhánh `[else]`
- C: Cả (1) và (2) đều phải dùng `loop`
- D: (1) dùng `par`, (2) dùng `break`
- dap-an: B
- giai-thich: `alt` mô tả các nhánh loại trừ nhau (tương đương `if-else`), còn `opt` chỉ có một nhánh duy nhất (tương đương `if` không `else`) được bỏ qua khi điều kiện sai.

### Q10
- nguon: vận dụng slide 9C04-D1, tr. 32
- goc: false
- cau-hoi: Khi `OrderService` duyệt qua từng sản phẩm trong giỏ hàng để gọi `inventoryRepo.checkStock(item)` ít nhất 1 lần và tối đa 50 lần, Combined Fragment nào cùng guard condition là chính xác?
- A: `loop` với guard `[1, 50]` hoặc `[for each item in cart]`
- B: `opt` với guard `[item <= 50]`
- C: `par` với guard `[1..50]`
- D: `critical` với guard `[for each item]`
- dap-an: A
- giai-thich: Combined Fragment `loop` biểu diễn tương tác lặp lại (như `for`/`while`), hỗ trợ guard condition dạng biểu thức điều kiện hoặc cặp `[min, max]`.

### Q11
- nguon: vận dụng slide 9C04-D1, tr. 34, 36
- goc: false
- cau-hoi: Hệ thống bán hàng flash sale có hai yêu cầu: (1) Sau khi thanh toán xong, vừa gửi SMS vừa cập nhật điểm thưởng đồng thời không cần thứ tự; (2) Bước kiểm tra tồn kho rồi trừ số lượng phải thực hiện nguyên tử để tránh hai người mua cùng sản phẩm cuối (Race Condition). Cặp Combined Fragment tương ứng là gì?
- A: (1) `alt`, (2) `opt`
- B: (1) `par`, (2) `critical`
- C: (1) `loop`, (2) `neg`
- D: (1) `ref`, (2) `break`
- dap-an: B
- giai-thich: `par` diễn tả các nhánh thực thi song song không ràng buộc thứ tự xen kẽ, còn `critical` (Critical Region) bảo đảm chuỗi thông điệp chạy nguyên tử không bị luồng khác xen vào.

### Q12
- nguon: vận dụng slide 9C04-D1, tr. 38, 40
- goc: false
- cau-hoi: Phân biệt chính xác ý nghĩa giữa Combined Fragment `break` và `neg` trong UML Sequence Diagram:
- A: `break` dùng để lặp vô hạn, còn `neg` dùng để hủy đối tượng
- B: `break` thực thi khi gặp ngoại lệ rồi thoát sớm bỏ qua phần còn lại của tương tác; `neg` đánh dấu chuỗi thông điệp cấm xảy ra trong hệ thống đúng
- C: `break` chỉ dùng cho nhánh thành công, còn `neg` tương đương nhánh `[else]` của `alt`
- D: Cả hai đều có chức năng tham chiếu tới một Sequence Diagram độc lập khác
- dap-an: B
- giai-thich: `break` tương đương `throw exception`/`return` sớm khi gặp điều kiện ngoại lệ, còn `neg` đặc tả kịch bản không hợp lệ không bao giờ được phép xảy ra.

### Q13
- nguon: vận dụng slide 9C04-D1, tr. 42, 44, 51
- goc: false
- cau-hoi: Lược đồ tuần tự `sd DatHang` đã vượt quá 25 thông điệp vì chứa trọn luồng xác thực OTP và luồng thanh toán cổng VNPay. Giải pháp mô-đun hóa đúng chuẩn UML là gì?
- A: Xóa hết các Return message và Activation Bar để thu gọn chiều dọc lược đồ
- B: Dùng Interaction Use (`ref`) để tách và nhúng các lược đồ con như `sd XacThucOTP` và `sd ThanhToanVNPay`
- C: Gộp toàn bộ đối tượng thành một lifeline duy nhất tên `System`
- D: Bọc toàn bộ 25 thông điệp vào một Combined Fragment `opt`
- dap-an: B
- giai-thich: Khi sơ đồ có trên 15–20 thông điệp, nên dùng Interaction Use (`ref`) để tách và tái sử dụng các tương tác con (tương tự gọi hàm trong code), giúp lược đồ chính gọn rõ.

### Q14
- nguon: vận dụng slide 9C04-D1, tr. 8, 46-48, 51
- goc: false
- cau-hoi: Đọc kịch bản `sd DangNhap`: từ trên xuống dưới, `loginForm` gọi `authenticate(u, p)` đến `authService`; tiếp đó `authService` gọi `findByUsername(u)` đến `userRepo`; `userRepo` trả về `User`; `authService` gọi `generateToken(user)` rồi trả `AuthResult(true, token)` cho `loginForm`. Thông điệp nào xảy ra TRƯỚC thông điệp `generateToken(user)`?
- A: `loginForm` gọi `redirectToHome()`
- B: `userRepo` trả về đối tượng `User` (và `authService` kiểm tra mật khẩu khớp)
- C: `authService` trả về `AuthResult(success=true, token)` cho `loginForm`
- D: `loginForm` khóa nút đăng nhập trong 5 phút
- dap-an: B
- giai-thich: Sequence Diagram đọc theo trình tự thời gian từ trên xuống dưới: `authService` phải nhận `User` từ `userRepo` và xác thực mật khẩu thành công trước khi gọi `generateToken(user)`.

### Q15
- nguon: vận dụng slide 9C04-D1, tr. 10, 52
- goc: false
- cau-hoi: Trong quy trình 5 bước chuyển từ Use Case Specification sang Sequence Diagram, khi phát hiện một Message gọi phương thức `applyVoucher(code)` nhưng trên Class Diagram của lớp nhận chưa có operation này, người thiết kế cần làm gì?
- A: Đổi tên Message thành cụm từ chung chung `Áp dụng mã` để khỏi phải đối chiếu Class Diagram
- B: Bổ sung operation `applyVoucher(code)` vào lớp tương ứng trên Class Diagram để đảm bảo nhất quán giữa mô hình tĩnh và động
- C: Xóa bước đó khỏi Sequence Diagram vì Class Diagram không bao giờ được cập nhật lại
- D: Chuyển Message đó thành nhánh `neg` để đánh dấu chưa cài đặt
- dap-an: B
- giai-thich: Bước 5 của quy trình yêu cầu đối chiếu: mọi Message gọi operation trên Sequence Diagram phải khớp với operation trên Class Diagram, nếu thiếu thì bổ sung vào Class Diagram.
