# Bài tập 05 – Trang giới thiệu Công ty Hoa tươi Nhân Ái

**Demo:** [https://phi471856-dev.github.io/cse122-2551261066/ex05/](https://phi471856-dev.github.io/cse122-2551261066/ex05/)

## Giới thiệu

Trang web một trang giới thiệu **Công ty Hoa tươi Nhân Ái**, xây dựng bằng **HTML5** và **CSS3** thuần (không dùng framework hay thư viện ngoài). Giao diện chia hai cột:

- **Cột trái:** ảnh bông hồng minh họa.
- **Cột phải:** tên công ty, mục **1. Giới thiệu** (danh sách chấm vuông), mục **2. Liên hệ** (danh sách chấm tròn) và dòng bản quyền ở cuối trang.

Công nghệ và kỹ thuật sử dụng:

- HTML5 với các thẻ danh sách `ul`, `li` và thẻ `footer`
- CSS Grid chia 2 cột (`220px 1fr`)
- `list-style-type: square` và `circle` để đổi kiểu dấu đầu dòng
- Nhãn tiêu đề mục `display: inline-block` với nền hồng nhạt

## Ảnh chụp minh họa

<img width="1240" height="370" alt="image" src="https://github.com/user-attachments/assets/3d7c9411-f305-4210-98a9-7c5d42b87043" />


## Cấu trúc

```text
.
├── index.html          # Nội dung trang giới thiệu
├── css/
│   └── style.css       # Định dạng giao diện
├── images/
│   ├── hoa-hong.png    # Ảnh bông hồng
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

- Sửa thông tin công ty (ngày thành lập, số điện thoại, địa chỉ) trực tiếp trong `index.html`.
- Đổi màu tiêu đề: thay `#C2185B` ở quy tắc `h1` trong `css/style.css`.
- Đổi màu nhãn mục: chỉnh `#FFC0CB` trong `.nhan-muc`.
- Đổi kiểu dấu đầu dòng: sửa `list-style-type` của `.ds-vuong` và `.ds-tron` (ví dụ `disc`, `square`, `circle`).
- Đổi độ rộng cột ảnh: chỉnh `grid-template-columns` của `.bo-cuc-2-cot` (mặc định `220px 1fr`).

## Tác giả

**Nguyễn Tuấn Phi**

- Email: phi471856@gmail.com
