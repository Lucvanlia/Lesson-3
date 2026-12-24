# Chương 05: Mẫu thiết kế (Design Patterns)

> Tổng số câu: **53** (Câu gốc Review PDF: 45 · Tự soạn vận dụng slide: 8)

### Q1
- nguon: OOSD330879_Review.pdf (Câu 101)
- goc: true
- cau-hoi: Trong Singleton, thành phần nào của lớp ngăn bên ngoài tự tạo thêm đối tượng bằng từ khóa new?
- A: Constructor khai báo private
- B: Phương thức getInstance() khai báo static
- C: Thuộc tính uniqueInstance khai báo static
- D: Từ khóa final đặt trước tên lớp
- dap-an: A
- giai-thich: Khai báo constructor ở phạm vi `private` chặn mọi lớp bên ngoài gọi `new`, buộc chúng phải lấy đối tượng qua `getInstance()`.

### Q2
- nguon: OOSD330879_Review.pdf (Câu 102)
- goc: true
- cau-hoi: ShopVN tính phí vận chuyển theo mẫu Strategy: GioHang giữ một thuộc tính kiểu interface TinhPhi; các lớp Thuong, HoaToc, TietKiem hiện thực interface này. Phát biểu nào sau đây là ĐÚNG?
- A: Strategy buộc GioHang phải kiểm tra loại phí bằng if-else trước khi gọi tinh()
- B: Muốn đổi cách tính phí thì phải tạo lại một đối tượng GioHang mới
- C: GioHang chỉ gọi tinh() qua interface TinhPhi nên không cần biết đang dùng Thuong hay HoaToc, và có thể đổi sang TietKiem lúc chạy bằng cách gán lại thuộc tính
- D: Strategy buộc ba lớp Thuong, HoaToc, TietKiem phải kế thừa lẫn nhau
- dap-an: C
- giai-thich: Context (`GioHang`) chỉ phụ thuộc vào interface `TinhPhi`, nên có thể hoán đổi `Thuong`, `HoaToc`, `TietKiem` lúc chạy mà không cần `if-else` hay tạo lại `GioHang`.

### Q3
- nguon: OOSD330879_Review.pdf (Câu 103)
- goc: true
- cau-hoi: Mẫu Adapter có hai cách cài đặt: (1) GhnAdapter extends GhnClient và implements DonViVanChuyen; (2) GhnAdapter implements DonViVanChuyen và giữ một GhnClient làm thuộc tính. Phát biểu nào ĐÚNG?
- A: (1) là Object Adapter, (2) là Class Adapter, vì Object Adapter phải kế thừa Adaptee
- B: (1) là Class Adapter, (2) là Object Adapter; cả hai đều viết được trong Java vì DonViVanChuyen là interface
- C: Cả hai đều là Object Adapter vì cùng hiện thực interface DonViVanChuyen
- D: (1) không viết được trong Java vì một lớp không được vừa extends vừa implements
- dap-an: B
- giai-thich: Class Adapter dùng kế thừa (`extends GhnClient implements DonViVanChuyen`), còn Object Adapter dùng kết hợp (giữ thuộc tính `GhnClient`); Java hỗ trợ cả hai khi Target là interface.

### Q4
- nguon: OOSD330879_Review.pdf (Câu 104)
- goc: true
- cau-hoi: Cho mã Java theo mẫu Strategy của ShopVN (Context là DonHang): interface Giam { double ap(double tong); } class KhongGiam implements Giam { public double ap(double t) { return t; } } class GiamPhanTram implements Giam { private final double p; GiamPhanTram(double p) { this.p = p; } public double ap(double t) { return t * (100 - p) / 100; } } class GiamCoDinh implements Giam { private final double k; GiamCoDinh(double k) { this.k = k; } public double ap(double t) { return t - k; } } class DonHang { private Giam g = new KhongGiam(); private double tong; void chon(Giam g) { this.g = g; } double them(double x) { tong += x; return g.ap(tong); } } // Trong main: DonHang d = new DonHang(); double a = d.them(100); d.chon(new GiamPhanTram(10)); double b = d.them(100); d.chon(new GiamCoDinh(50)); double c = d.them(100); System.out.println(a + " " + b + " " + c); Kết quả in ra màn hình là gì?
- A: 100.0 200.0 300.0
- B: 100.0 180.0 250.0
- C: 100.0 180.0 240.0
- D: 100.0 90.0 250.0
- dap-an: B
- giai-thich: Lần 1: `tong=100`, `KhongGiam` -> `a=100.0`; lần 2: `tong=200`, `GiamPhanTram(10)` -> `b=180.0`; lần 3: `tong=300`, `GiamCoDinh(50)` -> `c=250.0`.

### Q5
- nguon: OOSD330879_Review.pdf (Câu 105)
- goc: true
- cau-hoi: ShopVN dùng mẫu Singleton cho lớp CauHinh (cấu hình dùng chung của mọi module). Phát biểu nào sau đây là ĐÚNG?
- A: Constructor phải khai báo public để các lớp khác gọi new CauHinh() mỗi khi cần dùng
- B: Kiểu eager (tạo sẵn lúc nạp lớp) không cần synchronized, nhưng đối tượng vẫn được tạo dù chưa ai dùng
- C: Kiểu lazy có getInstance() không đồng bộ vẫn luôn tạo đúng một đối tượng, kể cả khi nhiều luồng gọi cùng lúc
- D: Kiểu eager chỉ tạo đối tượng ở lần getInstance() đầu tiên nên có thể gây lỗi khi nhiều luồng cùng chạy
- dap-an: B
- giai-thich: Eager Singleton tạo sẵn instance khi JVM nạp lớp nên tự động an toàn đa luồng không cần `synchronized`, đổi lại vẫn tạo đối tượng dù chưa dùng tới.

### Q6
- nguon: OOSD330879_Review.pdf (Câu 106)
- goc: true
- cau-hoi: Khi nào nên cân nhắc dùng mẫu Adapter?
- A: Khi cần chọn một trong nhiều thuật toán tương đương ngay lúc chương trình đang chạy
- B: Khi cần dựng một đối tượng phức tạp bằng nhiều bước theo cùng một quy trình
- C: Khi cần bảo đảm một lớp chỉ có duy nhất một thể hiện được dùng chung toàn hệ thống
- D: Khi cần dùng một lớp có sẵn nhưng interface của nó không khớp với interface mà client mong đợi
- dap-an: D
- giai-thich: Adapter được dùng khi đã có sẵn lớp làm đúng chức năng nhưng interface của nó không khớp với interface mà client mong đợi.

