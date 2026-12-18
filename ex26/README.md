# Bài 26: Form đăng ký CLB Lập trình Web với Bootstrap

## Description
Biểu mẫu đăng ký thành viên Câu lạc bộ Lập trình Web xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)**, áp dụng các thành phần và quy ước mới của Bootstrap 6:
- Khung thẻ `.card.club-card.shadow-sm.mx-auto` (`max-width: 720px`) với tiêu đề `.card-header.bg-success.fg-contrast-success.fw-bold.fs-lg` và phần thân `.card-body.p-7`.
- Lưới biểu mẫu `form#frmClb.row.g-5` kích hoạt `data-bs-validate` (`:user-invalid`), chia 2 cột từ màn hình `md` bằng tiền tố `md:col-6` kết hợp khung trường `.form-field` và `.form-group`.
- Sử dụng đồng nhất lớp `.form-control` cho `<input>`, `<select>` và `<textarea>`, lớp `.radio` và `.check` đặt trực tiếp trên `<input>`, cùng nút bấm `.btn-solid.theme-secondary` và `.btn-solid.theme-success`.
- Xử lý gửi biểu mẫu bằng JavaScript thuần bọc trong IIFE: chặn tải lại trang (`e.preventDefault()`), kiểm tra hợp lệ (`checkValidity()`), hiển thị kết quả vào hộp `#ketQua` (`.alert.theme-success`) và ẩn lại khi bấm **Nhập lại**.
- Hỗ trợ hiển thị responsive trên tablet/mobile (`max-width: 768px`, `max-width: 480px`), khả năng truy cập bàn phím/trình đọc màn hình (a11y) và chế độ tối (`prefers-color-scheme: dark`).

## Demo
- Mở tệp `ex26/index.html` trên trình duyệt (có kết nối Internet để nạp CDN Bootstrap `6.0.0-alpha.2`).
- Khi nhập đầy đủ thông tin hợp lệ và bấm **Đăng ký ngay**, hộp thông báo xanh lá bên dưới biểu mẫu hiển thị theo định dạng:
  `Đăng ký thành công: Nguyễn Văn A (2251172001 - 64KTPM1) | Kỹ năng: HTML5 / CSS3`
- Khi bấm **Nhập lại**, biểu mẫu quay về trạng thái mặc định và hộp thông báo tự động ẩn đi.

## Project Structure
```text
ex26/
├── .gitignore
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── README.md
```

## Installation
1. Clone repository về máy:
```bash
git clone https://github.com/vumanh240707-rgb/cse122-2551261052.git
```
2. Di chuyển vào thư mục bài tập:
```bash
cd cse122-2551261052/ex26
```

## Usage
1. Mở trực tiếp tệp `ex26/index.html` bằng trình duyệt web (Edge, Chrome, Firefox) hoặc chạy qua tiện ích Live Server trong VS Code.
2. Kiểm tra xác thực dữ liệu: thử để trống các trường bắt buộc (`Họ và tên`, `Mã sinh viên`, `Email`), nhập sai định dạng email hoặc bỏ chọn ô cam kết rồi bấm **Đăng ký ngay**.
3. Điền đầy đủ thông tin, chọn lớp và kỹ năng yêu thích, bấm **Đăng ký ngay** để kiểm tra nội dung hộp thông báo `#ketQua`, sau đó bấm **Nhập lại** để kiểm tra ẩn hộp thông báo.
4. Thu hẹp cửa sổ trình duyệt xuống dưới `768px` và `480px` để kiểm tra bố cục responsive 1 cột, hoặc chuyển chế độ sáng/tối của hệ điều hành để kiểm tra Dark Mode.

## Author/Contact
- **Họ và tên:** Vũ Đức Mạnh
- **Mã sinh viên:** 2551261052
- **Email:** vumanh240707@gmail.com
- **GitHub:** [vumanh240707-rgb](https://github.com/vumanh240707-rgb)
