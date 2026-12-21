# Bài 27: Trang sản phẩm du lịch với Card, Modal & Accordion

## Description
Trang giới thiệu **"Danh lam thắng cảnh"** xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)**, kết hợp 3 thành phần tương tác hiện đại của Bootstrap 6:
- **Lưới 3 thẻ địa danh (`.row.g-7`):** Responsive 1 cột trên di động, 2 cột từ `sm` (`sm:col-6`) và 3 cột từ `lg` (`lg:col-4`); mỗi thẻ `.card.h-100.shadow-sm` có ảnh `.card-img-top` đồng chiều cao `175px` (`object-fit: cover`), mô tả chữ mờ `.fg-3` và nút `.btn-solid.theme-danger.mt-auto.w-100` mở hộp thoại chi tiết.
- **Accordion dựng trên `<details>` (`#ac.accordion.theme-primary`):** Gồm 2 mục cùng `name="ac"` (*Kinh nghiệm du lịch* mặc định mở và *Chi phí dự kiến* mặc định đóng) kèm biểu tượng `svg.accordion-icon`, tự động đóng mục kia khi mở mục mới mà không cần JavaScript.
- **Hộp thoại Dialog (`<dialog class="dialog" id="md">`):** Cập nhật động tiêu đề `#mdTitle` và nội dung lịch trình/giá vé `#mdBody` bằng ES Module `js/script.js` lắng nghe sự kiện `show.bs.dialog` và đọc `data-title` / `data-info` từ `event.relatedTarget`.
- Hỗ trợ responsive trên tablet/mobile (`max-width: 768px`, `max-width: 480px`), vòng sáng bàn phím `:focus-visible` và chế độ tối (`prefers-color-scheme: dark`).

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
1. Clone repository về máy:
```bash
git clone https://github.com/vumanh240707-rgb/cse122-2551261052.git
```
2. Di chuyển vào thư mục bài tập:
```bash
cd cse122-2551261052/ex27
```

## Usage
1. Mở trực tiếp tệp `ex27/index.html` trên trình duyệt web hoặc chạy bằng tiện ích **Live Server** trong VS Code (cần kết nối Internet để tải CDN Bootstrap `6.0.0-alpha.2`).
2. Bấm nút **Chi tiết** ở từng địa danh để kiểm tra hộp thoại `<dialog>` tự động hiển thị đúng tên, lịch trình và giá vé; đóng bằng nút **Đóng**, nút `×` hoặc phím `Esc`.
3. Bấm chuyển đổi 2 mục trong khối Accordion để kiểm tra cơ chế tự đóng mục còn lại nhờ cùng `name="ac"`.
4. Thu nhỏ cửa sổ trình duyệt dưới `1024px` và `576px` để kiểm tra lưới tự chuyển 3 → 2 → 1 cột.

## Author/Contact
- **Họ và tên:** Vũ Đức Mạnh
- **Mã sinh viên:** 2551261052
- **Email:** vumanh240707@gmail.com
- **GitHub:** [vumanh240707-rgb](https://github.com/vumanh240707-rgb)
