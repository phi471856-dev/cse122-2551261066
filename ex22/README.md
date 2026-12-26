# Bài tập 22 – Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

**Demo:** [https://phi471856-dev.github.io/cse122-2551261066/ex22/](https://phi471856-dev.github.io/cse122-2551261066/ex22/)

## Giới thiệu

Ứng dụng minh họa kỹ thuật **Dark / Light Theme** hiện đại sử dụng biến CSS (`:root` và `body.toi`) kết hợp nút gạt (Toggle Switch) bằng JavaScript, xây dựng bằng **HTML5**, **CSS3** và **JavaScript** thuần.

Giao diện gồm:

- **Thanh đầu trang (`.thanh-dau`):** tiêu đề *“Chế độ Tối / Sáng”* và nút gạt hình viên thuốc (`.cong-gat`, `64px × 32px`).
- **3 thẻ nội dung (`.the`):** giải thích về Biến CSS, Chuyển đổi bằng JavaScript và Chuyển màu mượt.
- **Chân trang (`.trang-thai`):** hiển thị trạng thái chế độ hiện tại với `aria-live="polite"`.

## Tính năng

- Khai báo bảng màu Sáng (`:root`) và ghi đè Tối (`body.toi`).
- Nút gạt `role="switch"` với `aria-checked` và `:focus-visible`.
- Hiệu ứng chuyển màu mượt mà bằng `transition`.
- Giao diện responsive trên màn hình nhỏ (`@media (max-width: 480px)`).

## Kỹ thuật sử dụng

- HTML5 semantic (`<main>`, `<header>`, `<section>`, `<footer>`)
- CSS Custom Properties (`:root`), `transition`, `@media` responsive
- JavaScript `classList.toggle("toi")`

## Ảnh chụp minh họa

<img width="800" alt="Ảnh chụp bài 22" src="images/screenshot.png" />

## Cấu trúc

```text
ex22/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   └── screenshot.png
└── README.md
```

## Cách chạy

1. Mở `ex22/index.html` trực tiếp bằng trình duyệt (Chrome, Edge, Firefox...).
2. Hoặc chạy local server bằng lệnh:

```bash
git clone https://github.com/phi471856-dev/cse122-2551261066.git
cd cse122-2551261066/ex22
python -m http.server 8000
```

## Tác giả

**Nguyễn Tuấn Phi**
- Email: phi471856@gmail.com
