# Bài tập 01 – Bài thơ BỐN MÙA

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

<img width="930" height="622" alt="image" src="https://github.com/user-attachments/assets/bf5d43e4-8a36-4423-a223-433edc37538e" />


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

**Nguyễn Tuấn Phi**

- Email: phi471856@gmail.com
# Bài tập 02 – Banner giới thiệu Vạn Lý Trường Thành
**Demo:** [https://phi471856-dev.github.io/cse122-2551261066/ex01/](https://phi471856-dev.github.io/cse122-2551261066/ex02/)


## Giới thiệu

Trang web một trang giới thiệu **Vạn Lý Trường Thành** dưới dạng banner, xây dựng bằng **HTML5** và **CSS3** thuần (không dùng framework hay thư viện ngoài). Giao diện gồm:

- **Banner:** khung rộng 820px, nền gradient vàng đồng, chữ trắng, bo góc và đổ bóng.
- **Nội dung:** tiêu đề căn giữa có đổ bóng chữ, các đoạn văn căn đều hai bên, ảnh minh họa nổi bên phải để chữ bao quanh.

Công nghệ và kỹ thuật sử dụng:

- HTML5 với bố cục banner một khối
- `linear-gradient` tạo nền chuyển màu
- `float: right` để ảnh nổi và chữ chảy bao quanh
- `text-shadow`, `box-shadow`, `border-radius` để tạo giao diện thẻ hiện đại
- `text-align: justify` căn đều văn bản

## Ảnh chụp minh họa

<img width="1042" height="557" alt="image" src="https://github.com/user-attachments/assets/be2f4b3f-514b-4171-b8a5-999d3be6cc8d" />

## Cấu trúc

```text
.
├── index.html          # Nội dung trang banner
├── css/
│   └── style.css       # Định dạng giao diện
├── images/
│   ├── greatwall.jpg   # Ảnh nổi trong bài viết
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

- Sửa nội dung giới thiệu trực tiếp trong `index.html`.
- Đổi màu nền banner: thay `#C9A227` và `#A8861B` trong `linear-gradient` của `.banner` ở `css/style.css`.
- Đổi kích thước hoặc vị trí ảnh: chỉnh `width` và `float` của `.anh-noi` (đổi `right` thành `left` để ảnh nổi bên trái).
- Thay ảnh: đặt ảnh mới vào `images/` và cập nhật thuộc tính `src` của thẻ `<img>`.

## Tác giả

**Nguyễn Tuấn Phi**

- Email: phi471856@gmail.com
# Bài tập 03 – Vịnh Hạ Long, Kỳ quan thiên nhiên thế giới
**Demo:** [https://phi471856-dev.github.io/cse122-2551261066/ex01/](https://phi471856-dev.github.io/cse122-2551261066/ex03/)
## Giới thiệu

Trang bài viết một trang giới thiệu **Vịnh Hạ Long**, xây dựng bằng **HTML5** và **CSS3** thuần (không dùng framework hay thư viện ngoài). Giao diện gồm:

- **Nền trang:** gradient xanh biển từ nhạt đến đậm, nội dung nằm trong thẻ trắng bán trong suốt ở giữa màn hình.
- **Bài viết:** tiêu đề căn giữa, đoạn sapo nền xanh đậm chữ nghiêng, phần thân bài có chữ cái đầu to và ảnh nổi bên phải.

Công nghệ và kỹ thuật sử dụng:

- HTML5 với thẻ ngữ nghĩa `article`
- Flexbox căn giữa thẻ bài viết
- `linear-gradient`, `box-shadow`, `border-radius` để tạo giao diện thẻ hiện đại
- Pseudo-element `::first-letter` tạo chữ cái đầu đoạn (drop cap)
- `float: right` để ảnh nổi và chữ chảy bao quanh

## Ảnh chụp minh họa

<img width="1296" height="881" alt="image" src="https://github.com/user-attachments/assets/9a910b73-2e41-4754-8b6e-61c6a7b1fd64" />


## Cấu trúc

```text
.
├── index.html            # Nội dung bài viết
├── css/
│   └── style.css         # Định dạng giao diện
├── images/
│   ├── vinhhalong.jpg    # Ảnh nổi trong bài viết
│   └── screenshot.png    # Ảnh chụp minh họa
└── README.md             # Tài liệu mô tả bài tập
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

- Sửa nội dung bài viết trực tiếp trong `index.html`.
- Đổi màu chủ đạo: thay `#0b3d5c` trong `css/style.css` (tiêu đề, sapo, chữ cái đầu đoạn).
- Đổi màu nền trang: chỉnh `#7ec8e3` và `#0a5c8a` trong `linear-gradient` của `body`.
- Thêm hoặc bớt đoạn văn: thêm/xoá các thẻ `<p class="than-bai">`.
- Thay ảnh: đặt ảnh mới vào `images/` và cập nhật thuộc tính `src` của thẻ `<img class="anh-noi">`.

## Tác giả

**Nguyễn Tuấn Phi**

- Email: phi471856@gmail.com


