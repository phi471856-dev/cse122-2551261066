# Bài tập 10 – Trang biểu mẫu liên hệ khách hàng

**Demo:** [https://phi471856-dev.github.io/cse122-2551261066/ex10/](https://phi471856-dev.github.io/cse122-2551261066/ex10/)

## Giới thiệu

Trang web biểu mẫu **Liên hệ với chúng tôi**, xây dựng bằng **HTML5** và **CSS3** thuần (không dùng framework hay thư viện ngoài). Giao diện gồm:

- **Phần đầu (`<header>`):** nền xanh ngọc đậm (`#0f766e`), chữ trắng gồm tiêu đề và lời nhắn thời gian phản hồi.
- **Nội dung biểu mẫu (`<form>`):** nằm trong thẻ trắng bo góc đặt giữa màn hình, gồm các trường **Họ và tên**, **Email**, **Số điện thoại**, danh sách chọn **Chủ đề**, ô nhập **Nội dung**, hộp kiểm đồng ý nhận phản hồi cùng hai nút **Gửi liên hệ** và **Nhập lại**.

Công nghệ và kỹ thuật sử dụng:

- HTML5 với các thẻ ngữ nghĩa `<main>`, `<article>`, `<header>`, `<form>` và các điều khiển biểu mẫu chuẩn (`<label>`, `<input>`, `<select>`, `<textarea>`, `<button>`) kèm xác thực `required`
- Flexbox căn giữa thẻ biểu mẫu (`min-height: 100vh`) và bố trí hàng nút/hộp kiểm
- CSS Grid chia 2 cột đều (`.dong-2-cot` với `1fr 1fr`) cho các cặp trường nhập
- Trạng thái tương tác `:focus`, `:hover`, `:active` và `accent-color` cho checkbox
- Responsive bằng `@media (max-width: 600px)` tự động chuyển bố cục 2 cột thành 1 cột trên màn hình nhỏ

## Ảnh chụp minh họa

![Giao diện trang biểu mẫu liên hệ](images/result.jpg)

## Cấu trúc

```text
ex10/
├── index.html          # Nội dung biểu mẫu liên hệ
├── css/
│   └── style.css       # Định dạng giao diện và responsive
├── images/
│   └── result.jpg      # Ảnh chụp kết quả minh họa
└── README.md           # Tài liệu mô tả bài tập
```

## Cách chạy

Dự án không cần cài đặt hay build.

**Cách 1: Mở trực tiếp**

1. Tải hoặc clone repository về máy:

   ```bash
   git clone https://github.com/phi471856-dev/cse122-2551261066.git
   ```

2. Mở file `ex10/index.html` bằng trình duyệt (Chrome, Edge, Firefox...).

**Cách 2: Dùng Live Server (VS Code)**

1. Cài extension **Live Server**.
2. Chuột phải vào `ex10/index.html` → **Open with Live Server**.

## Tùy chỉnh

- Sửa tiêu đề, placeholder hoặc các lựa chọn trong `<select id="chu-de">` trực tiếp tại `index.html`.
- Đổi màu chủ đạo: chỉnh mã màu `#0f766e` (header, nút gửi, viền `:focus`, `accent-color` của checkbox) và `#0d655e` (màu hover nút gửi) trong `css/style.css`.
- Đổi độ rộng tối đa của thẻ biểu mẫu: thay giá trị `max-width` của `.the-form` (mặc định `660px`).
- Đổi ngưỡng chuyển sang 1 cột trên màn hình nhỏ: chỉnh `600px` trong `@media (max-width: 600px)`.

## Tác giả

**Nguyễn Tuấn Phi** (`phi471856-dev`)

- Email: phi471856@gmail.com
