# Bài tập 25 – Trang du lịch với Navbar & Grid (Bootstrap 6)

**Demo:** [https://phi471856-dev.github.io/cse122-2551261066/ex25/](https://phi471856-dev.github.io/cse122-2551261066/ex25/)

## Giới thiệu

Trang chủ giới thiệu các điểm đến du lịch của **CSE.TLU Travel**, xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)** nạp qua CDN và CSS tùy chỉnh.

Giao diện gồm:

- **Thanh điều hướng (`.navbar.lg:navbar-expand.bg-primary`):** nền xanh dương, `data-bs-theme="dark"`, menu điều hướng (*Trang chủ*, *Điểm đến*, *Liên hệ*) thu gọn thành Drawer trên màn hình hẹp.
- **Khối Hero Banner:** nằm trong `.container.py-7`, khối `.p-7.mb-7.bg-white.rounded-5.shadow-sm` với tiêu đề **Khám phá Việt Nam**.
- **Danh sách 3 địa danh (`.row.g-7` + `.md:col-4`):** *Vịnh Hạ Long*, *Thác Bản Giốc*, *Đỉnh Fansipan* trong `.card.h-100.shadow-sm` đồng chiều cao.
- **Chân trang (`<footer>`):** nền tối `.bg-black.fg-white.text-center.py-5.mt-7`, hiển thị `© 2026 CSE.TLU - Bootstrap 6`.

## Kỹ thuật sử dụng

- Bootstrap 6 (`6.0.0-alpha.2`) CSS & JS module (`<script type="module">`)
- Navbar Drawer (`<dialog class="drawer drawer-end">`)
- Hệ thống lưới 12 cột với tiền tố breakpoint (`.row.g-7`, `.md:col-4`)
- Card đồng chiều cao (`.card.h-100`) và `.card-img-top { height: 180px; object-fit: cover; }`

## Ảnh chụp minh họa

<img width="800" alt="Ảnh chụp bài 25" src="images/screenshot.png" />

## Cấu trúc

```text
ex25/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── 4-fansipan.jpg
│   └── screenshot.png
└── README.md
```

## Cách chạy

1. Mở `ex25/index.html` bằng trình duyệt (hoặc VS Code Live Server).

## Tác giả

**Nguyễn Tuấn Phi**
- Email: phi471856@gmail.com
