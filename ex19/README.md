# Bài tập 19 – Trang địa danh “Mũi Né – Huyền bí và quyến rũ”

**Demo:** [https://phi471856-dev.github.io/cse122-2551261066/ex19/](https://phi471856-dev.github.io/cse122-2551261066/ex19/)

## Giới thiệu

Trang web giới thiệu địa danh **“Mũi Né – Huyền bí và quyến rũ”**, xây dựng bằng **HTML5** và **CSS3** hiện đại.

Giao diện gồm:

- **Cột trái (`300px`):** ảnh đồi cát `images/muine.jpg` bo góc `8px` và có đổ bóng (`box-shadow`).
- **Cột phải (`1fr`):**
  - Tiêu đề **“Mũi Né – Huyền bí và quyến rũ”** màu vàng đồng `#C9A227`, cỡ `28px`, có hiệu ứng bóng đổ kép (`text-shadow`).
  - Khung nội dung viền nét đứt màu cam (`2px dashed #E07B00`), bo góc `8px`, gồm 2 đoạn văn giới thiệu và tô nổi bật từ khóa địa danh (**Phan Thiết**, **Hòn Rơm**).

## Tính năng

- Bố cục 2 cột ảnh trái – chữ phải bằng CSS Grid (`grid-template-columns: 300px 1fr`).
- Hiệu ứng bóng đổ kép (`text-shadow`) cho tiêu đề và `box-shadow` cho ảnh minh họa.
- Khung nội dung viền nét đứt (`2px dashed #E07B00`) và tô nổi bật từ khóa địa danh.
- Giao diện responsive trên màn hình nhỏ (`@media (max-width: 720px)`).

## Kỹ thuật sử dụng

- HTML5 semantic (`<main>`, `<article>`, `<figure>`, `<section>`, `<header>`)
- CSS Variables (`:root`), CSS Grid và Media Queries
- `text-shadow`, `box-shadow` và `border: 2px dashed`

## Ảnh chụp minh họa

<img width="800" alt="Ảnh chụp bài 19" src="images/screenshot.png" />

## Cấu trúc

```text
ex19/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── muine.jpg
│   └── screenshot.png
└── README.md
```

## Cách chạy

1. Mở `ex19/index.html` trực tiếp bằng trình duyệt (Chrome, Edge, Firefox...).
2. Hoặc chạy local server bằng lệnh:

```bash
git clone https://github.com/phi471856-dev/cse122-2551261066.git
cd cse122-2551261066/ex19
python -m http.server 8000
```

## Tác giả

**Nguyễn Tuấn Phi**
- Email: phi471856@gmail.com
