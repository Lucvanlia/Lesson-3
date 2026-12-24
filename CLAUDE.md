# CLAUDE.md — Web Ôn Tập Học Phần (kiểu khóa học)

Hướng dẫn cho Claude Code khi làm việc trong repo này. Nội dung học bằng **tiếng Việt**.

## 1. Dự án là gì

Web tĩnh ôn thi cuối kỳ, trình bày như một **khóa học**: mỗi môn → nhiều chương → mỗi chương có *bài học trực quan* (sơ đồ + khối nội dung) gắn trực tiếp với *bộ câu trắc nghiệm* và *bài tập tự luận*. Không framework, chạy mở trực tiếp `index.html` hoặc qua static server; deploy GitHub Pages.

3 màn hình (SPA, hash router trong [assets/js/app.js](assets/js/app.js)):
`#/` Trang chủ (chọn môn) → `#/subject/:id` (danh sách chương + tự luận) → `#/subject/:id/chapter/:n` (bài học + quiz) và `#/subject/:id/exam` (thi thử).

## 2. Luồng dữ liệu (QUAN TRỌNG)

```
questions/<môn>/*.md        ← nguồn câu hỏi DUY NHẤT (sửa tay)
assets/js/subjects-meta.json ← cấu hình môn + nội dung BÀI HỌC + tự luận (sửa tay)
        │  node scripts/build-data.mjs
        ▼
assets/js/data/{subjects.json, <môn>.json, bundle.js}  ← TỰ SINH, đừng sửa tay
```

- `scripts/build-data.mjs` dùng spread `...ch`, nên **mọi trường mới thêm vào một chương trong `subjects-meta.json` tự động chảy ra data** — không cần sửa build script khi mở rộng schema.
- **Sau mỗi lần sửa `questions/*.md` hoặc `subjects-meta.json`, PHẢI chạy `node scripts/build-data.mjs`** rồi mới xem được thay đổi. (GitHub Actions tự chạy bước này khi push `main`.)
- Không chỉnh trực tiếp `assets/js/data/*` — sẽ bị ghi đè.

## 3. Lệnh thường dùng

```bash
node scripts/build-data.mjs            # build lại dữ liệu sau khi sửa md/meta
python -m http.server 8099             # xem thử tại http://localhost:8099/
node --check assets/js/app.js          # kiểm tra cú pháp nhanh
```

## 4. Template KHỐI BÀI HỌC (`lesson.blocks`) — dùng cho mọi môn sau này

Mỗi chương trong `subjects-meta.json` có `lesson`. Cách **mới, ưu tiên dùng**: đặt `lesson.blocks` là **mảng các khối có thứ tự**, render từ trên xuống như bài giảng thật. Renderer: `renderBlock()` / `renderLessonBlocks()` trong `app.js`; style trong khối "LESSON BLOCK SYSTEM" của `assets/css/style.css`.

> **Tương thích ngược:** nếu chương KHÔNG có `lesson.blocks`, renderer tự rơi về bố cục cũ (`lesson.diagrams` + `lesson.topics` + `summary` + `table`). Các chương chưa chuyển vẫn chạy nguyên vẹn. **Chương mẫu đã chuyển sang blocks: DES-OOP → Chương 01** — copy nó làm khuôn.

### Các loại khối (đặt theo thứ tự muốn hiển thị)

| `type` | Công dụng | Trường bắt buộc |
|---|---|---|
| `objectives` | Mục tiêu bài học (ô xanh, dấu ✓) | `items: string[]` |
| `topic` | Thẻ chủ điểm + chip câu hỏi + nút "Luyện mục này" | `id`, `title`, `points: string[]`, `qRefs: string[]`; tùy chọn `tag` |
| `diagram` | Sơ đồ Mermaid + chip câu hỏi | `title`, `mermaid`, `qRefs`; tùy chọn `caption` |
| `callout` | Hộp nhấn mạnh: `note`/`tip`/`warn`/`example` | `variant`, `body`; tùy chọn `title`, `qRefs` |
| `terms` | Bảng thuật ngữ | `items: {term, def}[]`; tùy chọn `title` |
| `steps` | Danh sách đánh số theo quy trình | `items`; tùy chọn `title` |
| `table` | Bảng đối chiếu | `headers: string[]`, `rows: string[][]`; tùy chọn `title` |
| `prose` | Đoạn văn tự do | `body` (string hoặc string[]) |

