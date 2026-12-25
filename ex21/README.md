# Bài tập 21 – Bố cục cổng thông tin 4 vùng với CSS Grid Areas

**Demo:** [https://phi471856-dev.github.io/cse122-2551261066/ex21/](https://phi471856-dev.github.io/cse122-2551261066/ex21/)

## Giới thiệu

Trang web cổng thông tin **“Hệ thống bài tập Lập trình Web”**, xây dựng bằng **HTML5** và **CSS Grid Areas** thay thế hoàn toàn thẻ `<frameset>` cũ.

Giao diện gồm 4 vùng:

- **Banner trên cùng (`grid-area: banner`):** nền đỏ `#C62828` kết hợp ảnh nền `images/Nen_banner.jpg`, hiển thị logo `images/LogoTT.gif` và tiêu đề **“Hệ thống bài tập Lập trình Web”**.
- **Menu dọc bên trái (`grid-area: menu`, `200px`):** nền chuyển sắc đỏ `#C62828` → `#8E0000` gồm 4 mục liên kết.
- **Nội dung chính (`grid-area: main`):** tiêu đề **“Bài tập HTML cơ bản”**, thanh chủ đề màu vàng (`• Đảo chuỗi • Phân tích chuỗi • Tìm và thay thế`) và khung đề bài.
- **Quảng cáo bên phải (`grid-area: qc`):** hiển thị 2 ảnh `images/Qcao01.gif` và `images/Qcao02.gif`.

## Tính năng

- Bố cục 4 vùng rõ ràng bằng `grid-template-areas: "banner banner banner" "menu main qc"`.
- Menu chuyển sắc đỏ `#C62828` → `#8E0000` có hiệu ứng hover.
- Thanh chủ đề `.topic-bar` gọn trên 1 hàng với `flexbox`.
- Responsive tự động gộp về 1 cột trên màn hình nhỏ (`@media (max-width: 768px)`).

## Kỹ thuật sử dụng

- HTML5 semantic (`<header>`, `<nav>`, `<main>`, `<section>`, `<aside>`)
- CSS Grid (`grid-template-areas`, `grid-template-columns`, `grid-template-rows`)
- Flexbox và Media Queries

## Ảnh chụp minh họa

<img width="800" alt="Ảnh chụp bài 21" src="images/screenshot.png" />

## Cấu trúc

```text
ex21/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── LogoTT.gif
│   ├── Nen_banner.jpg
│   ├── Qcao01.gif
│   ├── Qcao02.gif
│   └── screenshot.png
└── README.md
