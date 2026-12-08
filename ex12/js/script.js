function capNhatLoiChao() {
    const gio = new Date().getHours();
    const loiChaoEl = document.getElementById("loi-chao");

    if (gio < 12) {
        loiChaoEl.textContent = "Chào buổi sáng!";
    } else if (gio < 18) {
        loiChaoEl.textContent = "Chào buổi chiều!";
    } else {
        loiChaoEl.textContent = "Chào buổi tối!";
    }
}

function inToLich(ngay, thang, nam) {
    const dateObj = new Date(nam, thang - 1, ngay);
    const thuStr = new Intl.DateTimeFormat("vi-VN", { weekday: "long" }).format(dateObj);
    const thuVietHoa = thuStr.charAt(0).toUpperCase() + thuStr.slice(1);

    document.getElementById("hien-nam").textContent = dateObj.getFullYear();
    document.getElementById("hien-thang").textContent = "Tháng " + (dateObj.getMonth() + 1);
    document.getElementById("hien-ngay").textContent = dateObj.getDate();
    document.getElementById("hien-thu").textContent = thuVietHoa;
}

document.getElementById("form-lich").addEventListener("submit", function (event) {
    event.preventDefault();

    const ngay = parseInt(document.getElementById("ngay").value, 10);
    const thang = parseInt(document.getElementById("thang").value, 10);
    const nam = parseInt(document.getElementById("nam").value, 10);

    inToLich(ngay, thang, nam);
});

capNhatLoiChao();
inToLich(24, 12, 2026);