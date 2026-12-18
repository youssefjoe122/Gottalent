
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
        const isOpen = navigation.classList.toggle("open");
        menuButton.setAttribute("aria-expanded", isOpen);
        menuButton.textContent = isOpen ? "×" : "☰";
    });
}


const toast = document.querySelector(".toast");
let toastTimer;

function showMessage(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

document.querySelectorAll(".demo-action").forEach((button) => {
    button.addEventListener("click", () => {
        showMessage("This is a demo feature. Account services will be added later.");
    });
});


const searchInput = document.querySelector("#opportunitySearch");
const typeFilter = document.querySelector("#typeFilter");
const searchButton = document.querySelector("#searchButton");
const opportunityCards = document.querySelectorAll(".searchable-card");
const resultCount = document.querySelector("#resultCount");
const emptyState = document.querySelector("#emptyState");

function filterOpportunities() {
    if (!searchInput || !typeFilter) return;

    const searchText = searchInput.value.trim().toLowerCase();
    const selectedType = typeFilter.value;
    let visibleCount = 0;

    opportunityCards.forEach((card) => {
        const cardText = card.textContent.toLowerCase();
        const matchesText = cardText.includes(searchText);
        const matchesType = selectedType === "all" || card.dataset.type === selectedType;
        const shouldShow = matchesText && matchesType;

        card.hidden = !shouldShow;
        if (shouldShow) visibleCount++;
    });

    if (resultCount) {
        resultCount.textContent = `${visibleCount} ${visibleCount === 1 ? "opportunity" : "opportunities"}`;
    }
    if (emptyState) emptyState.hidden = visibleCount !== 0;
}

if (searchInput) searchInput.addEventListener("input", filterOpportunities);
if (typeFilter) typeFilter.addEventListener("change", filterOpportunities);
if (searchButton) searchButton.addEventListener("click", filterOpportunities);


const backToTop = document.querySelector(".back-to-top");

if (backToTop) {
    window.addEventListener("scroll", () => {
        backToTop.classList.toggle("visible", window.scrollY > 350);
    });

    backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}