### Q7
- nguon: OOSD330879_Review.pdf (Câu 107)
- goc: true
- cau-hoi: Singleton viết kiểu lazy, getInstance() không đồng bộ. Hai luồng cùng gọi getInstance() lần đầu vào cùng một lúc. Điều gì có thể xảy ra?
- A: Cả hai luồng cùng thấy uniqueInstance là null và mỗi luồng tạo một đối tượng riêng
- B: Chương trình luôn ném ngoại lệ vì hai luồng gọi cùng một phương thức static
- C: Luồng đến sau tự động chờ cho luồng đến trước tạo xong đối tượng rồi mới chạy
- D: Cả hai luồng luôn nhận về cùng một đối tượng vì uniqueInstance là biến static
- dap-an: A
- giai-thich: Do kiểm tra `uniqueInstance == null` và khởi tạo tách rời (race condition), hai luồng cùng đi qua điều kiện `null` sẽ tạo ra hai đối tượng khác nhau.

### Q8
- nguon: OOSD330879_Review.pdf (Câu 108)
- goc: true
- cau-hoi: Khai báo getInstance() với từ khóa synchronized giúp Singleton an toàn với đa luồng, nhưng có nhược điểm nào?
- A: Mọi lần gọi đều phải khóa, kể cả khi đối tượng đã tạo xong, nên có thể làm chậm
- B: Vẫn có thể tạo ra hai đối tượng khi hai luồng cùng gọi getInstance() một lúc
- C: Không thể dùng được cùng với constructor private của chính lớp Singleton đó
- D: Chỉ dùng được cho lazy initialization, không dùng được cho eager initialization
- dap-an: A
- giai-thich: Gắn `synchronized` lên toàn bộ `getInstance()` buộc mọi lần gọi sau khi đã tạo instance vẫn phải tranh khóa, gây tốn chi phí hiệu năng.

### Q9
- nguon: OOSD330879_Review.pdf (Câu 109)
- goc: true
- cau-hoi: Cho mã Java theo mẫu Singleton của ShopVN (print không xuống dòng, println có xuống dòng): class BoDem { private static BoDem ins; private int gt = 0; private BoDem() { System.out.print("N"); } public static BoDem get() { if (ins == null) { ins = new BoDem(); } return ins; } public int tang() { return ++gt; } } // đoạn chạy trong main BoDem a = BoDem.get(); BoDem b = BoDem.get(); a.tang(); b.tang(); System.out.println(a.tang() + " " + (a == b)); Kết quả in ra màn hình là gì?
- A: 3 true
- B: N3 true
- C: NN3 true
- D: NN1 false
- dap-an: B
- giai-thich: Constructor chạy đúng 1 lần khi gọi `BoDem.get()` đầu tiên nên in `N`; `a` và `b` cùng trỏ 1 đối tượng (`a == b` là `true`) và gọi `tang()` 3 lần nên in `N3 true`.

### Q10
- nguon: OOSD330879_Review.pdf (Câu 110)
- goc: true
- cau-hoi: Với lazy initialization trong Singleton, thể hiện duy nhất được tạo vào lúc nào?
- A: Ngay khi lớp được nạp vào bộ nhớ (class loading)
- B: Mỗi lần getInstance() được gọi
- C: Khi chương trình kết thúc và giải phóng bộ nhớ
- D: Khi getInstance() được gọi lần đầu tiên
- dap-an: D
- giai-thich: Lazy initialization trì hoãn việc khởi tạo thể hiện duy nhất cho tới thời điểm `getInstance()` được gọi lần đầu tiên.

### Q11
- nguon: OOSD330879_Review.pdf (Câu 111)
- goc: true
- cau-hoi: Ví dụ đời thường nào minh họa rõ nhất cho mẫu Adapter?
- A: Chọn một trong nhiều cách đi làm (xe máy, xe buýt, đi bộ) tùy tình hình giao thông mỗi ngày
- B: Bộ chuyển đổi phích cắm điện khi mang thiết bị sang nước dùng chuẩn ổ cắm khác
- C: Trường đại học chỉ có một phòng Đào tạo, mọi khoa đều làm việc với cùng một phòng đó
- D: Quy trình pha trà sữa theo từng bước, cùng một quy trình nhưng cho ra nhiều loại ly khác nhau
- dap-an: B
- giai-thich: Cục chuyển đổi phích cắm điện giúp thiết bị và ổ cắm khác chuẩn khớp nhau mà không sửa bên nào — đây là ẩn dụ kinh điển của mẫu Adapter.

### Q12
- nguon: OOSD330879_Review.pdf (Câu 112)
- goc: true
- cau-hoi: Thư viện MomoSdk (không được sửa) có phương thức pay(); ShopVN mong đợi interface CongThanhToan có phương thức thanhToan(). Lớp MomoAdapter hiện thực CongThanhToan và gọi MomoSdk bên trong. Gán đúng vai trò Target, Adapter, Adaptee của mẫu Adapter:
- A: Target = CongThanhToan; Adapter = MomoAdapter; Adaptee = MomoSdk
- B: Target = MomoSdk; Adapter = MomoAdapter; Adaptee = CongThanhToan
- C: Target = MomoAdapter; Adapter = CongThanhToan; Adaptee = MomoSdk
- D: Target = CongThanhToan; Adapter = MomoSdk; Adaptee = MomoAdapter
- dap-an: A
- giai-thich: Client mong đợi `CongThanhToan` (Target), thư viện có sẵn cần bọc là `MomoSdk` (Adaptee), và lớp chuyển đổi ở giữa là `MomoAdapter` (Adapter).

### Q13
- nguon: OOSD330879_Review.pdf (Câu 113)
- goc: true
- cau-hoi: Mục đích của mẫu Builder là gì?
- A: Bảo đảm một lớp chỉ có duy nhất một thể hiện, đồng thời cho phép truy cập toàn cục tới thể hiện đó
- B: Đóng gói một họ thuật toán, cho phép hoán đổi chúng lẫn nhau ngay lúc chương trình chạy
- C: Chuyển interface của một lớp thành interface khác mà client mong đợi, để dùng được với nhau
- D: Tách việc xây dựng đối tượng phức tạp khỏi cách biểu diễn, để một quy trình tạo được nhiều biểu diễn
- dap-an: D
- giai-thich: Builder tách quá trình xây dựng đối tượng phức tạp khỏi biểu diễn của nó, giúp cùng một quy trình lắp ráp tạo ra được nhiều biểu diễn khác nhau.

