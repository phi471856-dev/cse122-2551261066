# Bài tập 21 – Bố cục cổng thông tin 4 vùng với CSS Grid Areas

**Demo:** [https://phi471856-dev.github.io/cse122-2551261066/ex21/](https://phi471856-dev.github.io/cse122-2551261066/ex21/)

## Giới thiệu

Trang cổng thông tin 4 vùng (`banner`, `menu`, `main`, `qc`) xây dựng bằng **CSS Grid Areas** (`grid-template-areas`), thay thế hoàn toàn thẻ `<frameset>` lỗi thời.

Giao diện gồm:

- **Vùng Banner (`grid-area: banner`):** kéo dài 3 cột, nền đỏ `#C62828` kết hợp ảnh nền `images/nen-banner.jpg`, logo `images/logott.gif` và tiêu đề *“Hệ thống bài tập Lập trình Web”*.
- **Vùng Menu (`grid-area: menu`):** rộng `200px`, nền chuyển sắc đỏ `#C62828 → #8E0000`, gồm 4 liên kết.
- **Vùng Main (`grid-area: main`):** hiển thị nội dung bài tập và thanh tab vàng.
- **Vùng Quảng cáo (`grid-area: qc`):** hiển thị `images/qcao01.gif` và `images/qcao02.gif`.

## Tính năng

- Bố cục 4 vùng rõ rệt bằng `grid-template-areas: "banner banner banner" "menu main qc"`.
- Responsive tự động gộp về 1 cột trên thiết bị di động (`@media (max-width: 768px)`).
- Hỗ trợ `:focus-visible` cho các liên kết trong menu.

## Kỹ thuật sử dụng

- HTML5 semantic (`<header>`, `<nav>`, `<main>`, `<aside>`, `<section>`)
- CSS Grid (`grid-template-areas`, `grid-area`), CSS Variables (`:root`), `@media` responsive

## Ảnh chụp minh họa

<img width="800" alt="Ảnh chụp bài 21" src="images/screenshot.png" />

## Cấu trúc

```text
ex21/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── logott.gif
│   ├── nen-banner.jpg
│   ├── qcao01.gif
│   ├── qcao02.gif
│   └── screenshot.png
└── README.md
```

## Cách chạy

1. Mở `ex21/index.html` trực tiếp bằng trình duyệt (Chrome, Edge, Firefox...).
2. Hoặc chạy local server bằng lệnh:

```bash
git clone https://github.com/phi471856-dev/cse122-2551261066.git
cd cse122-2551261066/ex21
python -m http.server 8000
```

## Tác giả

**Nguyễn Tuấn Phi**
- Email: phi471856@gmail.com
