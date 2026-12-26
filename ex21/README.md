# Bài tập 21 – Bố cục cổng thông tin 4 vùng với CSS Grid Areas

**Demo:** [https://phi471856-dev.github.io/cse122-2551261066/ex21/](https://phi471856-dev.github.io/cse122-2551261066/ex21/)

## Giới thiệu

Trang cổng thông tin 4 vùng (`banner`, `menu`, `main`, `qc`) xây dựng bằng **CSS Grid Areas** (`grid-template-areas`), thay thế hoàn toàn thẻ `<frameset>` cũ.

## Tính năng

- Bố cục 4 vùng rõ rệt: Banner trên cùng, Menu dọc bên trái (`200px`), Nội dung chính ở giữa, Quảng cáo bên phải.
- Responsive tự động gộp về 1 cột trên thiết bị di động (`@media (max-width: 768px)`).

## Kỹ thuật sử dụng

- HTML5 semantic (`<header>`, `<nav>`, `<main>`, `<aside>`, `<section>`)
- CSS Grid (`grid-template-areas`, `grid-area`), CSS Variables (`:root`), `@media` responsive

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
│   └── qcao02.gif
└── README.md
```

## Cách chạy

```bash
git clone https://github.com/phi471856-dev/cse122-2551261066.git
cd cse122-2551261066/ex21
python -m http.server 8000
```

## Tác giả

**Nguyễn Tuấn Phi**
- Email: phi471856@gmail.com