### Q14
- nguon: OOSD330879_Review.pdf (Câu 114)
- goc: true
- cau-hoi: Một ưu điểm của Class Adapter (Adapter kế thừa Adaptee) so với Object Adapter là gì?
- A: Adapter là lớp con của Adaptee nên có thể ghi đè một phần hành vi của Adaptee
- B: Một Adapter dùng được với mọi lớp con của Adaptee mà không cần chỉnh sửa gì
- C: Có thể kế thừa cùng lúc nhiều lớp Adaptee khác nhau trong ngôn ngữ Java
- D: Không cần lớp Adapter nào vì client có thể gọi trực tiếp Adaptee
- dap-an: A
- giai-thich: Vì Class Adapter kế thừa trực tiếp từ Adaptee nên nó có thể ghi đè (override) một phần hành vi của Adaptee khi cần.

### Q15
- nguon: OOSD330879_Review.pdf (Câu 115)
- goc: true
- cau-hoi: Vì sao ShopVN dùng Adapter thay vì sửa trực tiếp mã của GhnClient?
- A: Vì Adapter làm cho GhnClient chạy nhanh hơn so với việc gọi trực tiếp thư viện đó
- B: Vì Java không cho phép ShopVN gọi trực tiếp phương thức của một thư viện bên thứ ba
- C: Thư viện bên thứ ba thường không có mã nguồn, không nên sửa; Adapter che giấu khác biệt interface
- D: Vì Adapter giúp ShopVN chỉ có duy nhất một đối tượng GhnClient được tạo ra trong hệ thống
- dap-an: C
- giai-thich: Thư viện bên thứ ba thường đóng gói dạng `.jar` không có mã nguồn và sẽ mất thay đổi khi cập nhật; Adapter giúp bọc và cô lập khác biệt interface.

### Q16
- nguon: OOSD330879_Review.pdf (Câu 116)
- goc: true
- cau-hoi: Theo GoF, mẫu Adapter thuộc nhóm nào xét về mục đích (Purpose)?
- A: Structural (cấu trúc)
- B: Creational (khởi tạo)
- C: Behavioral (hành vi)
- D: Architectural (kiến trúc)
- dap-an: A
- giai-thich: Theo phân loại mục đích (Purpose) của GoF, Adapter thuộc nhóm Structural (cấu trúc) vì giải quyết bài toán ghép nối các lớp/đối tượng.

### Q17
- nguon: OOSD330879_Review.pdf (Câu 117)
- goc: true
- cau-hoi: Cho mã Java theo mẫu Adapter (hai Adapter dùng chung một Adaptee): class MayDem { private int n; void tang() { n++; } int xem() { return n; } } interface BoDem { void them(int k); int tong(); } class DemAdapter implements BoDem { private final MayDem m; DemAdapter(MayDem m) { this.m = m; } public void them(int k) { for (int i = 0; i < k; i++) m.tang(); } public int tong() { return m.xem(); } } // Trong main: MayDem m = new MayDem(); BoDem a = new DemAdapter(m); BoDem b = new DemAdapter(m); a.them(2); b.them(3); System.out.println(a.tong() + " " + b.tong()); Kết quả in ra màn hình là gì?
- A: 5 5
- B: 2 3
- C: 2 5
- D: 5 3
- dap-an: A
- giai-thich: Hai `DemAdapter` cùng bọc chung một đối tượng `MayDem m`, nên `a.them(2)` tăng `n` lên 2 và `b.them(3)` tăng tiếp lên 5; cả `a.tong()` và `b.tong()` đều trả về `5`.

### Q18
- nguon: OOSD330879_Review.pdf (Câu 118)
- goc: true
- cau-hoi: Sơ đồ lớp dưới đây là cấu trúc của mẫu thiết kế nào?
- so-do: so-do/builder.mmd
- A: Adapter
- B: Strategy
- C: Builder
- D: Singleton
- dap-an: C
- giai-thich: Sơ đồ lớp của Builder có đặc trưng gồm `Director` nắm `Builder` (interface), các `ConcreteBuilder` hiện thực `Builder` và tạo (`<<create>>`) `Product`.

### Q19
- nguon: OOSD330879_Review.pdf (Câu 119)
- goc: true
- cau-hoi: Theo GoF, các mẫu thiết kế được chia thành ba nhóm theo mục đích. Đó là ba nhóm nào?
- A: Creational, Functional, Behavioral
- B: Structural, Behavioral, Architectural
- C: Creational, Structural, Architectural
- D: Creational, Structural, Behavioral
- dap-an: D
- giai-thich: Gang of Four (GoF) phân loại 23 mẫu thiết kế theo mục đích thành đúng 3 nhóm: Creational (khởi tạo), Structural (cấu trúc) và Behavioral (hành vi).

### Q20
- nguon: OOSD330879_Review.pdf (Câu 120)
- goc: true
- cau-hoi: Mẫu thiết kế (Design Pattern) là gì?
- A: Một thư viện mã nguồn có sẵn, được nhúng trực tiếp vào mọi dự án
- B: Một ngôn ngữ lập trình hướng đối tượng đặc biệt dùng để cài đặt các thiết kế phần mềm
- C: Giải pháp tổng quát, đã được kiểm chứng cho một vấn đề thiết kế thường gặp
- D: Một công cụ dùng để vẽ các sơ đồ UML cho hệ thống phần mềm
- dap-an: C
- giai-thich: Design Pattern là giải pháp thiết kế tổng quát đã được kiểm chứng qua thực tế cho một vấn đề lặp lại, không phải thư viện code có sẵn hay công cụ vẽ.

