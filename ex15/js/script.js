const phepTinhEl = document.getElementById("phep-tinh");
const ketQuaEl = document.getElementById("ket-qua");
const banPhimEl = document.querySelector(".ban-phim");

let bieuThuc = "";

function capNhatManHinh() {
    const hienThi = bieuThuc
        .replace(/\*/g, " × ")
        .replace(/\//g, " ÷ ")
        .replace(/\+/g, " + ")
        .replace(/-/g, " − ");
    phepTinhEl.textContent = hienThi;
}

function tinhToanAnToan(chuoi) {
    if (!chuoi) return "0";
    if (!/^[0-9+\-*/().\s]+$/.test(chuoi)) {
        return "Lỗi";
    }
    try {
        const ketQua = Function(`"use strict"; return (${chuoi})`)();
        if (!Number.isFinite(ketQua)) {
            return "Lỗi";
        }
        return String(Math.round(ketQua * 1e10) / 1e10);
    } catch {
        return "Lỗi";
    }
}

banPhimEl.addEventListener("click", (e) => {
    const nut = e.target.closest("button");
    if (!nut) return;

    const action = nut.dataset.action;
    const value = nut.dataset.value;

    if (action === "clear") {
        bieuThuc = "";
        phepTinhEl.textContent = "";
        ketQuaEl.textContent = "0";
        return;
    }

    if (action === "calculate") {
        const kq = tinhToanAnToan(bieuThuc);
        ketQuaEl.textContent = kq;
        if (kq !== "Lỗi") {
            bieuThuc = kq;
        }
        return;
    }

    if (value !== undefined) {
        if (ketQuaEl.textContent === "Lỗi") {
            bieuThuc = "";
            ketQuaEl.textContent = "0";
        }
        bieuThuc += value;
        capNhatManHinh();
    }
});

document.addEventListener("keydown", (e) => {
    const key = e.key;
    if (/^[0-9+\-*/().]$/.test(key)) {
        bieuThuc += key;
        capNhatManHinh();
    } else if (key === "Enter" || key === "=") {
        e.preventDefault();
        const kq = tinhToanAnToan(bieuThuc);
        ketQuaEl.textContent = kq;
        if (kq !== "Lỗi") {
            bieuThuc = kq;
        }
    } else if (key === "Escape" || key.toLowerCase() === "c") {
        bieuThuc = "";
        phepTinhEl.textContent = "";
        ketQuaEl.textContent = "0";
    } else if (key === "Backspace") {
        bieuThuc = bieuThuc.slice(0, -1);
        capNhatManHinh();
    }
});