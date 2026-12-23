# Bài tập 16 – Ứng dụng Quản lý danh sách việc cần làm (To-do List)

**Demo:** [https://phi471856-dev.github.io/cse122-2551261066/ex16/](https://phi471856-dev.github.io/cse122-2551261066/ex16/)

## Giới thiệu

Ứng dụng quản lý danh sách việc cần làm (To-do List), xây dựng bằng **HTML5**, **CSS3** và **JavaScript** thuần (không dùng framework hay thư viện ngoài).

Giao diện gồm:

- **Phần đầu (`<header>`):** nền tím đậm `#6d28d9`, chữ trắng, tiêu đề *“Danh sách việc cần làm”* và mô tả phụ.
- **Thanh nhập liệu (`<form class="thanh-nhap">`):** gồm ô `<input>` và nút **Thêm** (`#6d28d9`), hỗ trợ nhấn `Enter` hoặc bấm nút để thêm công việc.
- **Danh sách công việc (`<ul class="danh-sach">`):** mỗi mục gồm ô đánh dấu vuông bo góc (`.o-kiem`), tên công việc (`.ten-viec`) và nút **Xoá** (`.nut-xoa` nền `#fde2e2`, chữ `#b91c1c`).
- **Chân danh sách (`<footer class="chan-trang">`):** tự động cập nhật thống kê `Còn X việc chưa hoàn thành`.

## Tính năng

- Thêm công việc mới bằng nút **Thêm** hoặc phím `Enter`, tự động xóa trắng ô nhập và giữ focus.
- Bật/tắt trạng thái hoàn thành (`.done`) khi bấm vào dòng công việc hoặc ô vuông `.o-kiem`.
- Xóa công việc khỏi danh sách bằng nút **Xoá**.
- Tự động đếm và cập nhật số việc chưa hoàn thành với `aria-live="polite"`.
- Giao diện responsive trên màn hình nhỏ (`@media (max-width: 480px)`) và hỗ trợ `:focus-visible`.

## Kỹ thuật sử dụng

- HTML5 semantic (`<main>`, `<article>`, `<header>`, `<section>`, `<footer>`)
- CSS Variables (`:root`), Flexbox và Media Queries
- JavaScript quản lý mảng trạng thái, render DOM và Event Delegation

## Ảnh chụp minh họa

<img width="800" alt="Ảnh chụp bài 16" src="images/screenshot.png" />

## Cấu trúc

```text
ex16/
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

1. Mở `ex16/index.html` trực tiếp bằng trình duyệt (Chrome, Edge, Firefox...).
2. Hoặc chạy local server bằng lệnh:

```bash
git clone https://github.com/phi471856-dev/cse122-2551261066.git
cd cse122-2551261066/ex16
python -m http.server 8000
```

## Tác giả

**Nguyễn Tuấn Phi**
- Email: phi471856@gmail.com