### Q21
- nguon: OOSD330879_Review.pdf (Câu 121)
- goc: true
- cau-hoi: Mục đích của mẫu Singleton là gì?
- A: Cho phép tạo ra nhiều thể hiện của một lớp từ cùng một quy trình khởi tạo thống nhất
- B: Chuyển interface của một lớp thành interface khác mà client mong đợi để dùng được
- C: Bảo đảm một lớp chỉ có duy nhất một thể hiện và cung cấp một điểm truy cập toàn cục tới nó
- D: Tách việc xây dựng đối tượng phức tạp ra khỏi cách biểu diễn của nó để tái sử dụng
- dap-an: C
- giai-thich: Singleton bảo đảm một lớp chỉ có duy nhất một thể hiện (instance) và cung cấp một điểm truy cập toàn cục (`getInstance()`) tới thể hiện đó.

### Q22
- nguon: OOSD330879_Review.pdf (Câu 122)
- goc: true
- cau-hoi: Sơ đồ lớp dưới đây là cấu trúc của mẫu thiết kế nào?
- so-do: so-do/adapter.mmd
- A: Adapter
- B: Singleton
- C: Strategy
- D: Builder
- dap-an: A
- giai-thich: Sơ đồ lớp của Adapter có đặc trưng gồm `Client` gọi `Target` (interface), `Adapter` hiện thực `Target` và giữ/kế thừa `Adaptee` để chuyển đổi lời gọi.

### Q23
- nguon: OOSD330879_Review.pdf (Câu 123)
- goc: true
- cau-hoi: Một nhược điểm thường được nêu của mẫu Strategy là gì?
- A: Không thể thêm thuật toán mới vào hệ thống nếu không sửa mã nguồn của Context
- B: Client phải hiểu các strategy khác nhau thế nào để chọn đúng cái cần dùng
- C: Mỗi lần đổi thuật toán đều phải biên dịch lại toàn bộ mã nguồn của Context
- D: Context không thể ủy quyền công việc cho Strategy mà phải tự làm hết
- dap-an: B
- giai-thich: Một nhược điểm của Strategy là Client phải biết sự khác biệt giữa các ConcreteStrategy để tự chọn đúng chiến lược phù hợp trước khi truyền vào Context.

### Q24
- nguon: OOSD330879_Review.pdf (Câu 124)
- goc: true
- cau-hoi: Cho mã Java theo mẫu Builder: interface BaoCaoBuilder { void tieuDe(String t); void dong(String d); } class TextBuilder implements BaoCaoBuilder { StringBuilder sb = new StringBuilder(); public void tieuDe(String t) { sb.append("== ").append(t).append(" =="); } public void dong(String d) { sb.append(" | ").append(d); } String ketQua() { return sb.toString(); } } class HtmlBuilder implements BaoCaoBuilder { StringBuilder sb = new StringBuilder(); public void tieuDe(String t) { sb.append("<h1>").append(t).append("</h1>"); } public void dong(String d) { sb.append("<p>").append(d).append("</p>"); } } class Dir { void dung(BaoCaoBuilder b) { b.tieuDe("Q1"); b.dong("A"); b.dong("B"); } } // Trong main: Dir d = new Dir(); TextBuilder tb = new TextBuilder(); HtmlBuilder hb = new HtmlBuilder(); d.dung(tb); d.dung(hb); System.out.println(tb.ketQua()); Kết quả in ra màn hình là gì?
- A: == Q1 == | A | B
- B: == Q1 == | A | B<h1>Q1</h1><p>A</p><p>B</p>
- C: <h1>Q1</h1><p>A</p><p>B</p>
- D: == Q1 == | A | B== Q1 == | A | B
- dap-an: A
- giai-thich: `Dir.dung(tb)` xây dựng chuỗi `== Q1 == | A | B` bên trong `tb`, còn `Dir.dung(hb)` chỉ tác động lên `hb` nên `tb.ketQua()` in ra `== Q1 == | A | B`.

### Q25
- nguon: OOSD330879_Review.pdf (Câu 125)
- goc: true
- cau-hoi: Trong mẫu Builder, thành phần nào điều khiển trình tự các bước xây dựng sản phẩm?
- A: Product
- B: ConcreteBuilder
- C: Client
- D: Director
- dap-an: D
- giai-thich: Trong Builder theo GoF, `Director` nắm quy trình và điều khiển trình tự gọi các bước trên interface `Builder`, còn `ConcreteBuilder` thực hiện từng bước.

### Q26
- nguon: OOSD330879_Review.pdf (Câu 126)
- goc: true
- cau-hoi: Mục đích của mẫu Strategy là gì?
- A: Bảo đảm một lớp chỉ có duy nhất một thể hiện và cung cấp một điểm truy cập toàn cục tới nó
- B: Định nghĩa một họ thuật toán, đóng gói từng cái và cho phép hoán đổi lẫn nhau, độc lập với client
- C: Tách việc xây dựng đối tượng phức tạp khỏi cách biểu diễn, để một quy trình tạo nhiều biểu diễn
- D: Chuyển interface của một lớp thành interface khác mà client mong đợi, để dùng được với nhau
- dap-an: B
- giai-thich: Strategy định nghĩa một họ thuật toán, đóng gói từng thuật toán vào lớp riêng và cho phép hoán đổi lẫn nhau độc lập với Client/Context.

### Q27
- nguon: OOSD330879_Review.pdf (Câu 127)
- goc: true
- cau-hoi: Sơ đồ lớp dưới đây là cấu trúc của mẫu thiết kế nào?
- so-do: so-do/singleton.mmd
- A: Builder
- B: Adapter
- C: Strategy
- D: Singleton
- dap-an: D
- giai-thich: Sơ đồ lớp của Singleton chỉ có một lớp duy nhất chứa thuộc tính `static` tự tham chiếu chính nó, constructor `private` (`-`) và phương thức `static getInstance()`.

### Q28
- nguon: OOSD330879_Review.pdf (Câu 128)
- goc: true
- cau-hoi: ShopVN dùng GhnAdapter bọc thư viện GhnClient. Nhà vận chuyển đổi tên phương thức calculateFee() trong GhnClient thành tinhGia(). Theo mẫu Adapter, cần sửa gì?
- A: Sửa mọi client đang gọi DonViVanChuyen, vì chúng gián tiếp phụ thuộc vào tên phương thức mới
- B: Chỉ sửa GhnAdapter (nơi gọi GhnClient); client và interface DonViVanChuyen giữ nguyên
- C: Sửa interface DonViVanChuyen cho trùng với tên phương thức mới của thư viện GhnClient
- D: Không cần sửa gì vì Adapter tự nhận ra tên phương thức mới của thư viện bên thứ ba
- dap-an: B
- giai-thich: Adapter cô lập hoàn toàn sự phụ thuộc vào thư viện ngoài, nên khi `GhnClient` đổi tên hàm chỉ cần sửa bên trong `GhnAdapter`, giữ nguyên Client và `DonViVanChuyen`.