### Quy ước nội dung
- **Markdown nội dòng:** `**đậm**`, `*nghiêng*` (hàm `formatInlineMd`). KaTeX: `$...$` hoặc `$$...$$`.
- `body` của `callout`/`prose` nhận **string hoặc mảng string** (mỗi phần tử = 1 đoạn `<p>`).
- `steps.items`: mỗi phần tử là `{label, text}` (có tiêu đề bước) **hoặc** một string.
- **`qRefs` phải khớp `qLabel`** của câu hỏi trong file `.md` của chương đó (ví dụ `"Q3"`, `"Q12"`). Chip bấm được để nhảy tới câu đó; nút "Luyện mục này" lọc quiz theo `qRefs` của `topic`.
- `topic.id` phải **duy nhất trong chương** (ví dụ `ch1-t1`) — dùng làm `id` DOM và để liên kết ghi chú với câu hỏi.

### Ví dụ rút gọn
```json
"lesson": {
  "overview": "Một câu tóm tắt chương.",
  "blocks": [
    { "type": "objectives", "items": ["Mục tiêu **1**", "Mục tiêu 2"] },
    { "type": "diagram", "title": "Sơ đồ quy trình", "caption": "...",
      "mermaid": "flowchart LR\n A --> B", "qRefs": ["Q1","Q2"] },
    { "type": "topic", "id": "ch1-t1", "title": "Chủ điểm", "tag": "Nền tảng",
      "points": ["Ý **quan trọng**.", "Ý thứ hai."], "qRefs": ["Q3","Q9"] },
    { "type": "callout", "variant": "warn", "title": "Lưu ý dễ sai",
      "body": ["Đoạn 1.", "Đoạn 2."], "qRefs": ["Q5"] },
    { "type": "callout", "variant": "tip", "body": "Mẹo nhớ nhanh ..." },
    { "type": "callout", "variant": "example", "body": "Ví dụ minh họa ..." },
    { "type": "table", "title": "So sánh", "headers": ["A","B"], "rows": [["x","y"]] },
    { "type": "terms", "items": [{ "term": "SRP", "def": "*Single Responsibility* ..." }] },
    { "type": "steps", "title": "Quy trình", "items": [
      { "label": "Bước 1", "text": "Làm ..." }, { "label": "Bước 2", "text": "..." } ] }
  ]
}
```

## 5. Thêm một MÔN học mới

1. Tạo `questions/<ten-mon>/chuong-01.md`, ... theo định dạng ở [README.md](README.md) (mỗi câu: `### Q1`, `- cau-hoi:`, `- A:`..`- F:`, `- dap-an:`, `- giai-thich:`, `- goc: true`, `- can-kiem-tra: true`). Câu có hình: thêm `- so-do: so-do/<tên>.mmd` (Mermaid); dòng `%% che: Tên=X, ...` trong file che các tên lộ đáp án cho tới khi trả lời (`questionDiagramHtml(q, reveal)`).
2. Thêm 1 object vào mảng `subjects` trong `subjects-meta.json`: `id`, `code`, `name`, `subtitle`, `questionsDir`, `chapters[]` (mỗi chương có `id`, `code`, `title`, `file`, và `lesson.blocks` theo template mục 4), `essays[]` nếu có.
3. `node scripts/build-data.mjs` → môn mới xuất hiện ở Trang chủ.

## 6. Highlight cá nhân trong câu hỏi (tự bôi chọn, màu đỏ)

Có 2 loại tô: **đỏ** = người học tự bôi (mục này), **vàng** = từ khóa tô sẵn (mục 6a). Người học **bôi đen một đoạn trong câu hỏi** rồi bấm **"Thêm highlight phần đang chọn"** → đoạn đó của **đúng câu đó** được tô **đỏ**. Bấm vào đoạn đỏ để bỏ; nút **"Bỏ tô câu này"** xóa hết highlight của câu. Logic trong `highlightText(raw, subjectId, questionId)` + `getSelectionWithin()` (`app.js`), style `mark.hl-user` (`style.css`).

- Lưu client-side ở `localStorage` khóa `ontap_highlights_v2` = `{ [subjectId]: { [questionId]: ["đoạn đã chọn", …] } }` — site tĩnh GitHub Pages không cần server; **dữ liệu nằm trong trình duyệt từng người**.
- Khớp **đúng chuỗi đã chọn** (không ràng buộc biên từ); mọi khoảng trắng khớp `\s+` để chịu được xuống dòng. Bọc `<mark>` chỉ ở phần ngoài các `<mark>` đã có (không lồng). Áp cho cả câu hỏi lẫn giải thích của câu đó, ở cả phần học theo chương và thi thử.
- **Đồng bộ đa thiết bị:** panel **"Sao lưu highlight"** (nút ở thanh công cụ chương) cho **Xuất file JSON** và **Nhập file JSON** (nhập = hợp nhất, bản nhập ghi đè theo từng câu) → mở web trên điện thoại, nhập file để "mang" highlight theo.
- Trường `keywords` cũ trong `subjects-meta.json` (nếu còn) **không còn dùng** cho tô tự động nữa — có thể bỏ qua.

