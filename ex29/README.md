# Bài tập 29 – Bảng dữ liệu sinh viên & Phân trang (Bootstrap 6)

**Demo:** [https://phi471856-dev.github.io/cse122-2551261066/ex29/](https://phi471856-dev.github.io/cse122-2551261066/ex29/)

## Giới thiệu

Trang **Bảng kết quả học tập** kèm huy hiệu trạng thái và thanh phân trang, xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)** nạp qua CDN (JS dạng module ES).

Giao diện gồm:

- **Thanh tiêu đề & huy hiệu học kỳ:** `h4.fw-bold.mb-0` ("Bảng kết quả học tập") và `span.badge.badge-lg.theme-primary` ("Học kỳ 2 - 2026").
- **Bảng dữ liệu đáp ứng (`.table-responsive > table.table.table-striped.table-hover.align-middle`):**
  - Đầu bảng `<thead data-bs-theme="dark">` gồm 6 cột: `#`, `Mã SV`, `Họ và tên`, `Lớp`, `Điểm TB`, `Trạng thái`.
  - 5 dòng dữ liệu sinh viên kèm huy hiệu `.badge.theme-success` (**Đạt**) và `.badge.theme-warning` (**Thi lại**).
- **Thanh phân trang (`nav[aria-label] > ul.pagination.justify-content-center.mb-0`):** nút Trước (disabled), trang 1 (active), 2, 3 và nút Sau, có `<script type="module">` chuyển trạng thái `.active` khi bấm trang 1, 2, 3.

## Kỹ thuật sử dụng

- Bootstrap 6 (`6.0.0-alpha.2`) CSS & JS module (`<script type="module">`)
- `.table-responsive`, `.table-striped`, `.table-hover`, `.align-middle`, `<thead data-bs-theme="dark">`
- `.badge`, `.badge-lg`, `.theme-primary`, `.theme-success`, `.theme-warning`
- `.pagination` kết hợp JavaScript module chuyển trang `.active`

## Ảnh chụp minh họa

<img width="800" alt="Ảnh chụp bài 29" src="images/screenshot.png" />

## Cấu trúc

```text
ex29/
├── index.html
├── css/
│   └── style.css
├── images/
│   └── screenshot.png
└── README.md
```

## Cách chạy

1. Mở `ex29/index.html` bằng trình duyệt (hoặc VS Code Live Server).

## Tác giả

**Nguyễn Tuấn Phi**
- Email: phi471856@gmail.com