### Q29
- nguon: OOSD330879_Review.pdf (Câu 129)
- goc: true
- cau-hoi: ShopVN đã có Director lập báo cáo và hai ConcreteBuilder (văn bản, HTML). Cần thêm báo cáo định dạng PDF với cùng quy trình các bước. Theo mẫu Builder, cần làm gì?
- A: Viết thêm một ConcreteBuilder cho PDF, giữ nguyên Director
- B: Sửa Director, thêm nhánh if-else riêng cho PDF
- C: Sửa interface Builder để mỗi bước nhận thêm tham số định dạng
- D: Viết lại hai ConcreteBuilder hiện có để cùng hỗ trợ PDF
- dap-an: A
- giai-thich: Nhờ `Director` làm việc qua interface `Builder`, khi thêm định dạng PDF ta chỉ cần viết thêm một `ConcreteBuilder` mới mà không phải sửa `Director`.

### Q30
- nguon: OOSD330879_Review.pdf (Câu 130)
- goc: true
- cau-hoi: Director của mẫu Builder làm việc với kiểu nào, và điều đó mang lại lợi ích gì?
- A: Làm việc trực tiếp với từng ConcreteBuilder cụ thể; nhờ đó Director được tối ưu riêng cho từng sản phẩm
- B: Làm việc trực tiếp với Product; nhờ đó hệ thống không còn cần đến ConcreteBuilder nào nữa cả
- C: Làm việc qua interface Builder; nhờ đó một Director dùng được với nhiều ConcreteBuilder, cho sản phẩm khác nhau
- D: Làm việc qua một Singleton; nhờ đó chỉ có đúng một Director duy nhất trong cả hệ thống
- dap-an: C
- giai-thich: `Director` chỉ giao tiếp thông qua interface `Builder`, nhờ đó cùng một quy trình trong `Director` tái sử dụng được với nhiều `ConcreteBuilder` cho các sản phẩm khác nhau.

### Q31
- nguon: OOSD330879_Review.pdf (Câu 131)
- goc: true
- cau-hoi: Cho mã Java của hai Singleton, một lazy và một eager (có in ký tự để theo dõi thứ tự chạy): class Lazy { private static Lazy inst; private Lazy() { System.out.print("L"); } static Lazy get() { System.out.print("g"); if (inst == null) inst = new Lazy(); return inst; } } class Eager { static { System.out.print("S"); } private static final Eager INST = new Eager(); private Eager() { System.out.print("E"); } static Eager get() { System.out.print("G"); return INST; } } // Trong main: System.out.print("M"); Lazy.get(); Lazy.get(); Eager.get(); Kết quả in ra màn hình là gì?
- A: SEMgLgG
- B: MgLgGSE
- C: MgLLgSEG
- D: MgLgSEG
- dap-an: D
- giai-thich: `main` in `M`; `Lazy.get()` lần 1 in `gL`, lần 2 in `g`; khi gọi `Eager.get()`, JVM nạp lớp `Eager` chạy khối static (`S`) rồi khởi tạo `INST` (`E`), cuối cùng vào `get()` in `G` -> `MgLgSEG`.

### Q32
- nguon: OOSD330879_Review.pdf (Câu 132)
- goc: true
- cau-hoi: Một ưu điểm của Object Adapter (Adapter giữ Adaptee làm thuộc tính) so với Class Adapter là gì?
- A: Adapter ghi đè được hành vi của Adaptee vì kế thừa trực tiếp từ lớp Adaptee
- B: Không cần đến interface Target vì client đã có sẵn lớp Adaptee để dùng
- C: Một Adapter có thể làm việc với Adaptee và cả các lớp con của Adaptee
- D: Adapter không cần gọi bất kỳ phương thức nào của lớp Adaptee
- dap-an: C
- giai-thich: Object Adapter dùng kết hợp (chứa tham chiếu `Adaptee`) nên một Adapter có thể làm việc linh hoạt với `Adaptee` và mọi lớp con của `Adaptee`.

### Q33
- nguon: OOSD330879_Review.pdf (Câu 133)
- goc: true
- cau-hoi: Nhóm mẫu Structural (cấu trúc) tập trung vào vấn đề nào?
- A: Quá trình tạo ra đối tượng
- B: Cách các đối tượng tương tác và phân chia trách nhiệm
- C: Cách ghép lớp và đối tượng thành cấu trúc lớn hơn
- D: Cách chia hệ thống thành các tầng và các module
- dap-an: C
- giai-thich: Nhóm Structural (cấu trúc) tập trung vào cách ghép nối các lớp và đối tượng lại với nhau thành những cấu trúc lớn hơn, linh hoạt hơn.

### Q34
- nguon: OOSD330879_Review.pdf (Câu 134)
- goc: true
- cau-hoi: Trong mẫu Strategy, Context (ví dụ DonHang) giữ và làm gì với đối tượng Strategy?
- A: Giữ tham chiếu tới Strategy qua interface và ủy quyền công việc cho nó
- B: Kế thừa lớp Strategy để dùng lại phần mã của thuật toán trong Context
- C: Tạo mới một ConcreteStrategy bên trong mỗi lần gọi phương thức của nó
- D: Chỉ giữ tên của thuật toán dưới dạng chuỗi ký tự để so sánh sau
- dap-an: A
- giai-thich: Context giữ một tham chiếu kiểu interface `Strategy` (composition/aggregation) và ủy quyền phần xử lý thuật toán cho đối tượng đó.

### Q35
- nguon: OOSD330879_Review.pdf (Câu 135)
- goc: true
- cau-hoi: Cho mã Java theo mẫu Class Adapter (Ad kế thừa lớp có sẵn May và hiện thực interface Tinh): class May { double giaCoBan() { return 100; } double thue() { return giaCoBan() / 10; } } interface Tinh { double tong(); } class Ad extends May implements Tinh { double giaCoBan() { return 200; } public double tong() { return giaCoBan() + thue(); } } // Trong main: Tinh t = new Ad(); System.out.println(t.tong()); Kết quả in ra màn hình là gì?
- A: 210.0
- B: 110.0
- C: 220.0
- D: 300.0
- dap-an: C
- giai-thich: `Ad` ghi đè `giaCoBan()` trả về `200`; trong Java gọi đa hình khiến `thue()` của lớp cha `May` gọi lại `Ad.giaCoBan()` cho `200 / 10 = 20`, nên `tong()` trả về `220.0`.