## 6a. Từ khóa tô sẵn & mẹo nhớ (màu vàng)

- Nội dung ở `questions/<môn>/ghi-nho.md`, khai báo bằng `"memoFile"` trong một chương của `subjects-meta.json` (hiện có: DES-OOP, chương 145 câu). Đánh số theo câu của chương đó; build ghép `hlQ`, `hlA`, `meo` vào **mọi câu trùng câu hỏi + đáp án đúng** trong cùng môn.
- `tu-khoa` tô trong câu hỏi ngay từ đầu; `nhan` tô trong đáp án đúng + giải thích và `meo` **chỉ hiện sau khi trả lời** (`optionTextHtml(q, opt, reveal)`, `memoTipHtml(q)`). Thi thử đang làm thì không tô.
- Cụm phải có nguyên văn, đúng hoa/thường; sửa câu hỏi mà quên sửa `ghi-nho.md` thì build báo lỗi và dừng. Mẹo không nhắc chữ cái A/B/C/D.
- Công tắc bật/tắt trong bảng Highlight, lưu ở `ontap_preset_hl_v1` = `{ on: boolean }`.

## 6b. Thiết lập lượt luyện & giao diện

- **Thiết lập** (đầu phần luyện, mọi môn): số câu mỗi lượt, đảo câu, đảo đáp án; lưu ở `ontap_drill_settings_v1` = `{ size: số | "all", shuffleQ, shuffleOpt }`. Mọi lượt mới phải tạo qua `startDrill()`; mở đúng một câu thì dùng `openQuestion()`. Thứ tự lấy câu: chưa làm → sai → đã đúng.
- Câu làm lại nằm trong `quizState.redo`: trong phần luyện đọc kết quả bằng `quizRec()`, đừng đọc thẳng `sp[q.id]`.
- **Đảo đáp án chỉ đổi chữ cái hiển thị** (`optLabel()`); chấm điểm và dữ liệu lưu dùng khóa gốc. Câu có lựa chọn/giải thích nhắc chữ cái ("Cả A và B", "(D)") tự động không đảo (`canShuffleOptions()`). Khi viết câu mới, nên nhắc nội dung đáp án thay vì chữ cái.
- **Giao diện sáng/tối**: `ontap_theme_v1` = `"system"` (mặc định) | `"light"` | `"dark"`. Script đầu `index.html` và `readThemePref()` phải hiểu giống nhau.
- **Điện thoại (≤ 640px)**: `.quiz-nav` dính đáy; vùng bấm chính ≥ 44px; ô nhập chữ ≥ 16px.

## 7. Khi sửa `app.js` / `style.css`
- Giữ **tương thích ngược**: đừng xóa nhánh render legacy (chương cũ còn dùng `lesson.topics`/`diagrams`/`summary`/`table`).
- Thêm loại khối mới: viết nhánh trong `renderBlock()`, thêm CSS vào mục "LESSON BLOCK SYSTEM", cập nhật bảng ở mục 4 của file này.
- Tiến độ, ghi chú, highlight cá nhân & **lịch sử thi thử** lưu ở `localStorage` (`ontap_course_progress_v2`, `ontap_personal_notes_v1`, `ontap_highlights_v2`, `ontap_exam_history_v1`) — đổi cấu trúc thì nhớ đổi tên khóa.
- **Lịch sử thi thử** (`ontap_exam_history_v1` = `{ [subjectId]: [attempt…] }`, mới nhất xếp đầu, giữ ≤30 lần): khi **Nộp bài** ở màn Thi thử, `persistExamAttempt()` lưu điểm tổng/câu gốc, điểm từng chương, danh sách câu sai (câu hỏi + đáp án đúng + giải thích) và kết quả tự luận. Trang môn học có khu **"Lịch sử thi thử & chương cần ôn"** (`examHistoryHtml` + `wireExamHistory` trong `app.js`, style `.exam-hist-*` trong `style.css`): gợi ý chương < 70% cần ưu tiên ôn, mỗi lần thi bung ra xem lại câu sai, có nút xóa từng lần / xóa tất cả.
- Không thêm thư viện nặng; giữ phong cách tối giản, responsive, có dark-friendly focus states sẵn có.
