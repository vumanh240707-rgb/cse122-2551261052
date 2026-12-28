# Bài 29: Bảng dữ liệu sinh viên & Phân trang

## Description
Trang "Bảng kết quả học tập" xây dựng bằng Bootstrap 6 (`6.0.0-alpha.2`), gồm tiêu đề kèm huy hiệu học kỳ (`badge-lg theme-primary`), bảng đáp ứng `.table-responsive` với đầu bảng tối (`<thead data-bs-theme="dark">`), danh sách 5 sinh viên gắn huy hiệu trạng thái (`theme-success`, `theme-warning`) và thanh phân trang ở cuối bảng. Phần tương tác chuyển trang (`1, 2, 3`, `Trước`, `Sau`) được tách riêng sang `js/script.js` (`type="module"`) để tránh viết `<script>` nội tuyến trong `index.html`.

## Technologies
- HTML5, CSS3, ES Module JavaScript
- Bootstrap `6.0.0-alpha.2` (qua jsDelivr CDN, cần kết nối Internet)

## Project Structure
```text
ex29/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── README.md
```

## Installation
```bash
git clone https://github.com/vumanh240707-rgb/cse122-2551261052.git
cd cse122-2551261052/ex29
```

## Usage
Mở `ex29/index.html` bằng trình duyệt web hoặc Live Server trong VS Code. Bấm chọn các trang `1`, `2`, `3` hoặc nút `Trước`/`Sau` để kiểm tra chuyển trạng thái `.active` và `.disabled`, đồng thời thu hẹp cửa sổ xuống `375px` để xem thanh cuộn ngang của `.table-responsive`.

## Author/Contact
- **Họ và tên:** Vũ Đức Mạnh
- **Mã sinh viên:** 2551261052
- **Email:** vumanh240707@gmail.com
- **GitHub:** [vumanh240707-rgb](https://github.com/vumanh240707-rgb)
