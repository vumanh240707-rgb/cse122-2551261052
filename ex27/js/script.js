document.addEventListener("DOMContentLoaded", () => {
    const dialogEl = document.getElementById("md");
    const titleEl = document.getElementById("mdTitle");
    const bodyEl = document.getElementById("mdBody");

    if (!dialogEl || !titleEl || !bodyEl) {
        return;
    }

    dialogEl.addEventListener("show.bs.dialog", (event) => {
        const triggerBtn = event.relatedTarget;
        if (!triggerBtn) {
            return;
        }

        const title = triggerBtn.getAttribute("data-title") || "Thông tin chi tiết";
        const info = triggerBtn.getAttribute("data-info") || "";

        titleEl.textContent = title;
        bodyEl.textContent = info;
    });
});
