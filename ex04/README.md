# Bài tập 04 – Trang giới thiệu thành phố Đà Nẵng

**Demo:** [https://phi471856-dev.github.io/cse122-2551261066/ex04/](https://phi471856-dev.github.io/cse122-2551261066/ex04/)

## Giới thiệu

Trang web một trang giới thiệu **Đà Nẵng – Thành phố đáng sống**, xây dựng bằng **HTML5** và **CSS3** thuần (không dùng framework hay thư viện ngoài). Giao diện gồm:

- **Tiêu đề:** tên thành phố in hoa, căn giữa, kèm dòng phụ "Thành phố đáng sống".
- **Ảnh banner:** ảnh toàn cảnh thành phố về đêm, bo góc.
- **Nội dung:** hai đoạn giới thiệu có chữ cái đầu to màu đỏ, xen giữa là dải chú thích nền xanh căn phải.

Công nghệ và kỹ thuật sử dụng:

- HTML5 với các thẻ `h1`, `span`, `strong`, `img`
- Pseudo-element `::first-letter` kết hợp `float: left` tạo chữ cái đầu đoạn (drop cap)
- `text-transform: uppercase` và `display: block` cho tiêu đề chính / phụ
- `object-fit: cover`, `border-radius` cho ảnh banner

## Ảnh chụp minh họa

![Giao diện trang giới thiệu Đà Nẵng](images/screenshot.png)

## Cấu trúc

```text
.
├── index.html          # Nội dung trang giới thiệu
├── css/
│   └── style.css       # Định dạng giao diện
├── images/
│   ├── danang.jpg      # Ảnh banner thành phố
│   └── screenshot.png  # Ảnh chụp minh họa
└── README.md           # Tài liệu mô tả bài tập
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

- Sửa nội dung giới thiệu trực tiếp trong `index.html`.
- Đổi màu chủ đạo: thay `#1565C0` (tiêu đề, dải chú thích) và `#C62828` (chữ cái đầu đoạn) trong `css/style.css`.
- Đổi kích thước chữ cái đầu đoạn: chỉnh `font-size` ở quy tắc `::first-letter` (mặc định `3rem`).
- Thay ảnh banner: đặt ảnh mới vào `images/` và cập nhật thuộc tính `src` của `<img class="anh-banner">`.

## Tác giả

**phi471856-dev**

- Email: phi471856@gmail.com
