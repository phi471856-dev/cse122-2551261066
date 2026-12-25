# Bài tập 20 – Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter

**Demo:** [https://phi471856-dev.github.io/cse122-2551261066/ex20/](https://phi471856-dev.github.io/cse122-2551261066/ex20/)

## Giới thiệu

Trang web thử nghiệm **13 hiệu ứng ảnh**, chuyển từ IE Filter cũ sang **CSS3 Filter & Transform** hiện đại.

Giao diện gồm:

- **Khung trưng bày (`.khung-anh`):** nền tối `#1c2226`, bo góc `12px`, hiển thị ảnh hoa hồng `images/rose.gif` và dòng chữ **“Special For You”** in nghiêng, màu vàng ánh kim chuyển sắc.
- **Thanh điều khiển (`.thanh-nut`):** 13 nút Gray, Xray, Invert, FlipH, FlipV, Glow, Shadow, Bold Shadow, DropShadow, Blur, Wave, Mask, Alpha.

## Tính năng

- Mặc định chọn **Gray** (`grayscale(1)`).
- Bấm nút nào thì nút đó sáng màu xanh `#0d6efd` và ảnh đổi sang hiệu ứng tương ứng.
- Chuyển hiệu ứng mượt bằng `transition`.
- Hiệu ứng gợn sóng **Wave** bằng bộ lọc SVG `<filter id="song">`.
- Tắt chuyển động khi người dùng bật `prefers-reduced-motion`.

## Kỹ thuật sử dụng

- HTML5 semantic (`<main>`, `<figure>`, `<figcaption>`, `<button>`)
- CSS `filter`, `transform`, `opacity`, `mask-image`
- `linear-gradient` và `background-clip: text`
- SVG Filter (`feTurbulence`, `feDisplacementMap`)
- JavaScript (`addEventListener`, `dataset`, `aria-pressed`)

## Ảnh chụp minh họa

<img width="800" alt="Ảnh chụp bài 20" src="images/screenshot.png" />

## Cấu trúc

```text
ex20/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── rose.gif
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
