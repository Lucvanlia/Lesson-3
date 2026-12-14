# Tổng hợp ngân hàng câu hỏi — ATTT-KODAY

| Chương | Tên chương | Trích từ PDF | Từ docx (Câu gốc) | Tự soạn | Cần kiểm tra lại | Tổng câu | File |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| Ch. 01 | Tổng quan công nghệ không dây | 25 | 0 | 0 | 1 | **25** | [chuong-01.md](./chuong-01.md) |
| Ch. 02 | Chuẩn IEEE 802.11 | 29 | 2 | 0 | 1 | **31** | [chuong-02.md](./chuong-02.md) |
| Ch. 03 | Mobile Wireless Networks | 0 | 0 | 12 | 0 | **12** | [chuong-03.md](./chuong-03.md) |
| Ch. 04 | Cơ bản an toàn không dây | 26 | 4 | 0 | 2 | **30** | [chuong-04.md](./chuong-04.md) |
| Ch. 05 | Bảo mật WLAN & WEP | 4 | 0 | 0 | 0 | **4** | [chuong-05.md](./chuong-05.md) |
| Ch. 06 | Giao thức EAP & IEEE 802.1X | 19 | 4 | 0 | 2 | **23** | [chuong-06.md](./chuong-06.md) |
| Ch. 07 | WPA, WPA2 & WPA3 | 29 | 3 | 0 | 0 | **32** | [chuong-07.md](./chuong-07.md) |
| Ch. 08 | Mạng di động tế bào (Cellular Network) | 35 | 1 | 0 | 0 | **36** | [chuong-08.md](./chuong-08.md) |
| **Tổng** | **8 chương** | **167** | **14** | **12** | **6** | **193** | — |

## Ghi chú gộp trùng & kiểm tra
- **Chương 03** không có sẵn mục câu hỏi trắc nghiệm trong PDF nên đã tự soạn **12 câu** bám sát từng trang slide (tr. 5–21), đánh dấu rõ `nguon: tự soạn`.
- **Gộp câu trùng:**
  - 10 câu tiếng Anh cuối Chương 05 (tr. 52–55) là bản gốc tiếng Anh của 10 câu tiếng Việt ở Chương 04 (tr. 87–90) → đã gộp giữ 1 bản.
  - Các câu trong `DE-ON-CUOI-KY.docx` trùng nguyên văn với PDF (Câu 9 ↔ Ch.02 tr.92; Câu 10 ↔ Ch.01 tr.70; Câu 11 ↔ Ch.04 tr.96; Câu 12 ↔ Ch.04 tr.90 & Ch.05 tr.55; Câu 13 ↔ Ch.06 tr.45; Câu 14 ↔ Ch.07 tr.86) → đã gộp thành 1 bản duy nhất và đánh dấu `goc: true`.
  - Câu hỏi viết tắt `EAP` (Ch.05 tr.51 ↔ Ch.06 tr.40) và `WPA` (Ch.04 tr.96 ↔ Ch.07 tr.77) → đã gộp giữ 1 bản chính xác nhất.
- **Các câu đánh dấu `can-kiem-tra: true` (6 câu):**
  1. `chuong-01.md` — Q25 (PDF Ch.01 tr.71 câu 24): slide PDF bị cắt mất phần đầu câu hỏi và nhãn phương án A.
  2. `chuong-02.md` — Q13 (PDF Ch.02 tr.90 câu 12): slide viết `IEEE 302.11` và `MDSU` (lỗi đánh máy của 802.11/MSDU), cần kiểm tra lại đáp án theo bảng 9 dịch vụ.
  3. `chuong-04.md` — Q26 (PDF Ch.04 tr.94 câu 23): slide ghi `Secure Set Identifier` thay vì `Service Set Identifier`.
  4. `chuong-04.md` — Q28 (PDF Ch.04 tr.95 câu 25): slide dịch nhầm `All of the above` cho câu hỏi phủ định 'không phải là loại hợp lệ'.
  5. `chuong-06.md` — Q1 (Q1 đề gốc docx) & Q16 (PDF Ch.06 tr.43 câu 13): Q1 gốc CompTIA dễ gây tranh cãi cách tách 2 đáp án; Q16 cả A và B đều đúng về bản chất EAP-MD5.