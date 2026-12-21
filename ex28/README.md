# Bài 28: Trình chiếu ảnh Carousel & Tabs

## Description
Trang **"Khám phá điểm đến"** xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)**, kết hợp 2 thành phần tương tác chính của Bootstrap 6:
- **Trình chiếu ảnh Carousel (`#trinh.carousel.carousel-overlay.slide`):** Đặt trong `.container` (`max-width: 900px`), bo góc, cắt tràn, đổ bóng và hỗ trợ tự động chạy bằng `data-bs-autoplay="true"`. Gồm 3 slide ảnh cao `360px` (`object-fit: cover`) kèm hộp chú thích nền đen mờ 50% (`.bg-black.bg-opacity-50.fg-white`) dựng bằng tiện ích định vị, cùng hàng điều khiển phủ trên ảnh `.carousel-overlay-controls` (nút Trước, 3 chỉ mục `.carousel-indicators`, nút Tiếp).
- **Thanh chuyển đổi 3 Tab (`ul.nav.nav-pills` + `.tab-content`):** Căn giữa dưới Carousel bằng `div.d-flex.justify-content-center.mt-9`, dùng `data-bs-toggle="tab"` chuyển mượt giữa 3 mục **Giới thiệu** (`#t1`), **Lịch trình** (`#t2`) và **Chi phí** (`#t3`) với đầy đủ thuộc tính ARIA (`role="tablist"`, `role="tab"`, `role="tabpanel"`).
- Hỗ trợ responsive trên tablet/mobile (`max-width: 768px`, `max-width: 480px`), giảm chuyển động (`prefers-reduced-motion: reduce`) và chế độ tối (`prefers-color-scheme: dark`).

## Demo
![Giao diện Bài 28](images/preview.png)

## Project Structure
```text
ex28/
├── .gitignore
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   ├── 3-thac-ban-gioc.jpg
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
cd cse122-2551261052/ex28
```

## Usage
1. Mở trực tiếp tệp `ex28/index.html` trên trình duyệt web hoặc chạy bằng tiện ích **Live Server** trong VS Code (cần kết nối Internet để tải CDN Bootstrap `6.0.0-alpha.2`).
2. Sử dụng nút mũi tên Trước/Tiếp hoặc 3 chấm chỉ mục trên trình chiếu ảnh để chuyển đổi giữa 3 địa danh (*Vịnh Hạ Long*, *Hang Sơn Đoòng*, *Thác Bản Giốc*).
3. Nhấn chọn lần lượt 3 thẻ **Giới thiệu**, **Lịch trình**, **Chi phí** để kiểm tra nội dung tương ứng trong khung `.tab-content`.
4. Thu hẹp cửa sổ trình duyệt dưới `768px` và `480px` để kiểm tra giao diện responsive trên tablet/mobile.

## Author/Contact
- **Họ và tên:** Vũ Đức Mạnh
- **Mã sinh viên:** 2551261052
- **Email:** vumanh240707@gmail.com
- **GitHub:** [vumanh240707-rgb](https://github.com/vumanh240707-rgb)
