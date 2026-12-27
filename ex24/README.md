# Bài tập 24 – Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)

**Demo:** [https://phi471856-dev.github.io/cse122-2551261066/ex24/](https://phi471856-dev.github.io/cse122-2551261066/ex24/)

## Giới thiệu

Trang web hiển thị bảng giá khoá học gồm 3 gói dịch vụ (**Starter**, **Pro**, **Team**), xây dựng bằng **HTML5** và **CSS3** thuần (không nạp Bootstrap, không dùng ảnh ngoài).

Giao diện gồm:

- **Phần đầu trang (`.thanh-dau`):** căn giữa với tiêu đề **"Bảng giá khoá học"** và dòng mô tả ngắn.
- **Lưới 3 cột (`.bang-gia`):**
  - **Starter (CƠ BẢN):** `0 đ` — *12 bài HTML/CSS*, *Video hướng dẫn*, *Hỗ trợ qua email*, nút **Bắt đầu**.
  - **Pro (PHỔ BIẾN NHẤT — gói nổi bật ở giữa):** `499 k/tháng` — *30 bài HTML/CSS/JS*, *Bootstrap 6*, *Chấm bài + phản hồi*, *Hỗ trợ 1-1*, nút **Đăng ký ngay** nền tím chàm `#4f46e5` chữ trắng.
  - **Team (NÂNG CAO):** `1.2 tr/tháng` — *Mọi quyền lợi gói Pro*, *Dự án nhóm*, *Mentor riêng*, nút **Liên hệ**.
- **Làm nổi bật gói giữa (`.plan.hot`):** viền `2px solid #4f46e5`, nhấc cao thẻ bằng `transform: translateY(-10px)` và đổ bóng màu `rgba(79, 70, 229, 0.22)`.
- **Responsive:** trên màn hình hẹp (`<= 768px`), lưới tự động chuyển thành 1 cột và bỏ hiệu ứng `translateY` của gói Pro.

## Kỹ thuật sử dụng

- HTML5 semantic (`<main>`, `<header>`, `<section>`, `<article>`, `<ul>`, `<li>`)
- CSS Grid 3 cột (`grid-template-columns: repeat(3, 1fr)`) kết hợp media query responsive
- Flexbox dọc trong mỗi thẻ với `flex: 1` cho danh sách quyền lợi để cả 3 nút nằm thẳng hàng ở đáy
- Hiệu ứng chuyển động mượt với `transform` và `box-shadow` khi hover

## Ảnh chụp minh họa

<img width="800" alt="Ảnh chụp bài 24" src="images/screenshot.png" />

## Cấu trúc

```text
ex24/
├── index.html
├── css/
│   └── style.css
├── images/
│   └── screenshot.png
└── README.md
```

## Cách chạy

1. Mở `ex24/index.html` bằng trình duyệt (Chrome, Edge, Firefox...).
2. Hoặc dùng VS Code Live Server: chuột phải `ex24/index.html` → **Open with Live Server**.

## Tác giả

**Nguyễn Tuấn Phi**
- Email: phi471856@gmail.com
