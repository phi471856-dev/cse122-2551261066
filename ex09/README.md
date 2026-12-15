# Hồ sơ cá nhân (CV) – Nguyễn Văn An

**Demo:** [https://phi471856-dev.github.io/cse122-2551261066/ex09/](https://phi471856-dev.github.io/cse122-2551261066/ex09/)

## Giới thiệu

Trang CV cá nhân một trang, xây dựng bằng **HTML5** và **CSS3** thuần (không dùng framework hay thư viện ngoài). Giao diện chia hai cột:

- **Cột trái:** avatar chữ, họ tên, chức danh và thông tin liên hệ.
- **Cột phải:** giới thiệu bản thân, kỹ năng, học vấn và các liên kết.

Công nghệ và kỹ thuật sử dụng:

- HTML5 với các thẻ ngữ nghĩa `article`, `aside`, `section`
- CSS Grid chia 2 cột (`280px 1fr`), Flexbox căn giữa avatar
- `linear-gradient`, `box-shadow`, `border-radius` để tạo giao diện thẻ hiện đại
- Kỹ năng hiển thị dạng thẻ bo tròn (`border-radius: 999px`)

## Ảnh chụp minh họa

<img width="1917" height="903" alt="image" src="https://github.com/user-attachments/assets/009bc148-1f6b-46a0-90c6-e60ae8b1fc0f" />

## Cấu trúc

```text
.
├── index.html          # Nội dung trang CV
├── css/
│   └── style.css       # Định dạng giao diện
├── images/
│   └── screenshot.png  # Ảnh chụp minh họa
└── README.md           # Tài liệu mô tả dự án
```

## Cách chạy

Dự án không cần cài đặt hay build.

**Cách 1: Mở trực tiếp**

1. Tải hoặc clone repository về máy:

   ```bash
   git clone <đường-dẫn-repository>
   ```

2. Mở file `index.html` bằng trình duyệt (Chrome, Edge, Firefox...).

**Cách 2: Dùng Live Server (VS Code)**

1. Cài extension **Live Server**.
2. Chuột phải vào `index.html` → **Open with Live Server**.

## Tùy chỉnh

- Sửa thông tin cá nhân trực tiếp trong `index.html`.
- Đổi màu chủ đạo: thay `#1565C0` và `#0d3f7a` trong `css/style.css`.
- Thêm/bớt kỹ năng: chỉnh các thẻ `<li>` trong danh sách `.ky-nang`.
- Đổi chữ trong avatar: sửa nội dung thẻ `<div class="avatar">`.

## Tác giả

**Nguyễn Tuấn Phi**

- Email: phi471856@gmail.com
