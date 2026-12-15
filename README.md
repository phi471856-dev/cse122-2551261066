

**Demo:** [https://phi471856-dev.github.io/cse122-2551261066/ex01/](https://phi471856-dev.github.io/cse122-2551261066/ex01/)

## Giới thiệu

Trang web một trang hiển thị bài thơ **BỐN MÙA**, xây dựng bằng **HTML5** và **CSS3** thuần (không dùng framework hay thư viện ngoài). Giao diện gồm:

- **Tiêu đề:** chữ in hoa màu đỏ trên nền hồng nhạt, căn giữa.
- **Nội dung:** ba khổ thơ chữ nghiêng, phối màu xanh dương / đỏ xen kẽ, phân tách bằng đường kẻ ngang.

Công nghệ và kỹ thuật sử dụng:

- HTML5 với thẻ ngữ nghĩa `article`
- Biến CSS (`:root`) để quản lý bảng màu
- Flexbox căn giữa hộp thơ theo cả chiều ngang và chiều dọc
- `text-transform`, `border`, `hr` tuỳ biến để tạo điểm nhấn

## Ảnh chụp minh họa

![Giao diện bài thơ Bốn mùa](images/screenshot.png)
<img width="1917" height="931" alt="image" src="https://github.com/user-attachments/assets/12887995-d290-4931-a1d6-84e21a55bda6" /># Bài tập 01 – Bài thơ BỐN MÙA>
              

## Cấu trúc

```text
.
├── index.html          # Nội dung bài thơ
├── css/
│   └── style.css       # Định dạng giao diện
├── images/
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

- Sửa nội dung bài thơ trực tiếp trong `index.html`.
- Đổi bảng màu: chỉnh các biến trong `:root` của `css/style.css`:
  - `--color-red`: `#D40000`
  - `--color-blue`: `#0033CC`
  - `--title-bg`: `#FFD9E6`
  - `--box-bg`: `#FFFDE7`
- Đổi độ rộng hộp thơ: thay giá trị `width` của `.poem-box` (mặc định `640px`).

## Tác giả

**phi471856-dev**

- Email: phi471856@gmail.com
