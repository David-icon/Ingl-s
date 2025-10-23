/* ======= MODALES ======= */
function openModal(id) {
    document.getElementById(`modal-${id}`).style.display = "block";
    setupCarousel(id);
}

function closeModal(id) {
    document.getElementById(`modal-${id}`).style.display = "none";
}

/* ======= CARRUSEL ======= */
const carousels = {};

function setupCarousel(id) {
    const carouselInner = document.getElementById(`carousel-${id}`);
    const indicatorsContainer = document.getElementById(`indicators-${id}`);
    const items = carouselInner.querySelectorAll(".carousel-item");

    carousels[id] = { index: 0, items: items };

    indicatorsContainer.innerHTML = "";
    items.forEach((_, i) => {
        const indicator = document.createElement("span");
        indicator.onclick = () => goToSlide(id, i);
        if (i === 0) indicator.classList.add("active");
        indicatorsContainer.appendChild(indicator);
    });

    updateCarousel(id);
}

function moveCarousel(id, step) {
    const carousel = carousels[id];
    carousel.index = (carousel.index + step + carousel.items.length) % carousel.items.length;
    updateCarousel(id);
}

function goToSlide(id, index) {
    carousels[id].index = index;
    updateCarousel(id);
}

function updateCarousel(id) {
    const carousel = carousels[id];
    const carouselInner = document.getElementById(`carousel-${id}`);
    const indicators = document.getElementById(`indicators-${id}`).children;

    carouselInner.style.transform = `translateX(-${carousel.index * 100}%)`;
    for (let i = 0; i < indicators.length; i++) {
        indicators[i].classList.toggle("active", i === carousel.index);
    }
}

/* ======= TABS ======= */
function showTab(modalId, tabName) {
    const tabs = document.querySelectorAll(`#modal-${modalId} .tab`);
    const contents = document.querySelectorAll(`#modal-${modalId} .tab-content`);

    tabs.forEach(tab => tab.classList.remove("active"));
    contents.forEach(content => content.classList.remove("active"));

    document.querySelector(`#modal-${modalId} .tab[onclick*='${tabName}']`).classList.add("active");
    document.getElementById(`tab-${modalId}-${tabName}`).classList.add("active");
}

/* ======= CERRAR MODAL AL HACER CLIC FUERA ======= */
window.onclick = function (event) {
    const modals = document.querySelectorAll(".modal");
    modals.forEach(modal => {
        if (event.target === modal) modal.style.display = "none";
    });
};
