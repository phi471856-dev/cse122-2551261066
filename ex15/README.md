# Bài tập 15 – Ứng dụng Máy tính bỏ túi đơn giản (Calculator)

**Demo:** [https://phi471856-dev.github.io/cse122-2551261066/ex15/](https://phi471856-dev.github.io/cse122-2551261066/ex15/)

## Giới thiệu

Ứng dụng máy tính bỏ túi hoạt động thực tế, xây dựng bằng **HTML5**, **CSS3** và **JavaScript** thuần (không dùng framework hay thư viện ngoài).

Giao diện gồm:

- **Vỏ máy tính (`.may-tinh`):** rộng `320px`, nền `#111827`, bo góc `16px`, đổ bóng sâu `0 20px 50px rgba(0, 0, 0, 0.5)`.
- **Màn hình hiển thị (`.man-hinh`):** nền xanh rêu tối `#022c22`, chữ xanh lá sáng `#4ade80`, phông monospace, căn phải, gồm 2 dòng:
  - Dòng trên (`.phep-tinh`): hiển thị biểu thức đang nhập.
  - Dòng dưới (`.ket-qua`): hiển thị kết quả cỡ lớn `34px`.
- **Bàn phím lưới 4 cột × 5 hàng:**
  - Các nút số `0–9` và dấu `.` (nền `#25313f`), trong đó nút `0` kéo dài 2 cột (`grid-column: span 2`).
  - Các nút phép tính `+`, `−`, `×`, `÷`, `%`, `()` (nền xanh dương `#0d6efd`).
  - Nút `C` xóa sạch màn hình (nền đỏ `#dc2626`) và nút `=` tính kết quả (nền xanh lá `#16a34a`).

## Kỹ thuật sử dụng

- HTML5 semantic và thuộc tính `data-*` để quản lý nút bấm
- CSS Grid 4 cột (`grid-template-columns: repeat(4, 1fr)`) và `grid-column: span 2`
- JavaScript phân tích và tính giá trị biểu thức toán học an toàn (không dùng `eval()`)
- Hỗ trợ nhập liệu bằng chuột và bàn phím (`0-9`, `+ - * / % ( ) .`, `Enter`, `Backspace`, `Escape`)

## Ảnh chụp minh họa

<img width="800" alt="Ảnh chụp bài 15" src="images/screenshot.png" />

## Cấu trúc

```text
ex15/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   └── screenshot.png
└── README.md
```

## Cách chạy

1. Mở `ex15/index.html` bằng trình duyệt (Chrome, Edge, Firefox...).
2. Hoặc dùng VS Code Live Server: chuột phải `ex15/index.html` → **Open with Live Server**.

## Tác giả

**Nguyễn Tuấn Phi**
- Email: phi471856@gmail.com
