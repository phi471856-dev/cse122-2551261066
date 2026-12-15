# Bài tập 04 – Trang giới thiệu thành phố Đà Nẵng

**Demo:** <https://phi471856-dev.github.io/cse122-2551261066/ex04/>

## Giới thiệu

Trang web một trang giới thiệu về **Đà Nẵng – Thành phố đáng sống**, xây dựng bằng **HTML5** và **CSS3** thuần (không dùng framework hay thư viện ngoài). Giao diện gồm:

* **Tiêu đề chính:** Thiết kế 2 dòng chữ in hoa màu xanh da trời đậm (`#1565C0`), căn giữa.
* **Ảnh banner ngang:** Hiển thị toàn cảnh thành phố Đà Nẵng về đêm, bo góc `8px` và giới hạn chiều cao `280px`.
* **Thanh tiêu đề phụ:** Dải băng ngang nền xanh `#1565C0`, chữ trắng, căn lề phải.
* **Nội dung bài viết:** Hai đoạn văn mô tả cảnh đẹp và ẩm thực Đà Nẵng, làm nổi bật các địa danh bằng thẻ `<strong>` kết hợp hiệu ứng chữ cái đầu rơi (Drop Cap) màu đỏ (`#C62828`).

Công nghệ và kỹ thuật sử dụng:

* HTML5 với các thẻ ngữ nghĩa (`main`, `h1`, `h2`, `p`, `strong`)
* Kết hợp `<h1>` và `<span>` (`display: block`) để tạo tiêu đề 2 dòng phân cấp kích thước
* Thuộc tính `object-fit: cover` giúp ảnh banner không bị méo tỷ lệ
* Pseudo-element `p::first-letter` kết hợp `float: left` để tạo hiệu ứng Drop Cap
* Căn chỉnh bố cục và khoảng cách chuẩn xác bằng Box Model (`margin`, `padding`, `border-radius`)

## Ảnh chụp minh họa

![Giao diện trang giới thiệu thành phố Đà Nẵng](images/screenshot.png)

## Cấu trúc

```text
.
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
   git clone <đường-dẫn-repository>
   ```

2. Mở file `index.html` bằng trình duyệt (Chrome, Edge, Firefox...).

**Cách 2: Dùng Live Server (VS Code)**

1. Cài extension **Live Server**.
2. Chuột phải vào `index.html` → **Open with Live Server**.

## Tùy chỉnh

* Sửa nội dung bài viết hoặc thay đổi đường dẫn ảnh banner trực tiếp trong `index.html`.
* Đổi bảng màu và thông số hiển thị trong `css/style.css`:
  * Màu tiêu đề chính & nền thanh tiêu đề phụ: `#1565C0`
  * Màu chữ cái đầu đoạn (Drop Cap): `#C62828`
  * Chiều cao tối đa của ảnh banner (`.anh-banner`): `max-height: 280px`
  * Độ rộng khung chứa bài viết (`.container`): `max-width: 720px`

## Tác giả

**phi471856-dev**

* Email: phi471856@gmail.com