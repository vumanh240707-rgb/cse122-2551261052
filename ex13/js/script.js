(() => {
    const hTensEl = document.getElementById("h-tens");
    const hUnitsEl = document.getElementById("h-units");
    const mTensEl = document.getElementById("m-tens");
    const mUnitsEl = document.getElementById("m-units");
    const sTensEl = document.getElementById("s-tens");
    const sUnitsEl = document.getElementById("s-units");
    const colon1El = document.getElementById("colon1");
    const colon2El = document.getElementById("colon2");
    const greetingEl = document.getElementById("greeting");

    function capNhatSo(imgEl, digit) {
        const srcMoi = `images/0${digit}.gif`;
        if (imgEl.getAttribute("src") !== srcMoi) {
            imgEl.setAttribute("src", srcMoi);
            imgEl.setAttribute("alt", String(digit));
        }
    }

    function capNhatLoiChao(gio) {
        let loiChao = "Chào buổi sáng";

        if (gio >= 5 && gio < 11) {
            loiChao = "Chào buổi sáng";
        } else if (gio >= 11 && gio < 14) {
            loiChao = "Chào buổi trưa";
        } else if (gio >= 14 && gio < 18) {
            loiChao = "Chào buổi chiều";
        } else if (gio >= 18 && gio < 22) {
            loiChao = "Chào buổi tối";
        } else {
            loiChao = "Chúc ngủ ngon";
        }

        if (greetingEl.textContent !== loiChao) {
            greetingEl.textContent = loiChao;
        }
    }

    function capNhat() {
        const hienTai = new Date();
        const gio = hienTai.getHours();
        const phut = hienTai.getMinutes();
        const giay = hienTai.getSeconds();

        capNhatSo(hTensEl, Math.floor(gio / 10));
        capNhatSo(hUnitsEl, gio % 10);

        capNhatSo(mTensEl, Math.floor(phut / 10));
        capNhatSo(mUnitsEl, phut % 10);

        capNhatSo(sTensEl, Math.floor(giay / 10));
        capNhatSo(sUnitsEl, giay % 10);

        const tatHaiCham = giay % 2 !== 0;
        colon1El.classList.toggle("blink-off", tatHaiCham);
        colon2El.classList.toggle("blink-off", tatHaiCham);

        capNhatLoiChao(gio);
    }

    document.addEventListener("DOMContentLoaded", () => {
        capNhat();
        setInterval(capNhat, 1000);
    });
})();