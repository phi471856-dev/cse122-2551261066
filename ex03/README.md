# Bài tập 03 – Vịnh Hạ Long, Kỳ quan thiên nhiên thế giới
**Demo:** [https://phi471856-dev.github.io/cse122-2551261066/ex03/](https://phi471856-dev.github.io/cse122-2551261066/ex03/)


## Giới thiệu

Trang bài viết một trang giới thiệu **Vịnh Hạ Long**, xây dựng bằng **HTML5** và **CSS3** thuần (không dùng framework hay thư viện ngoài). Giao diện gồm:

- **Nền trang:** gradient xanh biển từ nhạt đến đậm, nội dung nằm trong thẻ trắng bán trong suốt ở giữa màn hình.
- **Bài viết:** tiêu đề căn giữa, đoạn sapo nền xanh đậm chữ nghiêng, phần thân bài có chữ cái đầu to và ảnh nổi bên phải.

Công nghệ và kỹ thuật sử dụng:

- HTML5 với thẻ ngữ nghĩa `article`
- Flexbox căn giữa thẻ bài viết
- `linear-gradient`, `box-shadow`, `border-radius` để tạo giao diện thẻ hiện đại
- Pseudo-element `::first-letter` tạo chữ cái đầu đoạn (drop cap)
- `float: right` để ảnh nổi và chữ chảy bao quanh

## Ảnh chụp minh họa

<img width="1296" height="881" alt="image" src="https://github.com/user-attachments/assets/9a910b73-2e41-4754-8b6e-61c6a7b1fd64" />


## Cấu trúc

```text
.
├── index.html            # Nội dung bài viết
├── css/
│   └── style.css         # Định dạng giao diện
├── images/
│   ├── vinhhalong.jpg    # Ảnh nổi trong bài viết
│   └── screenshot.png    # Ảnh chụp minh họa
└── README.md             # Tài liệu mô tả bài tập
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

- Sửa nội dung bài viết trực tiếp trong `index.html`.
- Đổi màu chủ đạo: thay `#0b3d5c` trong `css/style.css` (tiêu đề, sapo, chữ cái đầu đoạn).
- Đổi màu nền trang: chỉnh `#7ec8e3` và `#0a5c8a` trong `linear-gradient` của `body`.
- Thêm hoặc bớt đoạn văn: thêm/xoá các thẻ `<p class="than-bai">`.
- Thay ảnh: đặt ảnh mới vào `images/` và cập nhật thuộc tính `src` của thẻ `<img class="anh-noi">`.

## Tác giả

**Nguyễn Tuấn Phi**

- Email: phi471856@gmail.com
