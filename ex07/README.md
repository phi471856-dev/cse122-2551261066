# Bài tập 07 – Chương trình khuyến mãi dầu gội Double Rich
**Demo:** [https://phi471856-dev.github.io/cse122-2551261066/ex07/](https://phi471856-dev.github.io/cse122-2551261066/ex07/)

## Giới thiệu

Trang web một trang giới thiệu **chương trình khuyến mãi dầu gội Double Rich**, xây dựng bằng **HTML5** và **CSS3** thuần (không dùng framework hay thư viện ngoài). Giao diện gồm:

- **Tiêu đề:** thanh đỏ "Công nghệ dầu gội dưỡng tóc mới" và dải phụ nền hồng nhạt "TỎA SÁNG CÙNG DOUBLE RICH".
- **Nội dung:** hai khối thông tin ngăn cách bằng vạch dọc: *Sản phẩm khuyến mãi*, *Đối tượng tham gia* (kèm ảnh sản phẩm nổi bên phải) và *Cách thức nhận giải*.

Công nghệ và kỹ thuật sử dụng:

- HTML5 với các thẻ ngữ nghĩa `article`, `header`, `section`
- CSS Grid chia 3 cột (`1fr 1px 1fr`), định vị từng khối bằng `grid-column` và `grid-row`
- `float: right` để ảnh nổi và chữ chảy bao quanh
- `box-shadow` tạo khung thẻ nổi khối

## Ảnh chụp minh họa

<img width="842" height="552" alt="image" src="https://github.com/user-attachments/assets/34bbb76b-82ef-4b0a-aabe-4dcf3ba4b512" />

## Cấu trúc

```text
.
├── index.html          # Nội dung trang khuyến mãi
├── css/
│   └── style.css       # Định dạng giao diện
├── images/
│   ├── DoubleRich.jpg  # Ảnh sản phẩm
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

- Sửa nội dung khuyến mãi (sản phẩm, đối tượng, thời hạn, cách nhận giải) trực tiếp trong `index.html`.
- Đổi màu chủ đạo: thay `#C8102E` (thanh tiêu đề, tiêu đề mục) và `#FBE3E8` (dải phụ) trong `css/style.css`.
- Đổi kích thước ảnh sản phẩm: chỉnh `width` của `.anh-sp` (mặc định `150px`).
- Thay ảnh: đặt ảnh mới vào `images/` và cập nhật thuộc tính `src` của thẻ `<img class="anh-sp">`.

## Tác giả

**Nguyễn Tuấn Phi**

- Email: phi471856@gmail.com