### Q36
- nguon: OOSD330879_Review.pdf (Câu 136)
- goc: true
- cau-hoi: Nhược điểm nào của Singleton thường được nêu khi viết kiểm thử đơn vị (unit test)?
- A: Constructor private nên trình biên dịch không cho phép viết bất kỳ bài kiểm thử nào cho lớp Singleton đó
- B: Singleton không thể có phương thức nghiệp vụ nào nên trong lớp đó không còn gì để mà kiểm thử
- C: Phương thức getInstance() luôn ném ra ngoại lệ khi được chạy bên trong các khung kiểm thử đơn vị thông thường
- D: Lớp gọi thẳng getInstance() có phụ thuộc bị giấu, khó thay bằng đối tượng giả; trạng thái dùng chung ảnh hưởng giữa các bài kiểm thử
- dap-an: D
- giai-thich: Lớp gọi thẳng `Singleton.getInstance()` tạo ra phụ thuộc ẩn khó thay bằng mock/fake, đồng thời trạng thái toàn cục dễ làm các unit test ảnh hưởng lẫn nhau.

### Q37
- nguon: OOSD330879_Review.pdf (Câu 137)
- goc: true
- cau-hoi: Sơ đồ lớp dưới đây là cấu trúc của mẫu thiết kế nào?
- so-do: so-do/strategy.mmd
- A: Singleton
- B: Adapter
- C: Strategy
- D: Builder
- dap-an: C
- giai-thich: Sơ đồ lớp của Strategy có đặc trưng gồm `Context` giữ tham chiếu tới interface `Strategy` và nhiều `ConcreteStrategy` cùng hiện thực interface đó.

### Q38
- nguon: OOSD330879_Review.pdf (Câu 138)
- goc: true
- cau-hoi: Mục đích của mẫu Adapter là gì?
- A: Bảo đảm một lớp chỉ có duy nhất một thể hiện trong toàn bộ hệ thống, truy cập qua một điểm chung
- B: Chuyển interface của một lớp thành interface khác mà client mong đợi, để các lớp không tương thích làm việc được với nhau
- C: Tách việc xây dựng đối tượng phức tạp khỏi cách biểu diễn, để một quy trình tạo được nhiều biểu diễn
- D: Đóng gói một họ thuật toán, cho phép hoán đổi chúng lẫn nhau độc lập với client đang dùng chúng
- dap-an: B
- giai-thich: Adapter chuyển đổi interface của một lớp có sẵn sang interface mà Client mong đợi để hai bên vốn không tương thích có thể phối hợp với nhau.

### Q39
- nguon: OOSD330879_Review.pdf (Câu 139)
- goc: true
- cau-hoi: So sánh với việc tạo các lớp con DonHangTienMat, DonHangMoMo kế thừa DonHang, điểm mạnh của Strategy là gì?
- A: Đơn hàng không còn phải giữ thuộc tính nào liên quan đến việc thanh toán trong chính nó
- B: Số lớp trong hệ thống luôn luôn ít hơn so với khi dùng kế thừa các lớp con
- C: Hành vi thanh toán được kiểm tra ngay lúc biên dịch chứ không phải đợi đến lúc chạy
- D: Đổi cách thanh toán lúc chạy bằng cách gán strategy khác; kế thừa thì gắn cứng hành vi từ lúc tạo
- dap-an: D
- giai-thich: Dùng Strategy cho phép thay đổi cách thanh toán ngay lúc chạy bằng cách gán strategy mới, khắc phục hạn chế gắn cứng hành vi theo lớp con khi dùng kế thừa.

### Q40
- nguon: OOSD330879_Review.pdf (Câu 140)
- goc: true
- cau-hoi: Nhóm mẫu Creational (khởi tạo) tập trung vào vấn đề nào?
- A: Cách ghép lớp và đối tượng thành cấu trúc lớn hơn
- B: Cách các đối tượng tương tác và phân chia trách nhiệm
- C: Quá trình tạo ra đối tượng
- D: Cách chia hệ thống thành các tầng và các module
- dap-an: C
- giai-thich: Nhóm Creational (khởi tạo) tập trung vào cơ chế tạo đối tượng một cách gọn gàng, an toàn và tách biệt khỏi cách sử dụng.

### Q41
- nguon: OOSD330879_Review.pdf (Câu 141)
- goc: true
- cau-hoi: Vì sao dùng Builder thay cho một constructor có rất nhiều tham số tùy chọn?
- A: Tránh constructor dài, dễ nhầm thứ tự tham số; chỉ gọi các bước cần để đặt thuộc tính
- B: Để bắt buộc mọi thuộc tính của đối tượng đều phải được truyền giá trị khi tạo
- C: Để đối tượng tạo ra không còn giữ các thuộc tính tùy chọn nào nữa cả
- D: Để mỗi lớp chỉ có thể tạo đúng một đối tượng trong toàn hệ thống
- dap-an: A
- giai-thich: Builder giúp tránh telescoping constructor dài khó đọc và dễ truyền nhầm thứ tự tham số cùng kiểu, đồng thời chỉ gọi các bước tùy chọn cần thiết.

### Q42
- nguon: OOSD330879_Review.pdf (Câu 142)
- goc: true
- cau-hoi: Dùng Strategy giúp loại bỏ điều gì thường gặp trong mã của Context?
- A: Mọi lời gọi phương thức từ Context tới các lớp khác
- B: Toàn bộ các thuộc tính private khai báo trong Context
- C: Chuỗi if-else hoặc switch dùng để chọn thuật toán
- D: Các constructor có tham số của lớp Context
- dap-an: C
- giai-thich: Strategy tách từng thuật toán ra lớp riêng nên loại bỏ chuỗi `if-else` hoặc `switch` dài dòng dùng để rẽ nhánh chọn thuật toán bên trong Context.

