const danhSachKyQuan = [
    {
        id: 1,
        ten: "1. Vịnh Hạ Long",
        moTa: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
        hinhAnh: "images/1-vinh-ha-long.jpg"
    },
    {
        id: 2,
        ten: "2. Hang Sơn Đoòng",
        moTa: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
        hinhAnh: "images/2-son-doong.jpg"
    },
    {
        id: 3,
        ten: "3. Thác Bản Giốc",
        moTa: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
        hinhAnh: "images/3-thac-ban-gioc.jpg"
    },
    {
        id: 4,
        ten: "4. Fansipan",
        moTa: "\"Mái nhà Đông Dương\", cao 3.147 m, thuộc Lào Cai.",
        hinhAnh: "images/4-fansipan.jpg"
    },
    {
        id: 5,
        ten: "5. Đồng bằng sông Cửu Long",
        moTa: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
        hinhAnh: "images/5-mekong.jpg"
    },
    {
        id: 6,
        ten: "6. Động Phong Nha",
        moTa: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
        hinhAnh: "images/6-phong-nha.jpg"
    }
];

function hienThiKyQuan() {
    const container = document.getElementById("danh-sach-ky-quan");
    if (!container) return;

    container.innerHTML = danhSachKyQuan.map(item => `
        <article class="the">
            <img src="${item.hinhAnh}" alt="${item.ten}">
            <div class="noi-dung-the">
                <h2>${item.ten}</h2>
                <p>${item.moTa}</p>
            </div>
        </article>
    `).join("");
}

document.addEventListener("DOMContentLoaded", hienThiKyQuan);