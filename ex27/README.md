# Bài 27: Trang sản phẩm du lịch với Card, Modal & Accordion

## Description
Trang giới thiệu "Danh lam thắng cảnh" xây dựng bằng Bootstrap 6 (`6.0.0-alpha.2`), gồm lưới 3 thẻ địa danh responsive (`sm:col-6`, `lg:col-4`) với ảnh đồng chiều cao `175px`, khối câu hỏi thường gặp Accordion dựng trên thẻ `<details name="ac">` và hộp thoại `<dialog id="md">` cập nhật nội dung chi tiết qua sự kiện `show.bs.dialog` trong `js/script.js`.

## Demo
![Giao diện Bài 27](images/preview.png)

## Project Structure
```text
ex27/
├── .gitignore
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── 2-son-doong.jpg
│   ├── 5-mekong.jpg
│   ├── 6-phong-nha.jpg
│   └── preview.png
└── README.md
```

## Installation
```bash
git clone https://github.com/vumanh240707-rgb/cse122-2551261052.git
cd cse122-2551261052/ex27
```

## Usage
Mở `ex27/index.html` bằng trình duyệt web hoặc Live Server trong VS Code (cần kết nối Internet để tải Bootstrap 6 CDN). Bấm nút **Chi tiết** trên từng thẻ để xem thông tin trong hộp thoại, bấm chuyển đổi 2 mục Accordion và thu nhỏ màn hình để kiểm tra responsive.

## Author/Contact
- **Họ và tên:** Vũ Đức Mạnh
- **Mã sinh viên:** 2551261052
- **Email:** vumanh240707@gmail.com
- **GitHub:** [vumanh240707-rgb](https://github.com/vumanh240707-rgb)
