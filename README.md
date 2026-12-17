# CSE122 – Bài tập Thiết kế web

**Sinh viên:** Nguyễn Tuấn Phi – MSSV 2551261066

Kho mã nguồn gồm 10 bài tập môn CSE122, xây dựng bằng **HTML5** và **CSS3** thuần. **Bấm vào ảnh hoặc tên thư mục** (ex01, ex02, ...) để mở thư mục của bài đó, trong thư mục có README riêng, mã nguồn và ảnh chụp kết quả.

## Danh sách bài tập

| Bài | Kết quả | Nội dung | Thư mục |
|---|---|---|---|
| 01 | <a href="./ex01"><img src="ex01/images/screenshot.png" alt="Ảnh kết quả bài 01" width="220"></a> | **Bài thơ Bốn mùa**<br>Trang hiển thị bài thơ ba khổ, chữ nghiêng phối màu xanh và đỏ xen kẽ, căn giữa bằng Flexbox. | [ex01](./ex01) |
| 02 | <a href="./ex02"><img src="ex02/images/screenshot.png" alt="Ảnh kết quả bài 02" width="220"></a> | **Banner giới thiệu Vạn Lý Trường Thành**<br>Banner nền gradient vàng đồng, tiêu đề đổ bóng, ảnh nổi bên phải để chữ chảy bao quanh. | [ex02](./ex02) |
| 03 | <a href="./ex03"><img src="ex03/images/screenshot.png" alt="Ảnh kết quả bài 03" width="220"></a> | **Vịnh Hạ Long, Kỳ quan thiên nhiên thế giới**<br>Bài viết trong thẻ trắng giữa nền xanh biển, có đoạn sapo, chữ cái đầu to và ảnh nổi. | [ex03](./ex03) |
| 04 | <a href="./ex04"><img src="ex04/images/screenshot.png" alt="Ảnh kết quả bài 04" width="220"></a> | **Giới thiệu thành phố Đà Nẵng**<br>Trang giới thiệu Đà Nẵng với tiêu đề 2 dòng, ảnh banner toàn cảnh, thanh tiêu đề phụ và chữ cái đầu rơi. | [ex04](./ex04) |
| 05 | <a href="./ex05"><img src="ex05/images/screenshot.png" alt="Ảnh kết quả bài 05" width="220"></a> | **Công ty Hoa tươi Nhân Ái**<br>Trang giới thiệu công ty chia 2 cột: ảnh bông hồng bên trái, thông tin và liên hệ dạng danh sách bên phải. | [ex05](./ex05) |
| 06 | <a href="./ex06"><img src="ex06/images/screenshot.png" alt="Ảnh kết quả bài 06" width="220"></a> | **Các món ngon Hà Nội**<br>Trang liệt kê 8 món ngon dưới dạng bảng, kèm ảnh minh họa, dòng bảng đổi màu xen kẽ. | [ex06](./ex06) |
| 07 | <a href="./ex07"><img src="ex07/images/screenshot.png" alt="Ảnh kết quả bài 07" width="220"></a> | **Khuyến mãi dầu gội Double Rich**<br>Trang chương trình khuyến mãi gồm thanh tiêu đề đỏ và hai khối nội dung ngăn bằng vạch dọc. | [ex07](./ex07) |
| 08 | <a href="./ex08"><img src="ex08/images/screenshot.png" alt="Ảnh kết quả bài 08" width="220"></a> | **Trang tin “Ai? Cái gì? Ở đâu? …”**<br>Trang tin có menu chuyên mục bên trái, các bài viết kèm ảnh bên phải, bấm menu để cuộn mượt đến từng mục. | [ex08](./ex08) |
| 09 | <a href="./ex09"><img src="ex09/images/screenshot.png" alt="Ảnh kết quả bài 09" width="220"></a> | **Hồ sơ cá nhân trực tuyến (CV Online)**<br>Trang CV hai cột: thông tin liên hệ bên trái, giới thiệu, kỹ năng, học vấn và liên kết bên phải. | [ex09](./ex09) |
| 10 | <a href="./ex10"><img src="ex10/images/screenshot.png" alt="Ảnh kết quả bài 10" width="220"></a> | **Trang biểu mẫu liên hệ khách hàng (HTML5 Form)**<br>Biểu mẫu “Liên hệ với chúng tôi” gồm ô nhập, danh sách chọn, hộp kiểm và hai nút gửi, nhập lại. | [ex10](./ex10) |

## Bên trong mỗi thư mục bài

```text
exNN/
├── README.md              # Mô tả riêng của bài
├── index.html             # Mã HTML
├── css/
│   └── style.css          # Mã CSS
└── images/
    ├── <ảnh-của-bài>.jpg  # (2) Ảnh dùng trong bài, nếu bài có ảnh
    └── screenshot.png     # (1) Ảnh chụp kết quả
```

Thư mục `images/` lưu hai loại ảnh:

1. **Ảnh kết quả:** `screenshot.png`, ảnh chụp trang khi chạy. Ảnh này hiển thị ở bảng phía trên và trong README riêng của bài. Bài nào cũng có.
2. **Ảnh của bài:** các ảnh được chèn trong `index.html` (ví dụ `greatwall.jpg` ở ex02, `vinhhalong.jpg` ở ex03). Ex01, ex09 và ex10 không dùng ảnh nào nên chỉ có `screenshot.png`.

## Cách chạy

Dự án chỉ gồm HTML và CSS, không cần cài đặt hay build. Chọn một trong các cách sau.

**Cách 1: Xem demo trực tuyến (không cần tải về)**

Mở `https://phi471856-dev.github.io/cse122-2551261066/exNN/` bằng trình duyệt (cần bật GitHub Pages cho repository).

**Cách 2: Mở trực tiếp bằng trình duyệt**

1. Tải mã nguồn về máy, bằng một trong hai cách:
   - Clone repository:

     ```bash
     git clone https://github.com/phi471856-dev/cse122-2551261066.git
     ```

   - Hoặc bấm **Code → Download ZIP** trên GitHub rồi giải nén.
2. Mở thư mục `exNN`, bấm đúp vào `index.html` (hoặc kéo thả file vào cửa sổ trình duyệt Chrome, Edge, Firefox...).

**Cách 3: Dùng Live Server (VS Code)**

1. Mở thư mục repository bằng VS Code, cài extension **Live Server**.
2. Chuột phải vào `exNN/index.html` → **Open with Live Server**. Trang tự tải lại mỗi khi bạn lưu file.

**Cách 4: Dùng Python (máy đã cài Python 3)**

Mở terminal tại thư mục gốc của repository và chạy:

```bash
python -m http.server 8000
```

Sau đó mở `http://localhost:8000/exNN/` trên trình duyệt. Nhấn `Ctrl + C` để dừng.

**Cách 5: Dùng Node.js (máy đã cài Node.js)**

Mở terminal tại thư mục gốc của repository và chạy:

```bash
npx serve .
```

Làm theo địa chỉ hiển thị trong terminal (thường là `http://localhost:3000/exNN/`). Có thể thay bằng `npx http-server`.

> Thay `exNN` bằng tên thư mục bài cần xem, ví dụ `ex01`.

## Tác giả

**Nguyễn Tuấn Phi** – phi471856@gmail.com