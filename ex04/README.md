# Bài tập 04 – Trang giới thiệu thành phố Đà Nẵng

**Demo:** [https://phi471856-dev.github.io/cse122-2551261066/ex04/](https://phi471856-dev.github.io/cse122-2551261066/ex04/)

## Giới thiệu

Trang web giới thiệu thành phố **Đà Nẵng – Thành phố đáng sống**, xây dựng bằng **HTML5** và **CSS3** thuần (không dùng framework hay thư viện ngoài). Giao diện gồm:

- **Tiêu đề chính 2 dòng:** in hoa màu xanh da trời đậm (`#1565C0`), căn giữa (`<h1>` kết hợp `<span>` dạng khối).
- **Ảnh banner toàn cảnh:** hiển thị toàn chiều rộng khung bài viết, bo góc `8px`, cắt ảnh cân đối bằng `object-fit: cover`.
- **Thanh tiêu đề phụ:** dải băng ngang nền xanh `#1565C0`, chữ trắng, căn lề phải (*"Cầu Rồng – biểu tượng sông Hàn"*).
- **Nội dung bài viết:** hai đoạn văn giới thiệu địa danh và ẩm thực Đà Nẵng, nổi bật với chữ cái đầu rơi (Drop Cap) màu đỏ (`#C62828`) và các địa danh in đậm.

Công nghệ và kỹ thuật sử dụng:

- HTML5 với thẻ ngữ nghĩa `<main>`, `<h1>`, `<h2>`, `<strong>`
- Định dạng tiêu đề 2 dòng bằng `<span>` với `display: block` và `text-transform: uppercase`
- Xử lý hình ảnh responsive với `max-height: 280px` và `object-fit: cover`
- Pseudo-element `p::first-letter` kết hợp `float: left` tạo hiệu ứng Drop Cap

## Ảnh chụp minh họa

<img width="1917" height="907" alt="image" src="https://github.com/user-attachments/assets/0a2223e4-7d95-4924-be40-e6c1e9c9c95a" />

## Cấu trúc

```text
ex04/
├── index.html          # Nội dung trang giới thiệu Đà Nẵng
├── css/
│   └── style.css       # Định dạng giao diện
├── images/
│   ├── da-nang.jpg     # Ảnh banner toàn cảnh Đà Nẵng
│   └── screenshot.png  # Ảnh chụp minh họa
└── README.md           # Tài liệu mô tả bài tập
```

## Cách chạy

Dự án không cần cài đặt hay build.

**Cách 1: Mở trực tiếp**

1. Tải hoặc clone repository về máy:

   ```bash
   git clone https://github.com/phi471856-dev/cse122-2551261066.git
   ```

2. Mở file `ex04/index.html` bằng trình duyệt (Chrome, Edge, Firefox...).

**Cách 2: Dùng Live Server (VS Code)**

1. Cài extension **Live Server**.
2. Chuột phải vào `ex04/index.html` → **Open with Live Server**.

## Tùy chỉnh

- Sửa nội dung văn bản trực tiếp trong `index.html`.
- Thay ảnh banner: thay thế tệp `images/da-nang.jpg` (giữ nguyên tên tệp hoặc cập nhật thuộc tính `src` trong `index.html`).
- Đổi bảng màu trong `css/style.css`:
  - Màu xanh chủ đạo (tiêu đề & thanh phụ): `#1565C0`
  - Màu đỏ chữ cái đầu rơi (Drop Cap): `#C62828`
- Đổi độ rộng khung bài viết: thay giá trị `max-width` của `.container` (mặc định `720px`).

## Tác giả

**phi471856-dev**

- Email: phi471856@gmail.com
