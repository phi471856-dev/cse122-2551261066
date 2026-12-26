# Bài tập 23 – Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

**Demo:** [https://phi471856-dev.github.io/cse122-2551261066/ex23/](https://phi471856-dev.github.io/cse122-2551261066/ex23/)

## Giới thiệu

Trang web hiển thị thư viện 6 ảnh danh thắng Việt Nam theo dạng lưới 3 cột, xây dựng bằng **HTML5** và **CSS3** thuần (không dùng framework hay thư viện ngoài).

Giao diện gồm:

- **Phần đầu trang (`.thanh-dau`):** căn giữa với tiêu đề **"Thư viện ảnh — Hiệu ứng Hover"** và dòng mô tả hướng dẫn rê chuột.
- **Lưới ảnh 3 cột (`.luoi-anh`):** hiển thị 6 bức ảnh danh thắng (*Vịnh Hạ Long*, *Hang Sơn Đoòng*, *Thác Bản Giốc*, *Fansipan*, *Đồng bằng sông Cửu Long*, *Động Phong Nha*), tự động co giãn responsive trên tablet/mobile.
- **Ô ảnh (`.o-anh`):** bo góc `12px`, đổ bóng mềm, cắt tràn khung bằng `overflow: hidden`; ảnh bên trong cao `180px` (`object-fit: cover`) và phóng to mượt mà khi rê chuột (`.o-anh:hover img { transform: scale(1.12); }`).
- **Lớp phủ chú thích (`.lop-phu`):** đặt ở đáy mỗi ảnh bằng `position: absolute` với nền chuyển sắc `linear-gradient` từ trong suốt xuống tối để chữ trắng nổi bật rõ ràng.

## Kỹ thuật sử dụng

- HTML5 semantic (`<main>`, `<header>`, `<section>`, `<figure>`, `<figcaption>`)
- CSS Grid 3 cột (`grid-template-columns: repeat(3, 1fr)`) kết hợp media query responsive
- Cắt tràn khung ảnh với `overflow: hidden` và cân chỉnh tỉ lệ ảnh với `object-fit: cover`
- Hiệu ứng phóng to mượt khi rê chuột bằng `transform: scale(1.12)` và `transition`
- Lớp phủ chú thích dùng `position: absolute` và nền `linear-gradient`

## Ảnh chụp minh họa

<img width="800" alt="Ảnh chụp bài 23" src="images/screenshot.png" />

## Cấu trúc

```text
ex23/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-hang-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
│   ├── 4-fansipan.jpg
│   ├── 5-dong-bang-song-cuu-long.jpg
│   ├── 6-phong-nha.jpg
│   └── screenshot.png
└── README.md
```

## Cách chạy

1. Mở `ex23/index.html` bằng trình duyệt (Chrome, Edge, Firefox...).
2. Hoặc dùng VS Code Live Server: chuột phải `ex23/index.html` → **Open with Live Server**.

## Tác giả

**Nguyễn Tuấn Phi**
- Email: phi471856@gmail.com
