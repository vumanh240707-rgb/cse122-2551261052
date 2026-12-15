if (typeof formDk === "undefined") {
    const formDk = document.getElementById("form-dang-ky");
    const hoTenEl = document.getElementById("ho-ten");
    const emailEl = document.getElementById("email");
    const matKhauEl = document.getElementById("mat-khau");
    const xacNhanEl = document.getElementById("xac-nhan");

    const tbHoTen = document.getElementById("tb-ho-ten");
    const tbEmail = document.getElementById("tb-email");
    const tbMatKhau = document.getElementById("tb-mat-khau");
    const tbXacNhan = document.getElementById("tb-xac-nhan");

    function datTrangThai(inputEl, tbEl, hopLe, thongBao) {
        if (hopLe) {
            inputEl.classList.remove("loi");
            inputEl.classList.add("ok");
            tbEl.className = "tb ok";
            tbEl.textContent = "✓ Hợp lệ";
        } else {
            inputEl.classList.remove("ok");
            inputEl.classList.add("loi");
            tbEl.className = "tb loi";
            tbEl.textContent = "✗ " + thongBao;
        }
        return hopLe;
    }

    function kiemTraHoTen() {
        const val = hoTenEl.value.trim();
        if (val.length === 0) {
            return datTrangThai(hoTenEl, tbHoTen, false, "Họ và tên không được để trống");
        }
        if (val.length < 2) {
            return datTrangThai(hoTenEl, tbHoTen, false, "Họ và tên phải có tối thiểu 2 ký tự");
        }
        return datTrangThai(hoTenEl, tbHoTen, true, "");
    }

    function kiemTraEmail() {
        const val = emailEl.value.trim();
        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (val.length === 0) {
            return datTrangThai(emailEl, tbEmail, false, "Email không được để trống");
        }
        if (!regexEmail.test(val)) {
            return datTrangThai(emailEl, tbEmail, false, "Email không hợp lệ (thiếu tên miền)");
        }
        return datTrangThai(emailEl, tbEmail, true, "");
    }

    function kiemTraMatKhau() {
        const val = matKhauEl.value;
        if (val.length < 6) {
            return datTrangThai(matKhauEl, tbMatKhau, false, "Mật khẩu phải có ít nhất 6 ký tự");
        }
        return datTrangThai(matKhauEl, tbMatKhau, true, "");
    }

    function kiemTraXacNhan() {
        const val = xacNhanEl.value;
        if (val.length === 0) {
            return datTrangThai(xacNhanEl, tbXacNhan, false, "Vui lòng xác nhận mật khẩu");
        }
        if (val !== matKhauEl.value) {
            return datTrangThai(xacNhanEl, tbXacNhan, false, "Mật khẩu xác nhận không khớp");
        }
        return datTrangThai(xacNhanEl, tbXacNhan, true, "");
    }

    hoTenEl.addEventListener("input", kiemTraHoTen);
    emailEl.addEventListener("input", kiemTraEmail);
    matKhauEl.addEventListener("input", () => {
        kiemTraMatKhau();
        if (xacNhanEl.value.length > 0) {
            kiemTraXacNhan();
        }
    });
    xacNhanEl.addEventListener("input", kiemTraXacNhan);

    formDk.addEventListener("submit", (e) => {
        e.preventDefault();
        const c1 = kiemTraHoTen();
        const c2 = kiemTraEmail();
        const c3 = kiemTraMatKhau();
        const c4 = kiemTraXacNhan();

        if (c1 && c2 && c3 && c4) {
            alert("Đăng ký tài khoản thành công!");
        }
    });
}