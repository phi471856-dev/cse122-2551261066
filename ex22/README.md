# Bài tập 22 – Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

**Demo:** [https://phi471856-dev.github.io/cse122-2551261066/ex22/](https://phi471856-dev.github.io/cse122-2551261066/ex22/)

## Giới thiệu

Ứng dụng minh họa kỹ thuật **Dark / Light Theme** sử dụng biến CSS (`:root` và `body.toi`) kết hợp nút gạt (Toggle Switch) bằng JavaScript.

## Tính năng

- Khai báo bảng màu Sáng (`:root`) và Tối (`body.toi`).
- Nút gạt hình viên thuốc (`64px × 32px`) với `role="switch"` và `aria-checked`.
- Hiệu ứng chuyển màu mượt mà bằng `transition`.

## Kỹ thuật sử dụng

- HTML5 semantic (`<main>`, `<header>`, `<section>`, `<footer>`)
- CSS Custom Properties (`:root`), `transition`, `@media` responsive
- JavaScript `classList.toggle("toi")`

## Cấu trúc

```text
ex22/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── README.md
```

## Cách chạy

```bash
git clone https://github.com/phi471856-dev/cse122-2551261066.git
cd cse122-2551261066/ex22
python -m http.server 8000
```

## Tác giả

**Nguyễn Tuấn Phi**
- Email: phi471856@gmail.com
