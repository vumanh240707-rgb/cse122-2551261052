# Bài 30: Bảng điều khiển quản trị Admin Dashboard

## Description
Giao diện "Bảng điều khiển quản trị — CSE.TLU Admin" toàn màn hình xây dựng bằng Bootstrap 6 (`6.0.0-alpha.2`), gồm thanh điều hướng bên trái `.sidebar` cố định `230px` (`bg-inverse fg-white`), khu vực chính `.admin-main` với thanh đầu trang, hàng 4 thẻ KPI (`md:col-3`) kèm thanh tiến độ cao `6px` (`--bs-progress-height: 6px`) và khối "Tiến độ theo chương" dùng `list-group-flush` kết hợp huy hiệu `theme-*`.

## Technologies
- HTML5, CSS3
- Bootstrap `6.0.0-alpha.2` (qua jsDelivr CDN, cần kết nối Internet)

## Project Structure
```text
ex30/
├── index.html
├── css/
│   └── style.css
└── README.md
```

## Installation
```bash
git clone https://github.com/vumanh240707-rgb/cse122-2551261052.git
cd cse122-2551261052/ex30
```

## Usage
Mở `ex30/index.html` bằng trình duyệt web hoặc Live Server trong VS Code. Kiểm tra thanh bên `230px`, 4 thẻ chỉ số thống kê và khối tiến độ 4 chương trên màn hình lớn, sau đó thu hẹp cửa sổ dưới `768px` và `480px` để kiểm tra sidebar tự xếp chồng và 4 thẻ KPI chuyển thành 1 cột.

## Author/Contact
- **Họ và tên:** Vũ Đức Mạnh
- **Mã sinh viên:** 2551261052
- **Email:** vumanh240707@gmail.com
- **GitHub:** [vumanh240707-rgb](https://github.com/vumanh240707-rgb)
