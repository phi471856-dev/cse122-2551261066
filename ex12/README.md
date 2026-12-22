# Bài tập 12 – Ứng dụng In lịch tờ theo Ngày – Tháng – Năm

**Demo:** <https://phi471856-dev.github.io/cse122-2551261066/ex12/>

## Giới thiệu

Trang web mô phỏng **tờ lịch bloc truyền thống** kết hợp biểu mẫu tra cứu theo Ngày – Tháng – Năm, xây dựng bằng **HTML5**, **CSS3** và **JavaScript** thuần (không dùng framework hay thư viện ngoài). Giao diện gồm:

* **Tờ lịch bloc:** khung rộng 420px, nền trắng mờ trên ảnh nền lặp `Nen.gif`, hiển thị 4 dòng căn giữa gồm Năm (`#C62828`), Tháng (`#1565C0`), Số ngày cỡ lớn 52px (`#C62828`) và Thứ trong tuần (`#1565C0`).
* **Lời chào theo buổi:** in nghiêng màu đỏ `#C62828`, tự động lấy giờ thực tế của máy tính (`Chào buổi sáng!`, `Chào buổi chiều!`, `Chào buổi tối!`).
* **Biểu mẫu tra cứu:** viền xanh `2px solid #1565C0`, gồm 3 ô nhập số (Ngày, Tháng, Năm) và nút **In lịch** cập nhật tờ lịch ngay lập tức mà không tải lại trang.

Công nghệ và kỹ thuật sử dụng:

* HTML5 với cấu trúc ngữ nghĩa cho tờ lịch và biểu mẫu tra cứu
* `new Date(year, monthIndex, day)` và kiểm tra ngày/tháng/năm hợp lệ (kể cả năm nhuận)
* `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })` để lấy tên thứ tiếng Việt tự động
* Xử lý sự kiện `submit` và chặn tải lại trang bằng `event.preventDefault()`
* CSS3 Flexbox, `box-shadow`, `border-radius` và ảnh nền lặp `background-repeat: repeat`

## Ảnh chụp minh họa

<img width="1042" height="557" alt="Ảnh chụp giao diện Bài 12" src="images/screenshot.png" />

## Cấu trúc

```text
.
├── index.html          # Nội dung trang ứng dụng in lịch tờ
├── css/
│   └── style.css       # Định dạng giao diện tờ lịch và biểu mẫu
├── js/
│   └── script.js       # Logic tính thứ, lời chào theo buổi và xử lý submit
├── images/
│   ├── Nen.gif         # Ảnh nền lặp lại cho trang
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

2. Mở file `ex12/index.html` bằng trình duyệt (Chrome, Edge, Firefox...).

**Cách 2: Dùng Live Server (VS Code)**

1. Cài extension **Live Server**.
2. Chuột phải vào `ex12/index.html` → **Open with Live Server**.

## Tùy chỉnh

* Đổi ngày/tháng/năm mặc định: chỉnh thuộc tính `value` của các ô `#input-ngay`, `#input-thang`, `#input-nam` trong `index.html`.
* Đổi màu chữ hoặc viền: chỉnh các mã màu `#C62828` (đỏ) và `#1565C0` (xanh dương) trong `css/style.css`.
* Thay ảnh nền: đặt ảnh mới vào `images/` và cập nhật đường dẫn `background-image: url("../images/...")` trong `css/style.css`.

## Tác giả

**Nguyễn Tuấn Phi**

* Email: phi471856@gmail.com