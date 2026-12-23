# CSE122 – Bài tập Thiết kế web

**Sinh viên:** Nguyễn Tuấn Phi – MSSV 2551261066

Kho mã nguồn gồm các bài tập môn CSE122 (`ex02` – `ex12`), xây dựng bằng **HTML5** và **CSS3** thuần. **Bấm vào tên thư mục** (`ex02`, `ex03`, ...) ở cột **Thư mục** để chuyển tới đúng thư mục của bài đó (xem mã nguồn và `README.md` riêng của từng bài).

## Danh sách bài tập

| Bài | Nội dung | Thư mục |
|---|---|---|
| 02 | **Banner giới thiệu Vạn Lý Trường Thành**<br>Banner nền gradient vàng đồng, tiêu đề đổ bóng, ảnh nổi bên phải để chữ chảy bao quanh. | [ex02](./ex02/) |
| 03 | **Vịnh Hạ Long, Kỳ quan thiên nhiên thế giới**<br>Bài viết trong thẻ trắng giữa nền xanh biển, có đoạn sapo, chữ cái đầu to và ảnh nổi. | [ex03](./ex03/) |
| 04 | **Giới thiệu thành phố Đà Nẵng**<br>Trang giới thiệu Đà Nẵng với tiêu đề 2 dòng, ảnh banner toàn cảnh, thanh tiêu đề phụ và chữ cái đầu rơi. | [ex04](./ex04/) |
| 05 | **Công ty Hoa tươi Nhân Ái**<br>Trang giới thiệu công ty chia 2 cột: ảnh bông hồng bên trái, thông tin và liên hệ dạng danh sách bên phải. | [ex05](./ex05/) |
| 06 | **Các món ngon Hà Nội**<br>Trang liệt kê 8 món ngon dưới dạng bảng, kèm ảnh minh họa, dòng bảng đổi màu xen kẽ. | [ex06](./ex06/) |
| 07 | **Khuyến mãi dầu gội Double Rich**<br>Trang chương trình khuyến mãi gồm thanh tiêu đề đỏ và hai khối nội dung ngăn bằng vạch dọc. | [ex07](./ex07/) |
| 08 | **Trang tin “Ai? Cái gì? Ở đâu? …”**<br>Trang tin có menu chuyên mục bên trái, các bài viết kèm ảnh bên phải, bấm menu để cuộn mượt đến từng mục. | [ex08](./ex08/) |
| 09 | **Hồ sơ cá nhân trực tuyến (CV Online)**<br>Trang CV hai cột: thông tin liên hệ bên trái, giới thiệu, kỹ năng, học vấn và liên kết bên phải. | [ex09](./ex09/) |
| 10 | **Trang biểu mẫu liên hệ khách hàng (HTML5 Form)**<br>Biểu mẫu “Liên hệ với chúng tôi” gồm ô nhập, danh sách chọn, hộp kiểm và hai nút gửi, nhập lại. | [ex10](./ex10/) 
| 11 | **Bộ sưu tập danh lam thắng cảnh Việt Nam**<br>Trang web giới thiệu 6 địa danh nổi tiếng của Việt Nam kèm ảnh minh họa và bố cục responsive. | [ex11](./ex11/) |
| 12 | **Ứng dụng in lịch tờ theo Ngày – Tháng – Năm**<br>Trang web hiển thị tờ lịch theo Ngày, Tháng, Năm với ảnh nền lặp lại, lời chào theo buổi và form kiểm tra ngày hợp lệ. | [ex12](./ex12/) |
| 13 | **Đồng hồ số điện tử thời gian thực (`setInterval`)**<br>Trang web hiển thị đồng hồ LED 7 thanh (`hh:mm:ss`) bằng ảnh GIF trên nền đen `#000000` kèm lời chào theo giờ hệ thống. | [ex13](./ex13/) |
| 14 | **Trang chuyên đề "6 Kỳ quan thiên nhiên Việt Nam"**<br>Trang giới thiệu 6 kỳ quan thiên nhiên Việt Nam dạng lưới 3 cột x 2 hàng, dải tiêu đề xanh lá, chữ vàng và viền nhấn dưới chân ảnh. | [ex14](./ex14/) |
| 15 | **Ứng dụng Máy tính bỏ túi đơn giản (Calculator)**<br>Mô phỏng máy tính bỏ túi thực tế sử dụng CSS Grid, phím số 0 chiếm 2 cột, màn hình hiển thị biểu thức và kết quả cỡ lớn. | [ex15](./ex15/) |
| 16 | **Ứng dụng Quản lý danh sách việc cần làm (To-do List)**<br>Quản lý danh sách công việc bằng JavaScript: thêm mới, bật/tắt hoàn thành, xoá mục và tự động cập nhật bộ đếm việc chưa hoàn thành. | [ex16](./ex16/) |
| 17 | **Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)**<br>Biểu mẫu đăng ký tài khoản kiểm tra dữ liệu phía trình duyệt, báo lỗi trực tiếp dưới từng ô và đổi màu viền hợp lệ/không hợp lệ. | [ex17](./ex17/) |
## Bên trong mỗi thư mục bài

```text
exNN/
├── README.md              # Mô tả riêng của bài
├── index.html             # Mã HTML
├── css/
│   └── style.css          # Mã CSS
└── images/                # Thư mục ảnh dùng trong bài (nếu bài có ảnh)
```

## Cách chạy

Dự án chỉ gồm HTML và CSS, không cần cài đặt hay build. Chọn một trong các cách sau:

**Cách 1: Xem demo trực tuyến (không cần tải về)**

Mở `https://phi471856-dev.github.io/cse122-2551261066/exNN/` bằng trình duyệt (cần bật GitHub Pages cho repository).

**Cách 2: Mở trực tiếp bằng trình duyệt**

1. Tải mã nguồn về máy:
   ```bash
   git clone https://github.com/phi471856-dev/cse122-2551261066.git
   ```
   (Hoặc bấm **Code → Download ZIP** trên GitHub rồi giải nén.)
2. Mở thư mục `exNN`, bấm đúp vào `index.html` để xem bằng trình duyệt (Chrome, Edge, Firefox...).

**Cách 3: Dùng Live Server (VS Code)**

1. Mở thư mục repository bằng VS Code, cài extension **Live Server**.
2. Chuột phải vào `exNN/index.html` → **Open with Live Server**.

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

Sau đó mở địa chỉ hiển thị trong terminal (thường là `http://localhost:3000/exNN/`).

> Thay `exNN` bằng tên thư mục bài cần xem, ví dụ `ex02`, `ex03`, ...

## Tác giả

**Nguyễn Tuấn Phi** – phi471856@gmail.com
