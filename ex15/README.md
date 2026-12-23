# Bài 15: Ứng dụng Máy tính bỏ túi đơn giản (Calculator)

Ứng dụng máy tính bỏ túi hoạt động thực tế, xây dựng bằng HTML5, CSS Grid và JavaScript thuần.

## Cấu trúc thư mục

```text
ex15/
├── index.html
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Tính năng

- **Màn hình hiển thị 2 dòng (`.man-hinh`)**:
  - Dòng trên (`.phep-tinh`): hiển thị biểu thức đang nhập.
  - Dòng dưới (`.ket-qua`): hiển thị kết quả cỡ lớn (`34px`).
- **Bàn phím lưới 4 cột × 5 hàng**:
  - Các nút số `0–9` và dấu `.` (nút `0` kéo dài 2 cột).
  - Các nút phép tính `+`, `−`, `×`, `÷`, `%`, `(`, `)`.
  - Nút `C` xóa sạch màn hình và nút `=` tính kết quả.
- **Tính toán an toàn**: Phân tích và tính giá trị biểu thức toán học mà không dùng `eval()`.
- **Hỗ trợ bàn phím**: Nhập số, phép toán, `Enter` để tính, `Backspace` để xóa lùi, `Escape` để xóa toàn bộ.

## Cách chạy

Mở trực tiếp tệp `ex15/index.html` bằng trình duyệt web.
