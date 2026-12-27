# Bài tập 26 – Form đăng ký CLB Lập trình Web với Bootstrap 6

**Demo:** [https://phi471856-dev.github.io/cse122-2551261066/ex26/](https://phi471856-dev.github.io/cse122-2551261066/ex26/)

## Giới thiệu

Biểu mẫu **Đăng ký Câu lạc bộ Lập trình Web**, xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)** nạp qua CDN (JS dạng module), CSS tùy chỉnh và JavaScript xử lý kiểm tra hợp lệ & hiển thị thông báo.

Giao diện gồm:

- **Thẻ biểu mẫu (`.card.club-card.shadow-sm.mx-auto`):** giới hạn chiều rộng tối đa `720px`, phần đầu `.card-header.bg-success.fg-contrast-success.fw-bold.fs-lg`, phần thân `.card-body.p-7`.
- **Lưới biểu mẫu (`<form id="frmClb" class="row g-5" data-bs-validate>`):**
  - Hàng 1: Họ và tên (`#hoTen`) và Mã sinh viên (`#maSv`) trên 2 cột `.md:col-6`.
  - Hàng 2: Email (`#email`) và chọn Lớp (`#lop`: `64KTPM1`, `64KTPM2`, `64CNTT1`, `64HTTT1`).
  - Hàng 3: Kỹ năng yêu thích (`HTML5/CSS3`, `JavaScript`, `Bootstrap 6`) dạng radio nằm ngang `.d-flex.flex-wrap.gap-7`.
  - Hàng 4: Mục tiêu tham gia (`textarea.form-control`).
  - Hàng 5: Checkbox cam kết tham gia sinh hoạt CLB.
  - Hàng 6: Nút **Nhập lại** (`type="reset"`) và **Đăng ký ngay** (`type="submit"`).
- **Hộp thông báo (`#ketQua`):** `.alert.theme-success.mt-5.mb-0.d-none` bật/ẩn động bằng JavaScript.

## Kỹ thuật sử dụng

- Bootstrap 6 (`6.0.0-alpha.2`) CSS & JS module (`<script type="module">`)
- Lưới biểu mẫu `row g-5`, `md:col-6`, `col-12`, `.form-field` và `data-bs-validate`
- Điều khiển `form-control` (cho input & select), `.radio`, `.check`, `.btn-solid`
- JavaScript chặn reload (`preventDefault()`), kiểm tra `checkValidity()`, cập nhật `#ketQua` và xử lý reset

## Ảnh chụp minh họa

<img width="800" alt="Ảnh chụp bài 26" src="images/screenshot.png" />

## Cấu trúc

```text
ex26/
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

1. Mở `ex26/index.html` bằng trình duyệt (hoặc VS Code Live Server).

## Tác giả

**Nguyễn Tuấn Phi**
- Email: phi471856@gmail.com
