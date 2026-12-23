# Bài tập 17 – Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)

**Demo:** [https://phi471856-dev.github.io/cse122-2551261066/ex17/](https://phi471856-dev.github.io/cse122-2551261066/ex17/)

## Giới thiệu

Ứng dụng kiểm tra dữ liệu biểu mẫu đăng ký tài khoản phía trình duyệt (Client-side Validation), xây dựng bằng **HTML5**, **CSS3** và **JavaScript** thuần (không dùng framework hay thư viện ngoài).

Giao diện gồm:

- **Khung biểu mẫu (`<form class="the-dk">`):** rộng `560px`, nền `#FFFFFF`, viền `#fed7aa`, bo góc `12px`, đặt trên nền trang kem cam `#fff7ed`.
- **4 trường dữ liệu:** Họ và tên, Email, Mật khẩu, Xác nhận mật khẩu.
- **Phản hồi trực quan:**
  - Trạng thái lỗi (`input.loi`, `.tb.loi`): viền đỏ `#dc2626`, nền `#fef2f2`, thông báo `✗ [Lý do lỗi]`.
  - Trạng thái hợp lệ (`input.ok`, `.tb.ok`): viền xanh lá `#16a34a`, nền `#ffffff`, thông báo `✓ Hợp lệ`.
- **Nút Đăng ký (`<button type="submit">`):** rộng `100%`, nền `#c2410c`, chữ trắng, bo góc `8px`.

## Tính năng

- Kiểm tra **Họ và tên**: không được để trống, tối thiểu 2 ký tự.
- Kiểm tra **Email**: đúng định dạng email chuẩn bằng Regular Expression (`/^[^\s@]+@[^\s@]+\.[^\s@]+$/`).
- Kiểm tra **Mật khẩu**: tối thiểu 6 ký tự.
- Kiểm tra **Xác nhận mật khẩu**: không rỗng và khớp chính xác với Mật khẩu.
- Kiểm tra ngay khi gõ sửa (`input` event) và khi bấm nút **Đăng ký** (`submit` event).
- Hỗ trợ trình đọc màn hình (`aria-live="polite"`), `:focus-visible` và giao diện responsive (`@media (max-width: 480px)`).

## Kỹ thuật sử dụng

- HTML5 semantic (`<main>`, `<form novalidate>`, `<header>`, `<section>`)
- CSS Variables (`:root`), Flexbox và Media Queries
- JavaScript Client-side Validation với Regular Expression

## Ảnh chụp minh họa

<img width="800" alt="Ảnh chụp bài 17" src="images/screenshot.png" />

## Cấu trúc

```text
ex17/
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

1. Mở `ex17/index.html` trực tiếp bằng trình duyệt (Chrome, Edge, Firefox...).
2. Hoặc chạy local server bằng lệnh:

```bash
git clone https://github.com/phi471856-dev/cse122-2551261066.git
cd cse122-2551261066/ex17
python -m http.server 8000
```

## Tác giả

**Nguyễn Tuấn Phi**
- Email: phi471856@gmail.com
