# Bài tập 27 – Trang sản phẩm du lịch với Card, Modal & Accordion (Bootstrap 6)

**Demo:** [https://phi471856-dev.github.io/cse122-2551261066/ex27/](https://phi471856-dev.github.io/cse122-2551261066/ex27/)

## Giới thiệu

Trang **Danh lam thắng cảnh** kết hợp 3 thành phần tương tác của **Bootstrap 6 (`6.0.0-alpha.2`)**: lưới **Card**, hộp thoại **Dialog** (`<dialog>`) và **Accordion** dựng trên `<details>`.

Giao diện gồm:

- **Tiêu đề trang:** `h2.text-center.fg-danger` hiển thị **"Danh lam thắng cảnh"**.
- **Lưới 3 thẻ địa danh (`.row.g-7`, `.sm:col-6.lg:col-4`):**
  - **Hang Sơn Đoòng** (`images/2-son-doong.jpg`)
  - **Đồng bằng sông Cửu Long** (`images/5-mekong.jpg`)
  - **Động Phong Nha** (`images/6-phong-nha.jpg`)
  - Mỗi thẻ `.card.h-100.shadow-sm` có ảnh `.card-img-top` cao `175px` (`object-fit: cover`) và nút **Chi tiết** mở hộp thoại `#md` kèm `data-title` / `data-info`.
- **Khối Accordion (`#ac`):** 2 mục `<details class="accordion-item" name="ac">` (*Kinh nghiệm du lịch* mở mặc định, *Chi phí dự kiến* đóng mặc định).
- **Hộp thoại chi tiết (`<dialog class="dialog" id="md">`):** lắng nghe sự kiện `show.bs.dialog` trong `<script type="module">` để cập nhật `#mdTitle` và `#mdBody` theo địa danh được chọn.

## Kỹ thuật sử dụng

- Bootstrap 6 (`6.0.0-alpha.2`) CSS & JS module (`<script type="module">`)
- Lưới responsive `.row.g-7`, `.sm:col-6.lg:col-4` và `.card.h-100`
- `<details name="ac">` + `<summary class="accordion-header">` + `svg.accordion-icon`
- `<dialog class="dialog" id="md">` với sự kiện `show.bs.dialog` và `event.relatedTarget`

## Ảnh chụp minh họa

<img width="800" alt="Ảnh chụp bài 27" src="images/screenshot.png" />

## Cấu trúc

```text
ex27/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── 2-son-doong.jpg
│   ├── 5-mekong.jpg
│   ├── 6-phong-nha.jpg
│   └── screenshot.png
└── README.md
```

## Cách chạy

1. Mở `ex27/index.html` bằng trình duyệt (hoặc VS Code Live Server).

## Tác giả

**Nguyễn Tuấn Phi**
- Email: phi471856@gmail.com
