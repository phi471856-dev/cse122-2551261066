# Bài tập 30 – Bảng điều khiển quản trị Admin Dashboard (Bootstrap 6)

**Demo:** [https://phi471856-dev.github.io/cse122-2551261066/ex30/](https://phi471856-dev.github.io/cse122-2551261066/ex30/)

## Giới thiệu

Giao diện **Bảng điều khiển quản trị – CSE.TLU Admin** toàn màn hình, xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)** nạp qua CDN (JS dạng module ES).

Giao diện gồm:

- **Thanh bên trái (`aside.sidebar.bg-inverse.fg-white.p-5`, rộng `230px`):** tiêu đề **CSE.TLU Admin** và menu dọc gồm *Tổng quan* (active), *Sinh viên*, *Bài tập*, *Báo cáo*.
- **Khu vực nội dung chính (`main.col.p-7`):**
  - Thanh tiêu đề **Bảng điều khiển học phần Web** kèm nút **+ Thêm bài tập** (`btn-solid theme-primary btn-sm`).
  - Hàng 4 thẻ KPI (`.row.g-5.mb-7`, `.md:col-3`): *Sinh viên* (128 – 80%), *Đã nộp* (96 – 75%), *Chưa nộp* (32 – 25%), *Điểm TB* (7.8 – 78%) với thanh tiến độ cao `6px`.
  - Khối **Tiến độ theo chương** (`.list-group.list-group-flush`): 4 chương kèm huy hiệu `theme-success`, `theme-primary`, `theme-info`, `theme-warning`.

## Kỹ thuật sử dụng

- Bootstrap 6 (`6.0.0-alpha.2`) CSS & JS module (`<script type="module">`)
- Bố cục `container-fluid px-0 > .row.g-0.min-vh-100`, sidebar cố định `230px`
- `.card`, `.progress` (`--bs-progress-height: 6px`), `.list-group-flush`, `.badge` với các lớp `theme-*`

## Ảnh chụp minh họa

<img width="800" alt="Ảnh chụp bài 30" src="images/screenshot.png" />

## Cấu trúc

```text
ex30/
├── index.html
├── css/
│   └── style.css
├── images/
│   └── screenshot.png
└── README.md
```

## Cách chạy

1. Mở `ex30/index.html` bằng trình duyệt (hoặc VS Code Live Server).

## Tác giả

**Nguyễn Tuấn Phi**
- Email: phi471856@gmail.com
