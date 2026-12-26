# Bài tập 22 – Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

**Demo:** [https://phi471856-dev.github.io/cse122-2551261066/ex22/](https://phi471856-dev.github.io/cse122-2551261066/ex22/)

## Giới thiệu

Trang web minh họa kỹ thuật chuyển đổi giao diện **Sáng / Tối (Dark / Light Theme)** hiện đại, xây dựng bằng **HTML5**, **CSS3** và **JavaScript** thuần (không dùng framework hay thư viện ngoài, không sử dụng ảnh ngoài).

Giao diện gồm:

- **Thanh đầu trang (`.thanh-dau`):** bố cục Flexbox căn hai đầu, bên trái là tiêu đề **"Chế độ Tối / Sáng"**, bên phải là nút gạt hình viên thuốc (`.cong-gat`, `64px × 32px`) có chấm tròn trắng trượt mượt khi bật/tắt.
- **Hệ thống biến màu CSS (Custom Properties):**
  - Chế độ Sáng (`:root`): `--nen: #ffffff`, `--chu: #0f172a`, `--vien: #e2e8f0`, `--nhan: #2563eb`, `--the: #f1f5f9`.
  - Chế độ Tối (`body.toi`): `--nen: #0f172a`, `--chu: #e2e8f0`, `--vien: #334155`, `--nhan: #60a5fa`, `--the: #1e293b`.
- **Danh sách thẻ nội dung (`.danh-sach-the`):** gồm 3 thẻ (`.the`) giải thích về biến CSS, chuyển đổi bằng JavaScript và hiệu ứng chuyển màu mượt `transition`.
- **Dòng trạng thái (`.trang-thai`):** tự động cập nhật thông báo theo chế độ hiện tại (*TỐI* hoặc *SÁNG*).

## Kỹ thuật sử dụng

- HTML5 semantic kết hợp thuộc tính trợ năng `role="switch"`, `aria-checked`, `aria-label` cho nút gạt
- CSS Variables (`:root` và ghi đè qua `body.toi`) để quản lý bảng màu tập trung
- CSS Flexbox để căn chỉnh thanh đầu trang và danh sách thẻ
- CSS `transition` cho màu nền, màu chữ, màu viền và `transform: translateX(32px)` của nút gạt
- JavaScript sử dụng `classList.toggle("toi")` trên `<body>` để chuyển đổi giao diện và cập nhật trạng thái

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
Tác giả

Nguyễn Tuấn Phi

Email: phi471856@gmail.com