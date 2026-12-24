# Bài 24: Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)

## Description
Trang bảng giá khóa học gồm 3 gói dịch vụ (**Starter — CƠ BẢN**, **Pro — PHỔ BIẾN NHẤT**, **Team — NÂNG CAO**) được thiết kế bằng HTML5 ngữ nghĩa và CSS thuần (không dùng Bootstrap). Bố cục sử dụng CSS Grid 3 cột (`repeat(3, 1fr)`, `gap: 20px`, `align-items: stretch`) kết hợp Flexbox dọc bên trong mỗi thẻ và `flex: 1` cho danh sách quyền lợi để cả 3 thẻ bằng chiều cao và 3 nút hành động luôn thẳng hàng ở đáy. Gói nổi bật **Pro** (`.plan.hot`) được nhấn mạnh bằng viền `2px solid #4f46e5`, nâng thẻ `translateY(-10px)` và đổ bóng `0 18px 40px rgba(79, 70, 229, 0.22)`. Trên màn hình `≤ 768px`, lưới tự chuyển thành 1 cột và bỏ `translateY` của gói Pro; hỗ trợ `:focus-visible`, `prefers-reduced-motion` và `prefers-color-scheme: dark`.

## Project Structure
```text
ex24/
├── .gitignore
├── README.md
├── index.html
└── css/
    └── style.css
```

## Installation
```bash
git clone https://github.com/vumanh240707-rgb/cse122-2551261052.git
cd cse122-2551261052/ex24
```

## Usage
Mở tệp `index.html` trực tiếp bằng trình duyệt web hiện đại (Edge, Chrome, Firefox) hoặc chạy bằng tiện ích Live Server trong VS Code. Thu hẹp cửa sổ trình duyệt xuống `≤ 768px` để kiểm tra bố cục 1 cột và trạng thái bỏ nâng thẻ của gói Pro.

## Author/Contact
- **Họ và tên:** Vũ Đức Mạnh
- **MSSV:** `2551261052`
- **Email:** vumanh240707@gmail.com
- **GitHub:** [vumanh240707-rgb](https://github.com/vumanh240707-rgb)
