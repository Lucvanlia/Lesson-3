# Web Ôn Tập Học Phần (Kiểu Khóa Học)

Ứng dụng web tĩnh ôn thi cuối kỳ tối giản gồm **3 màn hình**: Trang chủ (chọn môn học) → Trang môn học (danh sách chương + mục Bài tập tự luận hiển thị công thức bằng KaTeX) → Trang chương (Nội dung sơ lược + Làm toàn bộ câu trắc nghiệm từng câu một, lưu tiến độ bằng `localStorage`).

---

## Cấu trúc thư mục

```text
├── index.html                           # Trang chính (nhúng KaTeX CDN)
├── .nojekyll                            # Phục vụ tĩnh trên GitHub Pages
├── .github/workflows/deploy-pages.yml   # Tự động build từ questions/*.md & deploy Pages
├── questions/                           # NGUỒN DỮ LIỆU CÂU HỎI DUY NHẤT (sửa tay ở đây)
│   ├── _tong-hop.md                     # Mục lục & thống kê số câu từng chương
│   ├── chuong-01.md                     # Toàn bộ câu hỏi Chương 01
│   ├── ...
│   └── chuong-08.md                     # Toàn bộ câu hỏi Chương 08
├── scripts/
│   └── build-data.mjs                   # Script parse questions/*.md -> assets/js/data/
├── assets/
│   ├── css/style.css                    # Giao diện tối giản, dễ đọc trên điện thoại
│   └── js/
│       ├── subjects-meta.json           # Cấu hình môn học, tóm tắt chương & bài tự luận (LaTeX)
│       ├── app.js                       # Logic 3 màn hình + KaTeX auto-render + localStorage
│       └── data/                        # File tự sinh bởi scripts/build-data.mjs
│           ├── subjects.json
│           ├── attt-koday.json
│           └── bundle.js
└── docs/ATTT-KODAY/                     # Giáo trình PDF, DE-ON-CUOI-KY.docx & STUDY-PLAN.md
```

---

## Cách sửa câu hỏi trong file `.md`

Toàn bộ câu hỏi nằm trong thư mục `questions/` theo định dạng chuẩn:

```markdown
### Q1
- nguon: PDF Chuong-05, tr. 51
- goc: true
- cau-hoi: Nội dung câu hỏi...
- A: Phương án A
- B: Phương án B
- C: Phương án C
- D: Phương án D
- dap-an: B
- giai-thich: Giải thích ngắn 1–2 câu.
```

- Câu chọn nhiều đáp án ghi `- dap-an: A, F`.
- Câu có sơ đồ ghi thêm `- so-do: so-do/ten-file.mmd` (file Mermaid trong thư mục môn). Dòng đầu `%% che: Builder=X, ...` liệt kê các tên lộ đáp án cần che khi chưa trả lời.
- Câu cần kiểm tra lại ghi thêm `- can-kiem-tra: true`.
- Sau khi sửa file `.md`, chạy lệnh sau để cập nhật dữ liệu cho web (nếu push lên GitHub, GitHub Actions sẽ tự chạy bước này):

```bash
node scripts/build-data.mjs
```

---

## Cách thêm môn học mới

1. Tạo thư mục chứa câu hỏi mới, ví dụ `questions/ten-mon-moi/chuong-01.md`, `chuong-02.md`... theo đúng định dạng `.md` ở trên.
2. Mở `assets/js/subjects-meta.json`, thêm một object mới vào mảng `"subjects"` với `"id"`, `"code"`, `"name"`, `"questionsDir": "questions/ten-mon-moi"`, danh sách `"chapters"` và `"essays"` (nếu có).
3. Chạy `node scripts/build-data.mjs` — môn học mới sẽ tự động xuất hiện trên Trang chủ.

---

## Chạy thử & Deploy GitHub Pages

- **Chạy cục bộ:** Mở trực tiếp `index.html` hoặc chạy `python -m http.server 8099` rồi truy cập `http://localhost:8099/`.
- **Deploy GitHub Pages:** Push lên nhánh `main`, vào **Settings → Pages → Source** chọn **GitHub Actions**.
