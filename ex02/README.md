# Bài tập 02 – Banner giới thiệu Vạn Lý Trường Thành
**Demo:** [https://phi471856-dev.github.io/cse122-2551261066/ex02/](https://phi471856-dev.github.io/cse122-2551261066/ex02/)


## Giới thiệu

Trang web một trang giới thiệu **Vạn Lý Trường Thành** dưới dạng banner, xây dựng bằng **HTML5** và **CSS3** thuần (không dùng framework hay thư viện ngoài). Giao diện gồm:

- **Banner:** khung rộng 820px, nền gradient vàng đồng, chữ trắng, bo góc và đổ bóng.
- **Nội dung:** tiêu đề căn giữa có đổ bóng chữ, các đoạn văn căn đều hai bên, ảnh minh họa nổi bên phải để chữ bao quanh.

Công nghệ và kỹ thuật sử dụng:

- HTML5 với bố cục banner một khối
- `linear-gradient` tạo nền chuyển màu
- `float: right` để ảnh nổi và chữ chảy bao quanh
- `text-shadow`, `box-shadow`, `border-radius` để tạo giao diện thẻ hiện đại
- `text-align: justify` căn đều văn bản

## Ảnh chụp minh họa

<img width="1042" height="557" alt="image" src="https://github.com/user-attachments/assets/be2f4b3f-514b-4171-b8a5-999d3be6cc8d" />

## Cấu trúc

```text
.
├── index.html          # Nội dung trang banner
├── css/
│   └── style.css       # Định dạng giao diện
├── images/
│   ├── greatwall.jpg   # Ảnh nổi trong bài viết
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
- Đổi màu nền banner: thay `#C9A227` và `#A8861B` trong `linear-gradient` của `.banner` ở `css/style.css`.
- Đổi kích thước hoặc vị trí ảnh: chỉnh `width` và `float` của `.anh-noi` (đổi `right` thành `left` để ảnh nổi bên trái).
- Thay ảnh: đặt ảnh mới vào `images/` và cập nhật thuộc tính `src` của thẻ `<img>`.

## Tác giả

**Nguyễn Tuấn Phi**

- Email: phi471856@gmail.com
