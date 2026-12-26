# Bài tập 20 – Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter

**Demo:** [https://phi471856-dev.github.io/cse122-2551261066/ex20/](https://phi471856-dev.github.io/cse122-2551261066/ex20/)

## Giới thiệu

Ứng dụng thử nghiệm **13 hiệu ứng ảnh** bằng **CSS3 Filter**, **CSS Transform** và **SVG Filter**, xây dựng bằng **HTML5**, **CSS3** và **JavaScript** thuần (không dùng framework hay thư viện ngoài).

Giao diện gồm:

- **Khung trưng bày ảnh (`.khung-anh`):** nền tối `#1c2226`, bo góc `12px`, hiển thị ảnh `images/hoahong.gif` và dòng chữ nghệ thuật *“Special For You”* in nghiêng màu vàng ánh kim chuyển sắc (`linear-gradient` + `background-clip: text`).
- **Thanh điều khiển 13 nút (`.thanh-nut`):** `Gray`, `Xray`, `Invert`, `FlipH`, `FlipV`, `Glow`, `Shadow`, `Bold Shadow`, `DropShadow`, `Blur`, `Wave`, `Mask`, `Alpha`.

## Tính năng

- Mặc định chọn hiệu ứng `Gray` (`grayscale(1)`).
- Bấm nút bất kỳ để làm sáng nút đó (`#0d6efd`) và chuyển hiệu ứng ảnh mượt mà với `transition`.
- Hỗ trợ `:focus-visible` và giao diện responsive trên màn hình nhỏ (`@media (max-width: 480px)`).

## Kỹ thuật sử dụng

- HTML5 semantic (`<main>`, `<section>`, `<nav>`) & SVG `<filter id="song">`
- CSS3 `filter`, `transform`, `linear-gradient`, `background-clip: text`, `:root` variables
- JavaScript Event Delegation

## Ảnh chụp minh họa

<img width="800" alt="Ảnh chụp bài 20" src="images/screenshot.png" />

## Cấu trúc

```text
ex20/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── hoahong.gif
│   └── screenshot.png
└── README.md
```

## Cách chạy

1. Mở `ex20/index.html` trực tiếp bằng trình duyệt (Chrome, Edge, Firefox...).
2. Hoặc chạy local server bằng lệnh:

```bash
git clone https://github.com/phi471856-dev/cse122-2551261066.git
cd cse122-2551261066/ex20
python -m http.server 8000
```

## Tác giả

**Nguyễn Tuấn Phi**
- Email: phi471856@gmail.com
