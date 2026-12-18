(() => {
    "use strict";

    const frmClb = document.getElementById("frmClb");
    const hoTenInput = document.getElementById("hoTen");
    const maSvInput = document.getElementById("maSv");
    const emailInput = document.getElementById("email");
    const lopSelect = document.getElementById("lop");
    const camKetInput = document.getElementById("camKet");
    const ketQuaBox = document.getElementById("ketQua");

    if (!frmClb || !hoTenInput || !maSvInput || !emailInput || !lopSelect || !camKetInput || !ketQuaBox) {
        return;
    }

    const kiemTraKhoangTrang = (inputEl) => {
        if (inputEl.value.length > 0 && inputEl.value.trim().length === 0) {
            inputEl.setCustomValidity("Vui lòng nhập nội dung hợp lệ.");
        } else {
            inputEl.setCustomValidity("");
        }
    };

    const capNhatAriaInvalid = (controlEl) => {
        controlEl.setAttribute("aria-invalid", controlEl.checkValidity() ? "false" : "true");
    };

    [hoTenInput, maSvInput].forEach((inputEl) => {
        inputEl.addEventListener("input", () => {
            kiemTraKhoangTrang(inputEl);
            capNhatAriaInvalid(inputEl);
        });
    });

    emailInput.addEventListener("input", () => {
        capNhatAriaInvalid(emailInput);
    });

    camKetInput.addEventListener("change", () => {
        capNhatAriaInvalid(camKetInput);
    });

    frmClb.addEventListener("submit", (e) => {
        e.preventDefault();

        kiemTraKhoangTrang(hoTenInput);
        kiemTraKhoangTrang(maSvInput);

        [hoTenInput, maSvInput, emailInput, camKetInput].forEach(capNhatAriaInvalid);

        if (!frmClb.checkValidity()) {
            ketQuaBox.classList.add("d-none");
            frmClb.reportValidity();
            return;
        }

        const hoTen = hoTenInput.value.trim();
        const maSv = maSvInput.value.trim();
        const lop = lopSelect.value;
        const radioKyNang = frmClb.querySelector('input[name="kn"]:checked');
        const kyNang = radioKyNang ? radioKyNang.value : "";

        ketQuaBox.textContent = `Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${kyNang}`;
        ketQuaBox.classList.remove("d-none");
    });

    frmClb.addEventListener("reset", () => {
        [hoTenInput, maSvInput].forEach((inputEl) => {
            inputEl.setCustomValidity("");
        });
        [hoTenInput, maSvInput, emailInput, camKetInput].forEach((controlEl) => {
            controlEl.removeAttribute("aria-invalid");
        });
        ketQuaBox.classList.add("d-none");
        ketQuaBox.textContent = "";
    });
})();
