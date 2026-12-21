(() => {
    function khoiTaoPhongThiNghiem() {
        const anhMau = document.getElementById("anh-mau");
        const danhSachNut = document.querySelectorAll(".thanh-nut .nut-hieu-ung");
        const trangThai = document.getElementById("trang-thai-hieu-ung");

        if (!anhMau || danhSachNut.length === 0) {
            return;
        }

        function apDungHieuUng(nutDuocChon) {
            const tenHieuUng = nutDuocChon.dataset.effect;
            const nhanHieuUng = nutDuocChon.textContent.trim();

            danhSachNut.forEach((nut) => {
                const dangChon = nut === nutDuocChon;
                nut.classList.toggle("active", dangChon);
                nut.setAttribute("aria-pressed", String(dangChon));
            });

            anhMau.className = `anh-mau fx-${tenHieuUng}`;

            if (trangThai) {
                trangThai.textContent = `Đang áp dụng hiệu ứng: ${nhanHieuUng}`;
            }
        }

        danhSachNut.forEach((nut) => {
            nut.addEventListener("click", () => {
                apDungHieuUng(nut);
            });
        });

        const nutMacDinh = document.querySelector(".thanh-nut .nut-hieu-ung.active") || danhSachNut[0];
        if (nutMacDinh) {
            apDungHieuUng(nutMacDinh);
        }
    }

    document.addEventListener("DOMContentLoaded", khoiTaoPhongThiNghiem);
})();