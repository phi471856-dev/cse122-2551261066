# Bài tập 11 – Thư viện ảnh danh thắng Việt Nam

**Demo:** [https://phi471856-dev.github.io/cse122-2551261066/ex11/](https://phi471856-dev.github.io/cse122-2551261066/ex11/)

## Giới thiệu

Trang web **Thư viện ảnh Việt Nam** trưng bày 6 danh thắng tiêu biểu, xây dựng bằng **HTML5** và **CSS3** thuần (không dùng framework hay thư viện ngoài). Giao diện gồm:

- **Phần đầu (`<header class="dau-trang">`):** tiêu đề **Thư viện ảnh Việt Nam** (`#e2e8f0`) và mô tả phụ (`#94a3b8`) căn giữa trên nền tối (`#0f172a`).
- **Lưới thư viện (`.luoi-anh`):** hiển thị 6 thẻ `<figure>` theo bố cục 3 cột × 2 hàng gồm *Vịnh Hạ Long*, *Hang Sơn Đoòng*, *Thác Bản Giốc*, *Fansipan*, *Đồng bằng sông Cửu Long* và *Động Phong Nha*.

Công nghệ và kỹ thuật sử dụng:

- HTML5 với các thẻ ngữ nghĩa `<main>`, `<header>`, `<figure>` và `<figcaption>`
- CSS Grid chia 3 cột đều nhau (`.luoi-anh` với `grid-template-columns: repeat(3, 1fr)` và `gap: 18px`) trong khung `.thu-vien` rộng `1000px` căn giữa bằng `margin: 0 auto`
- Giao diện nền tối (`#0f172a`), thẻ `<figure>` nền `#1e293b`, bo góc `10px`, `overflow: hidden` và đặt `margin: 0` để xóa lề mặc định
- Đồng bộ kích thước 6 ảnh với `width: 100%`, `height: 170px`, `object-fit: cover` và `display: block` để cắt ảnh đồng đều, không méo hình

## Ảnh chụp minh họa

![Giao diện trang thư viện ảnh danh thắng Việt Nam](images/result.jpg)

## Cấu trúc

```text
ex11/
├── index.html                    # Nội dung thư viện ảnh danh thắng
├── css/
│   └── style.css                 # Định dạng giao diện nền tối và lưới ảnh
├── images/
│   ├── 1-vinh-ha-long.jpg        # Hình 1. Vịnh Hạ Long
│   ├── 2-son-doong.jpg           # Hình 2. Hang Sơn Đoòng
│   ├── 3-thac-ban-gioc.jpg       # Hình 3. Thác Bản Giốc
│   ├── 4-fansipan.jpg            # Hình 4. Fansipan
│   ├── 5-mekong.jpg              # Hình 5. Đồng bằng sông Cửu Long
│   ├── 6-phong-nha.jpg           # Hình 6. Động Phong Nha
│   └── result.jpg                # Ảnh chụp kết quả minh họa
└── README.md                     # Tài liệu mô tả bài tập
```

## Cách chạy

Dự án không cần cài đặt hay build.

**Cách 1: Mở trực tiếp**

1. Tải hoặc clone repository về máy:

   ```bash
   git clone https://github.com/phi471856-dev/cse122-2551261066.git
   ```

2. Mở file `ex11/index.html` bằng trình duyệt (Chrome, Edge, Firefox...).

**Cách 2: Dùng Live Server (VS Code)**

1. Cài extension **Live Server**.
2. Chuột phải vào `ex11/index.html` → **Open with Live Server**.

## Tùy chỉnh

- Thêm, bớt danh thắng hoặc sửa chú thích trong từng thẻ `<figure>` / `<figcaption>` trực tiếp tại `index.html`.
- Đổi màu nền và màu chữ: chỉnh `#0f172a` (nền trang), `#1e293b` (nền thẻ `<figure>`), `#e2e8f0` (chữ chính) và `#94a3b8` (mô tả phụ) trong `css/style.css`.
- Đổi số cột hoặc khoảng cách lưới: chỉnh `grid-template-columns` và `gap` của `.luoi-anh` (mặc định `repeat(3, 1fr)` và `18px`).
- Đổi chiều cao đồng nhất của ảnh: chỉnh `height` trong `figure img` (mặc định `170px`).

## Tác giả

**Nguyễn Tuấn Phi** (`phi471856-dev`)

- Email: phi471856@gmail.com
