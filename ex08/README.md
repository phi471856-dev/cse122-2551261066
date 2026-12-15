# Bài tập 08 – Trang tin "Ai? Cái gì? Ở đâu? …"

**Demo:** [https://phi471856-dev.github.io/cse122-2551261066/ex08/](https://phi471856-dev.github.io/cse122-2551261066/ex08/)

## Giới thiệu

Trang tin tổng hợp nhiều chuyên mục, xây dựng bằng **HTML5** và **CSS3** thuần (không dùng framework hay thư viện ngoài). Giao diện chia hai phần:

- **Cột trái (sidebar):** menu **CHUYÊN MỤC** gồm các liên kết nhảy đến từng mục trong trang.
- **Cột phải (nội dung chính):** 4 chuyên mục *Tình yêu và gia đình*, *Sức khỏe*, *Ẩm thực*, *Âm nhạc*; mỗi bài viết gồm tiêu đề, mô tả ngắn và ảnh minh họa bên phải.

Công nghệ và kỹ thuật sử dụng:

- HTML5 với các thẻ ngữ nghĩa `header`, `nav`, `main`, `section`, `article`
- Liên kết neo (`#id`) kết hợp `scroll-behavior: smooth` để cuộn mượt đến từng chuyên mục
- CSS Grid chia 2 cột cho khung trang (`210px 1fr`) và cho từng bài viết (`1fr 140px`)
- `object-fit: cover` giúp ảnh minh họa giữ đúng tỉ lệ khung 140×92px

## Ảnh chụp minh họa

<img width="1917" height="908" alt="image" src="https://github.com/user-attachments/assets/34f1694a-0c72-4344-a399-08c423bc67b1" />

## Cấu trúc

```text
.
├── index.html              # Nội dung trang tin
├── css/
│   └── style.css           # Định dạng giao diện
├── images/
│   ├── traucau.jpg         # Ảnh bài "Trầu cau"
│   ├── comtrua.jpg         # Ảnh bài "Bữa cơm gia đình"
│   ├── Suc_khoe_03.jpg     # Ảnh bài "Dinh dưỡng"
│   ├── nosmoke.jpg         # Ảnh bài "Bỏ thuốc lá"
│   ├── Am_thuc.jpg         # Ảnh mục "Ẩm thực"
│   ├── nhac_thieu_nhi.jpg  # Ảnh mục "Nhạc thiếu nhi"
│   ├── Nhac_dan_ca.jpg     # Ảnh mục "Dân ca"
│   └── screenshot.png      # Ảnh chụp minh họa
└── README.md               # Tài liệu mô tả bài tập
```

> **Lưu ý:** Tên ảnh phân biệt chữ hoa, chữ thường (ví dụ `Suc_khoe_03.jpg`, `Nhac_dan_ca.jpg`), cần giữ đúng như trong `index.html`.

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

- Sửa tiêu đề, mô tả bài viết trực tiếp trong `index.html`.
- Thêm chuyên mục mới: thêm một mục `<li><a href="#id-moi">...</a></li>` trong `<nav>` và một khối `<section id="id-moi">` trong `<main>`.
- Thêm bài viết: thêm một khối `<article>` gồm `.noi-dung` và thẻ `<img>` vào chuyên mục tương ứng.
- Đổi màu chủ đạo: thay `#1668C1` (tiêu đề, thanh tiêu đề mục, liên kết) trong `css/style.css`.
- Đổi độ rộng sidebar hoặc kích thước ảnh: chỉnh `grid-template-columns` của `.khung` (mặc định `210px 1fr`) và `width`, `height` của `article img` (mặc định `140px × 92px`).

## Tác giả

**Nguyễn Tuấn Phi**

- Email: phi471856@gmail.com
