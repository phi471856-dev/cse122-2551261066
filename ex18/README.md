# Bài tập 18 – Bài viết “Bông điên điển” & Danh sách ẩm thực 2 cột

**Demo:** [https://phi471856-dev.github.io/cse122-2551261066/ex18/](https://phi471856-dev.github.io/cse122-2551261066/ex18/)

## Giới thiệu

Trang web trình bày bài viết ẩm thực **“Bông điên điển – Món ngon mùa nước nổi”** kèm hộp chuyên đề **“Hương vị miền Nam”**, xây dựng bằng **HTML5** và **CSS3** hiện đại.

Giao diện gồm:

- **Tiêu đề chính 2 dòng (`<h1>`):** dòng trên *“Bông điên điển”* cỡ `30px` đậm, dòng dưới *“Món ngon mùa nước nổi”* cỡ `0.6em` nét thường, màu cam đậm `#E65100`.
- **Phần bài viết (`.cot-bai`):** bố cục 2 cột tỉ lệ `2fr 1fr`, `gap: 24px`:
  - Cột trái: 2 đoạn văn giới thiệu, đoạn đầu tiên có chữ cái đầu rơi (Drop Cap) chữ **M** cỡ `3rem` màu `#E65100`.
  - Cột phải: ảnh `images/diendien.jpg` bo góc `8px`.
- **Hộp phụ (`<aside class="huong-vi">`):** viền xanh lá `2px solid #2E7D32`, nền `#f4fbf4`, tiêu đề xanh in nghiêng, danh sách 7 đặc sản chia thành 2 cột bằng `columns: 2`.

## Tính năng

- Bố cục bài báo 2 cột bằng CSS Grid (`grid-template-columns: 2fr 1fr`).
- Chữ cái đầu rơi chỉ áp dụng cho đoạn văn đầu tiên nhờ `.cot-bai p:first-of-type::first-letter`.
- Danh sách đặc sản tự động chia 2 cột bằng `columns: 2`.
- Giao diện responsive trên màn hình nhỏ (`@media (max-width: 640px)`).

## Kỹ thuật sử dụng

- HTML5 semantic (`<main>`, `<article>`, `<header>`, `<section>`, `<figure>`, `<aside>`)
- CSS Variables (`:root`), CSS Grid, CSS Multi-column Layout (`columns: 2`)
- Pseudo-element `::first-letter` kết hợp `:first-of-type`

## Ảnh chụp minh họa

<img width="800" alt="Ảnh chụp bài 18" src="images/screenshot.png" />

## Cấu trúc

```text
ex18/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── diendien.jpg
│   └── screenshot.png
└── README.md
```

## Cách chạy

1. Mở `ex18/index.html` trực tiếp bằng trình duyệt (Chrome, Edge, Firefox...).
2. Hoặc chạy local server bằng lệnh:

```bash
git clone https://github.com/phi471856-dev/cse122-2551261066.git
cd cse122-2551261066/ex18
python -m http.server 8000
```

## Tác giả

**Nguyễn Tuấn Phi**
- Email: phi471856@gmail.com