### Q43
- nguon: OOSD330879_Review.pdf (Câu 143)
- goc: true
- cau-hoi: Lớp nào trong ShopVN phù hợp nhất để thiết kế theo mẫu Singleton?
- A: LogHeThong, nơi mọi module cùng ghi nhật ký vào một tệp duy nhất
- B: DonHang, vì mỗi khách hàng có thể đặt nhiều đơn hàng khác nhau
- C: SanPham, vì mỗi sản phẩm trong cửa hàng cần có một đối tượng riêng
- D: ChiTietDonHang, vì mỗi dòng hàng cần lưu số lượng và đơn giá riêng
- dap-an: A
- giai-thich: `LogHeThong` cần dùng chung một thể hiện duy nhất để mọi module ghi nhật ký nhất quán vào cùng một tệp; `DonHang`, `SanPham`, `ChiTietDonHang` đều cần nhiều thể hiện.

### Q44
- nguon: OOSD330879_Review.pdf (Câu 144)
- goc: true
- cau-hoi: Mẫu nào sau đây thuộc nhóm Behavioral (hành vi)?
- A: Singleton
- B: Adapter
- C: Builder
- D: Strategy
- dap-an: D
- giai-thich: Theo phân loại GoF, Strategy thuộc nhóm Behavioral (hành vi), Singleton và Builder thuộc nhóm Creational, còn Adapter thuộc nhóm Structural.

### Q45
- nguon: OOSD330879_Review.pdf (Câu 145)
- goc: true
- cau-hoi: Trong ShopVN, lớp GhnAdapter bọc thư viện GhnClient để khớp interface DonViVanChuyen; còn các lớp Thuong và HoaToc cùng hiện thực interface TinhPhi để GioHang đổi cách tính phí lúc chạy. Phát biểu nào là ĐÚNG?
- A: GhnAdapter là các thuật toán hoán đổi cho nhau (Strategy); Thuong và HoaToc làm lớp có sẵn khớp interface client mong đợi (Adapter)
- B: Cả hai nhóm lớp đều là Adapter vì mỗi lớp đều hiện thực một interface của hệ thống ShopVN
- C: GhnAdapter làm lớp có sẵn khớp interface client mong đợi (Adapter); Thuong và HoaToc là các thuật toán hoán đổi cho nhau (Strategy)
- D: Cả hai nhóm lớp đều là Strategy vì mỗi lớp đều có một phương thức dùng để tính phí vận chuyển
- dap-an: C
- giai-thich: `GhnAdapter` bọc lớp có sẵn không khớp interface nên là Adapter; `Thuong` và `HoaToc` là các thuật toán tính phí có thể hoán đổi lúc chạy nên là Strategy.

### Q46
- nguon: vận dụng slide 10C05-D1, tr. 45-48
- goc: false
- cau-hoi: Trong ứng dụng ShopVN dùng Spring Boot, `DonHangService` cần đọc cấu hình thuế VAT dùng chung và cần dễ dàng thay bằng cấu hình giả (`() -> 10`) khi viết unit test. Thiết kế nào được khuyến nghị nhất?
- A: Viết `CauHinh` theo Singleton cổ điển với constructor `private` và gọi `CauHinh.getInstance()` bên trong `DonHangService`
- B: Dùng Dependency Injection (Constructor Injection): `DonHangService` nhận interface `CauHinh` qua constructor và để DI container quản lý 1 thể hiện dùng chung
- C: Khai báo toàn bộ biến cấu hình là `public static` toàn cục để mọi hàm tự đọc và sửa
- D: Tạo lớp con `DonHangServiceTest` kế thừa `CauHinh` để ghi đè thuế VAT
- dap-an: B
- giai-thich: Dependency Injection qua constructor giúp lộ rõ phụ thuộc, dễ tiêm fake/mock khi unit test và tận dụng DI container quản lý vòng đời singleton mà không tự ép trong lớp.

### Q47
- nguon: vận dụng slide 10C05-D1, tr. 37-39
- goc: false
- cau-hoi: Khi cài đặt Singleton đa luồng trong Java bằng kỹ thuật Double-Checked Locking, vì sao biến `uniqueInstance` BẮT BUỘC phải khai báo từ khóa `volatile`?
- A: Để JVM tự động khóa toàn bộ phương thức `getInstance()` mà không cần khối `synchronized`
- B: Để ngăn một luồng khác đọc phải đối tượng ở trạng thái 'dở dang' (đã có địa chỉ bộ nhớ nhưng constructor chưa chạy xong)
- C: Để cho phép các lớp con kế thừa được lớp Singleton có constructor `private`
- D: Để chặn hoàn toàn cơ chế Reflection và Serialization tạo thêm bản sao
- dap-an: B
- giai-thich: Thiếu `volatile`, tối ưu hóa sắp xếp lại lệnh có thể khiến luồng khác thấy `uniqueInstance != null` khi constructor chưa khởi tạo xong; còn chống Reflection/Serialization tốt nhất là dùng `enum`.

### Q48
- nguon: vận dụng slide 10C05-D1, tr. 19; 11C05-D2, tr. 40, 43
- goc: false
- cau-hoi: Một lập trình viên vừa học mẫu Builder liền áp dụng đầy đủ `Director`, interface `Builder` và `ConcreteBuilder` cho lớp `DongHang` chỉ có đúng 3 thuộc tính bắt buộc (`ten`, `soLuong`, `donGia`) và chỉ có một kiểu biểu diễn. Đây là biểu hiện của vấn đề gì?
- A: Áp dụng đúng chuẩn GoF vì mọi lớp có từ 3 thuộc tính trở lên đều bắt buộc dùng Builder
- B: Over-engineering / Anti-pattern Golden Hammer — lạm dụng pattern khiến code phình to vô ích thay vì dùng constructor thường
- C: Vi phạm nguyên tắc đóng gói do không dùng setter kiểu JavaBeans
- D: Bắt buộc phải đổi sang Singleton để giảm số lượng đối tượng `DongHang`
- dap-an: B
- giai-thich: Lớp ít tham số (2–3 thuộc tính) chỉ cần constructor thường; lạm dụng mẫu quen tay cho mọi bài toán là anti-pattern Golden Hammer gây over-engineering.

