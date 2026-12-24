# Bài 23: Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

## Description
Trang web tĩnh xây dựng thư viện 6 bức ảnh danh thắng Việt Nam theo lưới CSS Grid 3 cột (`repeat(3, 1fr)`, `gap: 16px`, khung tối đa `1000px`). Mỗi ô ảnh (`<figure class="o-anh">`) bo góc `12px`, cắt tràn khung bằng `overflow: hidden`, áp dụng hiệu ứng phóng to mượt mà từ `scale(1.02)` lên `scale(1.12)` trong `0.4s` khi rê chuột hoặc điều hướng bàn phím, kết hợp lớp phủ chú thích `<figcaption class="lop-phu">` nền chuyển sắc `linear-gradient(transparent, rgba(0, 0, 0, 0.75))`. Giao diện hỗ trợ đầy đủ responsive cho tablet/mobile, vòng `:focus-visible`, `prefers-reduced-motion` và chế độ tối tự động `prefers-color-scheme: dark`.

## Demo
![Giao diện Bài 23](images/preview.png)

## Project Structure
```text
ex23/
├── .gitignore
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-mekong.jpg
    ├── 6-phong-nha.jpg
    └── preview.png
```

## Installation
```bash
git clone https://github.com/vumanh240707-rgb/cse122-2551261052.git
cd cse122-2551261052/ex23
```

## Usage
Mở tệp `index.html` trực tiếp bằng trình duyệt web hiện đại (Edge, Chrome, Firefox) hoặc chạy bằng tiện ích Live Server trong VS Code. Rê chuột hoặc nhấn phím `Tab` qua từng thẻ ảnh để quan sát hiệu ứng phóng to và lớp phủ chú thích.

## Author/Contact
- **Họ và tên:** Vũ Đức Mạnh
- **MSSV:** `2551261052`
- **Email:** vumanh240707@gmail.com
- **GitHub:** [vumanh240707-rgb](https://github.com/vumanh240707-rgb)
