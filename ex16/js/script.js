if (typeof danhSachCongViec === "undefined") {
    let danhSachCongViec = [
        { id: 1, ten: "Đọc chương HTML5 cơ bản", hoanThanh: true },
        { id: 2, ten: "Làm bài tập CSS Grid", hoanThanh: false },
        { id: 3, ten: "Quay video OBS nộp bài", hoanThanh: false }
    ];

    const formThemViec = document.getElementById("form-them-viec");
    const oNhapViec = document.getElementById("o-nhap-viec");
    const danhSachEl = document.getElementById("danh-sach-viec");
    const thongKeEl = document.getElementById("thong-ke");

    function hienThiDanhSach() {
        danhSachEl.innerHTML = "";

        danhSachCongViec.forEach((viec) => {
            const li = document.createElement("li");
            if (viec.hoanThanh) {
                li.classList.add("done");
            }

            const vungNoiDung = document.createElement("div");
            vungNoiDung.className = "noi-dung-viec";
            vungNoiDung.addEventListener("click", () => {
                danhSachCongViec = danhSachCongViec.map((v) =>
                    v.id === viec.id ? { ...v, hoanThanh: !v.hoanThanh } : v
                );
                hienThiDanhSach();
            });

            const oKiem = document.createElement("span");
            oKiem.className = "o-kiem";

            const tenViec = document.createElement("span");
            tenViec.className = "ten-viec";
            tenViec.textContent = viec.ten;

            vungNoiDung.appendChild(oKiem);
            vungNoiDung.appendChild(tenViec);

            const nutXoa = document.createElement("button");
            nutXoa.type = "button";
            nutXoa.className = "nut-xoa";
            nutXoa.textContent = "Xoá";
            nutXoa.addEventListener("click", () => {
                danhSachCongViec = danhSachCongViec.filter((v) => v.id !== viec.id);
                hienThiDanhSach();
            });

            li.appendChild(vungNoiDung);
            li.appendChild(nutXoa);
            danhSachEl.appendChild(li);
        });

        const soViecChuaXong = danhSachCongViec.filter((v) => !v.hoanThanh).length;
        thongKeEl.textContent = `Còn ${soViecChuaXong} việc chưa hoàn thành`;
    }

    formThemViec.addEventListener("submit", (e) => {
        e.preventDefault();
        const tenSach = oNhapViec.value.trim();
        if (!tenSach) return;
        danhSachCongViec.push({
            id: Date.now(),
            ten: tenSach,
            hoanThanh: false
        });
        oNhapViec.value = "";
        hienThiDanhSach();
    });

    document.addEventListener("DOMContentLoaded", hienThiDanhSach);
}