### Q49
- nguon: vận dụng slide 11C05-D2, tr. 10-11, 16-17
- goc: false
- cau-hoi: Trong Fluent Builder (kiểu Effective Java) cho lớp bất biến `DonHang`, tại sao quy tắc liên quan nhiều thuộc tính như 'giao nhanh thì bắt buộc có địa chỉ giao' nên đặt trong phương thức `kiemTra()` gọi ở constructor `private` khi `build()`?
- A: Vì các phương thức tùy chọn như `giaoNhanh(true)` không được phép ném ngoại lệ trong Java
- B: Vì chỉ đến lúc `build()` mới có đầy đủ tất cả thuộc tính để kiểm tra tập trung, bảo đảm không có đối tượng `DonHang` sai hoặc dở dang lọt ra ngoài
- C: Vì đặt ở `build()` giúp `DonHang` giữ nguyên các setter để sửa lại sau khi tạo
- D: Vì `build()` tự động đồng bộ đa luồng khi nhiều luồng dùng chung một đối tượng `Builder`
- dap-an: B
- giai-thich: Kiểm tra sau khi chép dữ liệu (kèm `List.copyOf`) trong constructor `private` lúc `build()` tập trung toàn bộ bất biến tại một chỗ, loại bỏ hoàn toàn đối tượng dở dang.

### Q50
- nguon: vận dụng slide 11C05-D2, tr. 26, 36, 43
- goc: false
- cau-hoi: Trong Builder theo GoF cho bài toán ShopVN (`HoaDonTextBuilder` trả về `String`, `ThongKeBuilder` trả về hai số nguyên `soDong` và `tongSoLuong`), vì sao phương thức lấy kết quả (`getKetQua()` / `getSoDong()`) KHÔNG đặt trong interface `HoaDonBuilder` và Client lấy sản phẩm từ đâu?
- A: Vì các sản phẩm quá khác kiểu không có lớp cha chung; Client lấy sản phẩm trực tiếp từ `ConcreteBuilder`, không phải từ `Director`
- B: Vì interface trong Java không được phép khai báo phương thức có kiểu trả về khác `void`
- C: Vì `Director` luôn là nơi trả về sản phẩm cuối cùng cho Client nên `Builder` không cần phương thức lấy kết quả
- D: Vì `ThongKeBuilder` không tạo ra sản phẩm nên không cần hiện thực `HoaDonBuilder`
- dap-an: A
- giai-thich: Các Product trong Builder GoF có thể khác hẳn kiểu dữ liệu và không có lớp cha chung, nên hàm lấy kết quả nằm riêng ở từng `ConcreteBuilder` và Client lấy kết quả từ đó.

### Q51
- nguon: vận dụng slide 12C05-D3, tr. 20, 24, 28
- goc: false
- cau-hoi: Trong Java 8+, `DonHang` dùng interface `KhuyenMai` chỉ có một phương thức trừu tượng `long tinhGiam(long tamTinh)` và khởi tạo mặc định bằng `new KhongKhuyenMai()`. Nhận định nào sau đây ĐÚNG?
- A: Có thể truyền lambda như `dh.setKhuyenMai(t -> 30_000)` cho cách tính ngắn dùng một lần, và `KhongKhuyenMai` giúp tránh kiểm tra `null` trong `DonHang`
- B: Dùng lambda không còn là mẫu Strategy nữa vì không tạo tệp `.java` riêng
- C: `List.sort(Comparator)` trong thư viện chuẩn Java là ví dụ của mẫu Singleton chứ không phải Strategy
- D: Không bao giờ nên viết lớp `ConcreteStrategy` riêng mà luôn phải thay tất cả bằng lambda
- dap-an: A
- giai-thich: Interface 1 phương thức trừu tượng cho phép truyền lambda gọn nhẹ cho chiến lược đơn giản, còn `KhongKhuyenMai` (mặc định trả 0) giúp Context khỏi kiểm tra `null`.

### Q52
- nguon: vận dụng slide 12C05-D3, tr. 32; 13C05-D4, tr. 28
- goc: false
- cau-hoi: Xét hai tình huống sau tại ShopVN: (1) Kiểm tra cờ boolean có xuất hóa đơn VAT hay không (chỉ 2 nhánh cố định, không mở rộng); (2) Một lớp nội bộ do chính nhóm mới viết và chưa có module nào gọi, bị đặt sai tên hàm so với interface mong muốn. Cách xử lý hợp lý nhất là gì?
- A: (1) Tạo Strategy cho VAT; (2) Viết một lớp Adapter bọc lớp nội bộ đó
- B: (1) Dùng `if-else` đơn giản là đủ; (2) Sửa trực tiếp lớp nội bộ cho khớp interface thay vì viết Adapter thừa
- C: (1) Dùng Builder GoF; (2) Chuyển lớp nội bộ sang Singleton
- D: Cả hai tình huống đều bắt buộc dùng Adapter để tuân thủ nguyên lý Đóng/Mở
- dap-an: B
- giai-thich: Chỉ dùng Strategy khi thuật toán còn mở rộng hoặc cần đổi lúc chạy, và chỉ dùng Adapter khi không sửa được lớp có sẵn; ngược lại `if-else` và sửa trực tiếp là gọn sạch nhất.

### Q53
- nguon: vận dụng slide 13C05-D4, tr. 21, 30
- goc: false
- cau-hoi: ShopVN tích hợp đồng thời `GiaoNoiBo`, `GhnAdapter` (bọc `GhnClient`) và `GhtkAdapter` (bọc `GhtkApi`) cùng hiện thực `DonViVanChuyen` cho `DonHang`. Thiết kế nào sau đây là LỖI cần tránh khi viết `GhnAdapter`?
- A: Chuyển đổi kilôgam sang gam và tên tỉnh sang mã tỉnh bên trong `GhnAdapter`
- B: Để `GhnAdapter` trả về trực tiếp đối tượng `GhnFeeResponse` của GHN cho `DonHang` hoặc nhét thêm logic tính khuyến mãi vào `GhnAdapter`
- C: Cho `GhnAdapter` giữ một thuộc tính `private final GhnClient ghn` (Object Adapter)
- D: Viết thêm `JtAdapter` riêng khi tích hợp thêm đơn vị vận chuyển J&T mà không sửa `DonHang`
- dap-an: B
- giai-thich: Adapter chỉ nên làm nhiệm vụ chuyển đổi interface/dữ liệu, tuyệt đối không để lộ kiểu của Adaptee (`GhnFeeResponse`) ra Client và không nhét thêm nghiệp vụ ngoài.
