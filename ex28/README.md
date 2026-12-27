# Bài tập 28 – Trình chiếu ảnh Carousel & Tabs (Bootstrap 6)

**Demo:** [https://phi471856-dev.github.io/cse122-2551261066/ex28/](https://phi471856-dev.github.io/cse122-2551261066/ex28/)

## Giới thiệu

Trang giới thiệu hành trình du lịch kết hợp **Carousel** (trình chiếu ảnh) và **Nav Pills / Tabs** (chuyển tab thông tin), xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)** nạp qua CDN và CSS tùy chỉnh.

Giao diện gồm:

- **Tiêu đề trang:** `h1.text-center.fg-primary.fw-bold` hiển thị **"Khám phá điểm đến"** trong khung giới hạn `max-width: 900px`.
- **Bộ trình chiếu ảnh (`#trinh.carousel.carousel-overlay.slide`):** 3 slide (*Vịnh Hạ Long*, *Hang Sơn Đoòng*, *Thác Bản Giốc*) với ảnh cao `360px` (`object-fit: cover`), hộp chú thích phủ đáy nền đen mờ 50% và hàng điều khiển `.carousel-overlay-controls` (nút Trước, 3 chỉ mục slide, nút Tiếp).
- **Thanh chuyển đổi 3 Tab (`ul.nav.nav-pills` + `.tab-content`):** *Giới thiệu*, *Lịch trình*, *Chi phí* căn giữa dưới Carousel, nội dung hiển thị trong `.tab-content.bg-body.border.p-7.mt-5.rounded.shadow-sm`.

## Kỹ thuật sử dụng

- Bootstrap 6 (`6.0.0-alpha.2`) CSS & JS module (`<script type="module">`)
- Carousel overlay với `.carousel-inner`, `.carousel-item.position-relative` và `.carousel-overlay-controls`
- Nav Pills căn giữa (`d-flex justify-content-center mt-9`) dùng `data-bs-toggle="tab"` và `.tab-pane`

## Ảnh chụp minh họa

<img width="800" alt="Ảnh chụp bài 28" src="images/screenshot.png" />

## Cấu trúc

```text
ex28/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
│   └── screenshot.png
└── README.md
```

## Cách chạy

1. Mở `ex28/index.html` bằng trình duyệt (hoặc VS Code Live Server).

## Tác giả

**Nguyễn Tuấn Phi**
- Email: phi471856@gmail.com
