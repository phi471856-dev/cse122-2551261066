# Bài tập 05 – Trang Khám phá Việt Nam
**Demo:** [https://phi471856-dev.github.io/cse122-2551261066/ex05/](https://phi471856-dev.github.io/cse122-2551261066/ex05/)


## Giới thiệu

Trang web giới thiệu **Khám phá Việt Nam**, xây dựng bằng **HTML5**, **CSS3** và thư viện **Bootstrap** (nạp qua CDN). Giao diện chia làm các khu vực:

- **Header:** thanh điều hướng (navbar) có logo, các liên kết, menu thả xuống và ô tìm kiếm.
- **Main:** carousel (trình chiếu ảnh) với nút điều khiển trước / sau.
- **Footer:** chân trang.

Công nghệ và kỹ thuật sử dụng:

- HTML5 với các thẻ ngữ nghĩa `header`, `main`, `footer`
- Bootstrap (CSS và JS bundle) qua CDN: `navbar`, `carousel`, `drawer`
- Tệp `css/style.css` để tuỳ chỉnh giao diện riêng

## Ảnh chụp minh họa

![Giao diện trang Khám phá Việt Nam](images/screenshot.png)

## Cấu trúc

```text
.
├── index.html          # Nội dung trang
├── css/
│   └── style.css       # Định dạng giao diện tuỳ chỉnh
├── images/
│   └── screenshot.png  # Ảnh chụp minh họa
└── README.md           # Tài liệu mô tả bài tập
```

## Cách chạy

Dự án không cần cài đặt hay build, nhưng cần kết nối Internet để tải Bootstrap từ CDN.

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

- Sửa tên thương hiệu và các liên kết menu trong thẻ `<nav>` của `index.html`.
- Thay ảnh trong carousel: đặt ảnh vào `images/` và đổi thuộc tính `src` của các thẻ `<img>` trong `.carousel-inner`.
- Thêm hoặc bớt slide: thêm/xoá các khối `<div class="carousel-item">`.
- Đổi giao diện riêng: chỉnh các quy tắc trong `css/style.css`.

## Tác giả

**phi471856-dev**

- Email: phi471856@gmail.com
