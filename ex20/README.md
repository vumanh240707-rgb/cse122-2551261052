# Bài 20: Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter

## Description
Ứng dụng web thử nghiệm 13 hiệu ứng xử lý ảnh hiện đại bằng CSS3 `filter` (`grayscale`, `invert`, `drop-shadow`, `blur`, `opacity`, `sepia`), `transform` (`scaleX(-1)`, `scaleY(-1)`), bộ lọc SVG `<filter id="song">` tạo hiệu ứng gợn sóng (Wave) và dòng chữ nghệ thuật *"Special For You"* màu vàng ánh kim bằng `background-clip: text`.

## Demo
![Giao diện phòng thí nghiệm hiệu ứng ảnh Bài 20](images/preview.png)

## Project Structure
```text
ex20/
├── .gitignore
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── hoahong.gif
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
cd cse122-2551261052/ex20
```

## Usage
Mở trực tiếp tệp `ex20/index.html` trên trình duyệt web hoặc chạy qua tiện ích Live Server trong VS Code. Mặc định hiệu ứng `Gray` được kích hoạt; nhấn chuột hoặc điều hướng bằng phím `Tab`/`Enter` qua 13 nút hiệu ứng (`Gray`, `Xray`, `Invert`, `FlipH`, `FlipV`, `Glow`, `Shadow`, `Bold Shadow`, `DropShadow`, `Blur`, `Wave`, `Mask`, `Alpha`) để xem hình ảnh chuyển đổi mượt mà.

## Author/Contact
- **Họ và tên:** Vũ Đức Mạnh
- **Mã sinh viên:** 2551261052
- **Email:** vumanh240707@gmail.com
- **GitHub:** [vumanh240707-rgb](https://github.com/vumanh240707-rgb)
