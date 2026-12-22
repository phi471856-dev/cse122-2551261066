# Bài tập 14 – Trang chuyên đề 6 Kỳ quan thiên nhiên Việt Nam

**Demo:** [https://phi471856-dev.github.io/cse122-2551261066/ex14/](https://phi471856-dev.github.io/cse122-2551261066/ex14/)

## Giới thiệu

Trang web giới thiệu 6 kỳ quan thiên nhiên Việt Nam, xây dựng bằng **HTML5**, **CSS3** và **JavaScript** thuần (không dùng framework hay thư viện ngoài).

Giao diện gồm:

- **Dải tiêu đề:** nền xanh lá đậm `#2E7D32`, chữ vàng `#FFEB3B`, căn giữa.
- **Đoạn dẫn nhập:** chữ xanh đậm `#1b5e20`, in nghiêng, có đường kẻ ngăn cách bên dưới.
- **Lưới 3 cột × 2 hàng:** 6 thẻ kỳ quan; mỗi thẻ có ảnh cao `150px` (`object-fit: cover`), viền đáy xanh lá `3px solid #2E7D32`, tiêu đề đánh số 1–6 và mô tả.

## Kỹ thuật sử dụng

- HTML5 semantic (`header`, `main`, `article`)
- CSS Grid 3 cột (`grid-template-columns: repeat(3, 1fr)`)
- JavaScript render thẻ từ mảng dữ liệu đối tượng
- Ảnh đặt tên chữ thường, đường dẫn tương đối (`images/...`)

## Ảnh chụp minh họa

<img width="800" alt="Ảnh chụp bài 14" src="images/screenshot.png" />

## Cấu trúc

```text
ex14/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── 4-fansipan.jpg
│   ├── 5-mekong.jpg
│   ├── 6-phong-nha.jpg
│   └── screenshot.png
└── README.md
```

## Cách chạy

1. Mở `ex14/index.html` bằng trình duyệt (Chrome, Edge, Firefox...).
2. Hoặc dùng VS Code Live Server: chuột phải `ex14/index.html` → **Open with Live Server**.

## Tác giả

**Nguyễn Tuấn Phi**
- Email: phi471856@gmail.com
