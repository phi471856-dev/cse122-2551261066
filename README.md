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
<img width="930" height="622" alt="image" src="https://github.com/user-attachments/assets/eb9fb6fd-8c7f-4741-9e8f-b991460e7a8c" />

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
**Demo:** [https://phi471856-dev.github.io/cse122-2551261066/ex02/](https://phi471856-dev.github.io/cse122-2551261066/ex02/)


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
**Demo:** [https://phi471856-dev.github.io/cse122-2551261066/ex03/](https://phi471856-dev.github.io/cse122-2551261066/ex03/)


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
# Bài tập 03 – Vịnh Hạ Long, Kỳ quan thiên nhiên thế giới
**Demo:** [https://phi471856-dev.github.io/cse122-2551261066/ex03/](https://phi471856-dev.github.io/cse122-2551261066/ex03/)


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

![Ảnh chụp minh họa](images/screenshot.png)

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
# Bài tập 07 – Chương trình khuyến mãi dầu gội Double Rich
**Demo:** [https://phi471856-dev.github.io/cse122-2551261066/ex07/](https://phi471856-dev.github.io/cse122-2551261066/ex07/)

## Giới thiệu

Trang web một trang giới thiệu **chương trình khuyến mãi dầu gội Double Rich**, xây dựng bằng **HTML5** và **CSS3** thuần (không dùng framework hay thư viện ngoài). Giao diện gồm:

- **Tiêu đề:** thanh đỏ "Công nghệ dầu gội dưỡng tóc mới" và dải phụ nền hồng nhạt "TỎA SÁNG CÙNG DOUBLE RICH".
- **Nội dung:** hai khối thông tin ngăn cách bằng vạch dọc: *Sản phẩm khuyến mãi*, *Đối tượng tham gia* (kèm ảnh sản phẩm nổi bên phải) và *Cách thức nhận giải*.

Công nghệ và kỹ thuật sử dụng:

- HTML5 với các thẻ ngữ nghĩa `article`, `header`, `section`
- CSS Grid chia 3 cột (`1fr 1px 1fr`), định vị từng khối bằng `grid-column` và `grid-row`
- `float: right` để ảnh nổi và chữ chảy bao quanh
- `box-shadow` tạo khung thẻ nổi khối

## Ảnh chụp minh họa

<img width="842" height="552" alt="image" src="https://github.com/user-attachments/assets/34bbb76b-82ef-4b0a-aabe-4dcf3ba4b512" />

## Cấu trúc

```text
.
├── index.html          # Nội dung trang khuyến mãi
├── css/
│   └── style.css       # Định dạng giao diện
├── images/
│   ├── DoubleRich.jpg  # Ảnh sản phẩm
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

- Sửa nội dung khuyến mãi (sản phẩm, đối tượng, thời hạn, cách nhận giải) trực tiếp trong `index.html`.
- Đổi màu chủ đạo: thay `#C8102E` (thanh tiêu đề, tiêu đề mục) và `#FBE3E8` (dải phụ) trong `css/style.css`.
- Đổi kích thước ảnh sản phẩm: chỉnh `width` của `.anh-sp` (mặc định `150px`).
- Thay ảnh: đặt ảnh mới vào `images/` và cập nhật thuộc tính `src` của thẻ `<img class="anh-sp">`.

## Tác giả

**Nguyễn Tuấn Phi**

- Email: phi471856@gmail.com
# Bài tập 08 – Trang tin "Ai? Cái gì? Ở đâu? …"

**Demo:** [https://phi471856-dev.github.io/cse122-2551261066/ex08/](https://phi471856-dev.github.io/cse122-2551261066/ex08/)

## Giới thiệu

Trang tin tổng hợp nhiều chuyên mục, xây dựng bằng **HTML5** và **CSS3** thuần (không dùng framework hay thư viện ngoài). Giao diện chia hai phần:

- **Cột trái (sidebar):** menu **CHUYÊN MỤC** gồm các liên kết nhảy đến từng mục trong trang.
- **Cột phải (nội dung chính):** 4 chuyên mục *Tình yêu và gia đình*, *Sức khỏe*, *Ẩm thực*, *Âm nhạc*; mỗi bài viết gồm tiêu đề, mô tả ngắn và ảnh minh họa bên phải.

Công nghệ và kỹ thuật sử dụng:

- HTML5 với các thẻ ngữ nghĩa `header`, `nav`, `main`, `section`, `article`
- Liên kết neo (`#id`) kết hợp `scroll-behavior: smooth` để cuộn mượt đến từng chuyên mục
- CSS Grid chia 2 cột cho khung trang (`210px 1fr`) và cho từng bài viết (`1fr 140px`)
- `object-fit: cover` giúp ảnh minh họa giữ đúng tỉ lệ khung 140×92px

## Ảnh chụp minh họa

<img width="1917" height="908" alt="image" src="https://github.com/user-attachments/assets/34f1694a-0c72-4344-a399-08c423bc67b1" />

## Cấu trúc

```text
.
├── index.html              # Nội dung trang tin
├── css/
│   └── style.css           # Định dạng giao diện
├── images/
│   ├── traucau.jpg         # Ảnh bài "Trầu cau"
│   ├── comtrua.jpg         # Ảnh bài "Bữa cơm gia đình"
│   ├── Suc_khoe_03.jpg     # Ảnh bài "Dinh dưỡng"
│   ├── nosmoke.jpg         # Ảnh bài "Bỏ thuốc lá"
│   ├── Am_thuc.jpg         # Ảnh mục "Ẩm thực"
│   ├── nhac_thieu_nhi.jpg  # Ảnh mục "Nhạc thiếu nhi"
│   ├── Nhac_dan_ca.jpg     # Ảnh mục "Dân ca"
│   └── screenshot.png      # Ảnh chụp minh họa
└── README.md               # Tài liệu mô tả bài tập
```

> **Lưu ý:** Tên ảnh phân biệt chữ hoa, chữ thường (ví dụ `Suc_khoe_03.jpg`, `Nhac_dan_ca.jpg`), cần giữ đúng như trong `index.html`.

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

- Sửa tiêu đề, mô tả bài viết trực tiếp trong `index.html`.
- Thêm chuyên mục mới: thêm một mục `<li><a href="#id-moi">...</a></li>` trong `<nav>` và một khối `<section id="id-moi">` trong `<main>`.
- Thêm bài viết: thêm một khối `<article>` gồm `.noi-dung` và thẻ `<img>` vào chuyên mục tương ứng.
- Đổi màu chủ đạo: thay `#1668C1` (tiêu đề, thanh tiêu đề mục, liên kết) trong `css/style.css`.
- Đổi độ rộng sidebar hoặc kích thước ảnh: chỉnh `grid-template-columns` của `.khung` (mặc định `210px 1fr`) và `width`, `height` của `article img` (mặc định `140px × 92px`).

## Tác giả

**Nguyễn Tuấn Phi**

- Email: phi471856@gmail.com
# Hồ sơ cá nhân (CV) – Nguyễn Văn An

**Demo:** [https://phi471856-dev.github.io/cse122-2551261066/ex09/](https://phi471856-dev.github.io/cse122-2551261066/ex09/)

## Giới thiệu

Trang CV cá nhân một trang, xây dựng bằng **HTML5** và **CSS3** thuần (không dùng framework hay thư viện ngoài). Giao diện chia hai cột:

- **Cột trái:** avatar chữ, họ tên, chức danh và thông tin liên hệ.
- **Cột phải:** giới thiệu bản thân, kỹ năng, học vấn và các liên kết.

Công nghệ và kỹ thuật sử dụng:

- HTML5 với các thẻ ngữ nghĩa `article`, `aside`, `section`
- CSS Grid chia 2 cột (`280px 1fr`), Flexbox căn giữa avatar
- `linear-gradient`, `box-shadow`, `border-radius` để tạo giao diện thẻ hiện đại
- Kỹ năng hiển thị dạng thẻ bo tròn (`border-radius: 999px`)

## Ảnh chụp minh họa

<img width="1917" height="903" alt="image" src="https://github.com/user-attachments/assets/009bc148-1f6b-46a0-90c6-e60ae8b1fc0f" />

## Cấu trúc

```text
.
├── index.html          # Nội dung trang CV
├── css/
│   └── style.css       # Định dạng giao diện
├── images/
│   └── screenshot.png  # Ảnh chụp minh họa
└── README.md           # Tài liệu mô tả dự án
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

- Sửa thông tin cá nhân trực tiếp trong `index.html`.
- Đổi màu chủ đạo: thay `#1565C0` và `#0d3f7a` trong `css/style.css`.
- Thêm/bớt kỹ năng: chỉnh các thẻ `<li>` trong danh sách `.ky-nang`.
- Đổi chữ trong avatar: sửa nội dung thẻ `<div class="avatar">`.

## Tác giả

**Nguyễn Tuấn Phi**

- Email: phi471856@gmail.com

