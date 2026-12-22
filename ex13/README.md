# Bài tập 13 – Đồng hồ số điện tử thời gian thực
**Demo:** [https://phi471856-dev.github.io/cse122-2551261066/ex13/](https://phi471856-dev.github.io/cse122-2551261066/ex13/)

## Giới thiệu

Trang web hiển thị **đồng hồ điện tử** theo định dạng `hh:mm:ss`, xây dựng bằng **HTML5**, **CSS3** và **JavaScript** thuần (không dùng framework hay thư viện ngoài). Giao diện gồm:

- **Khung đồng hồ:** nền đen, bo góc, hiển thị 6 chữ số kiểu LED 7 thanh bằng các ảnh GIF.
- **Dấu hai chấm:** hai ảnh ngăn cách giờ, phút, giây và nhấp nháy mỗi giây.
- **Lời chào:** nền trắng, chữ đỏ cỡ lớn, đổi theo giờ hệ thống (sáng, chiều, tối).

Công nghệ và kỹ thuật sử dụng:

- `setInterval(capNhat, 1000)` để đồng hồ tự nhảy mỗi giây
- `Math.floor(n / 10)` và `n % 10` để tách chữ số hàng chục và hàng đơn vị
- Ánh xạ chữ số sang ảnh `00.gif` đến `09.gif`
- `new Date()` với `getHours()`, `getMinutes()`, `getSeconds()` để lấy giờ máy
- `display: flex` để căn giữa các ảnh số trong khung đồng hồ

## Ảnh chụp minh họa

<img width="800" alt="Ảnh chụp bài 13" src="images/screenshot.png" />

## Cấu trúc

```text
.
├── index.html          # Nội dung trang đồng hồ
├── css/
│   └── style.css       # Định dạng giao diện
├── js/
│   └── script.js       # Cập nhật đồng hồ và lời chào
├── images/
│   ├── 00.gif ... 09.gif  # Ảnh các chữ số LED
│   ├── colon.gif          # Ảnh dấu hai chấm
│   └── screenshot.png     # Ảnh chụp minh họa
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

- Đổi màu khung đồng hồ: sửa `background` của `.dongho` trong `css/style.css`.
- Đổi cỡ chữ số: chỉnh `height` của `.dongho img` (mặc định `90px`).
- Đổi tốc độ nhấp nháy: sửa điều kiện `giay % 2 === 0` trong hàm `capNhat` của `js/script.js`.
- Thay bộ số: đặt ảnh mới vào `images/` với đúng tên `00.gif` đến `09.gif`.

## Tác giả

**Nguyễn Tuấn Phi**

- Email: phi471856@gmail.com
