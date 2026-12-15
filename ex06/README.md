# Bài tập 06 – Các món ngon Hà Nội
**Demo:** [https://phi471856-dev.github.io/cse122-2551261066/ex06/](https://phi471856-dev.github.io/cse122-2551261066/ex06/)

## Giới thiệu

Trang web một trang liệt kê **các món ngon Hà Nội** dưới dạng bảng, xây dựng bằng **HTML5** và **CSS3** thuần (không dùng framework hay thư viện ngoài). Giao diện chia hai cột:

- **Cột trái:** ảnh minh họa món ngon.
- **Cột phải:** bảng gồm số thứ tự (STT) và tên 8 món ăn.

Công nghệ và kỹ thuật sử dụng:

- HTML5 với bảng `table`, `thead`, `tbody`
- CSS Grid chia 2 cột (`220px 1fr`)
- `tbody tr:nth-child(even)` tạo màu xen kẽ giữa các dòng
- `border-collapse`, `box-shadow` để bảng gọn và nổi khối

## Ảnh chụp minh họa

<img width="1917" height="710" alt="image" src="https://github.com/user-attachments/assets/c2d713a7-c0e8-48db-95c3-aa782bc7df1c" />

## Cấu trúc

```text
.
├── index.html               # Nội dung trang
├── css/
│   └── style.css            # Định dạng giao diện
├── images/
│   ├── mon-ngon-ha-noi.jpg  # Ảnh minh họa món ngon
│   └── screenshot.png       # Ảnh chụp minh họa
└── README.md                # Tài liệu mô tả bài tập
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

- Thêm hoặc bớt món ăn: chỉnh các dòng `<tr>` trong `<tbody>` của `index.html`.
- Đổi màu chủ đạo: thay `#E65100` (tiêu đề và hàng đầu bảng) và `#FAF3E0` (màu nền trang) trong `css/style.css`.
- Đổi màu dòng xen kẽ: chỉnh `#F7F3EA` ở quy tắc `tbody tr:nth-child(even)`.
- Đổi độ rộng cột ảnh: chỉnh `grid-template-columns` của `.bo-cuc` (mặc định `220px 1fr`).

## Tác giả

**Nguyễn Tuấn Phi**

- Email: phi471856@gmail.com
