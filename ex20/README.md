# Bài tập 20 – Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter

**Demo:** [https://phi471856-dev.github.io/cse122-2551261066/ex20/](https://phi471856-dev.github.io/cse122-2551261066/ex20/)

## Giới thiệu

Ứng dụng thử nghiệm **13 hiệu ứng ảnh** bằng **CSS3 Filter**, **CSS Transform** và **SVG Filter**, xây dựng bằng **HTML5**, **CSS3** và **JavaScript** thuần.

## Tính năng

- Khung trưng bày nền tối `#1c2226`, bo góc `12px`, chữ nghệ thuật *“Special For You”* ánh kim chuyển sắc (`background-clip: text`).
- 13 nút hiệu ứng: `Gray`, `Xray`, `Invert`, `FlipH`, `FlipV`, `Glow`, `Shadow`, `Bold Shadow`, `DropShadow`, `Blur`, `Wave`, `Mask`, `Alpha`.
- Mặc định chọn `Gray` (`grayscale(1)`); bấm nút bất kỳ để chuyển hiệu ứng mượt mà với `transition`.

## Kỹ thuật sử dụng

- HTML5 semantic (`<main>`, `<section>`, `<nav>`) & SVG `<filter id="song">`
- CSS3 `filter`, `transform`, `linear-gradient`, `background-clip: text`, `:root` variables, `@media` responsive
- JavaScript Event Delegation

## Cấu trúc

```text
ex20/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   └── hoahong.gif
└── README.md
```

## Cách chạy

```bash
git clone https://github.com/phi471856-dev/cse122-2551261066.git
cd cse122-2551261066/ex20
python -m http.server 8000
```

## Tác giả

**Nguyễn Tuấn Phi**
- Email: phi471856@gmail.com
