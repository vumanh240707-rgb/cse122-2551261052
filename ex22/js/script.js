(() => {
  document.addEventListener("DOMContentLoaded", () => {
    const nutGat = document.getElementById("cong-gat");
    const dongTrangThai = document.getElementById("trang-thai");
    const khoaLuuTru = "ex22-che-do-toi";

    if (!nutGat || !dongTrangThai) {
      return;
    }

    const capNhatGiaoDien = (laCheDoToi) => {
      document.body.classList.toggle("toi", laCheDoToi);
      nutGat.setAttribute("aria-checked", String(laCheDoToi));
      dongTrangThai.textContent = laCheDoToi
        ? "Đây là giao diện ở chế độ TỐI (đang bật)."
        : "Đây là giao diện ở chế độ SÁNG (mặc định).";
    };

    const docTrangThaiLuu = () => {
      try {
        return window.localStorage.getItem(khoaLuuTru) === "true";
      } catch (loi) {
        return false;
      }
    };

    const luuTrangThai = (laCheDoToi) => {
      try {
        window.localStorage.setItem(khoaLuuTru, String(laCheDoToi));
      } catch (loi) {
        return;
      }
    };

    capNhatGiaoDien(docTrangThaiLuu());

    nutGat.addEventListener("click", () => {
      const laCheDoToiMoi = !document.body.classList.contains("toi");
      capNhatGiaoDien(laCheDoToiMoi);
      luuTrangThai(laCheDoToiMoi);
    });
  });
})();