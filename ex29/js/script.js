const initPagination = () => {
    const paginationList = document.querySelector(".pagination");
    if (!paginationList) {
        return;
    }

    const pageLinks = Array.from(paginationList.querySelectorAll(".page-link"));
    const numberLinks = pageLinks.filter((link) => {
        const value = link.dataset.page;
        return value !== "prev" && value !== "next";
    });
    const prevLink = pageLinks.find((link) => link.dataset.page === "prev");
    const nextLink = pageLinks.find((link) => link.dataset.page === "next");

    let currentPage = 1;
    const totalPages = numberLinks.length;

    const updateNavButton = (link, isDisabled) => {
        if (!link || !link.parentElement) {
            return;
        }
        link.parentElement.classList.toggle("disabled", isDisabled);
        if (isDisabled) {
            link.setAttribute("tabindex", "-1");
            link.setAttribute("aria-disabled", "true");
        } else {
            link.removeAttribute("tabindex");
            link.removeAttribute("aria-disabled");
        }
    };

    const setActivePage = (targetPage) => {
        if (targetPage < 1 || targetPage > totalPages) {
            return;
        }
        currentPage = targetPage;

        numberLinks.forEach((link) => {
            const pageNum = Number(link.dataset.page);
            const isActive = pageNum === currentPage;
            if (link.parentElement) {
                link.parentElement.classList.toggle("active", isActive);
            }
            if (isActive) {
                link.setAttribute("aria-current", "page");
            } else {
                link.removeAttribute("aria-current");
            }
        });

        updateNavButton(prevLink, currentPage === 1);
        updateNavButton(nextLink, currentPage === totalPages);
    };

    paginationList.addEventListener("click", (event) => {
        const clickedLink = event.target.closest(".page-link");
        if (!clickedLink) {
            return;
        }
        event.preventDefault();

        const action = clickedLink.dataset.page;
        if (action === "prev") {
            setActivePage(currentPage - 1);
        } else if (action === "next") {
            setActivePage(currentPage + 1);
        } else {
            setActivePage(Number(action));
        }
    });

    setActivePage(currentPage);
};

document.addEventListener("DOMContentLoaded", initPagination);
