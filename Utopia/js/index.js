// Menú móvil (creado con ayuda de la IA en la revisión final)

const header = document.querySelector(".header");
const menuButton = document.querySelector(".header__toggle");
const menuLinks = document.querySelectorAll(".header__links a");

function toggleMenu() {
    header.classList.toggle("header--open");

    if (header.classList.contains("header--open")) {
        menuButton.setAttribute("aria-expanded", "true");
    } else {
        menuButton.setAttribute("aria-expanded", "false");
    }
}

function closeMenu() {
    header.classList.remove("header--open");
    menuButton.setAttribute("aria-expanded", "false");
}

if (menuButton) {
    menuButton.addEventListener("click", toggleMenu);

    menuLinks.forEach(function (link) {
        link.addEventListener("click", closeMenu);
    });
}

// Buscador y filtros de experiencias

const searchForm = document.querySelector(".search-form");
const searchInput = document.querySelector('input[name="search"]');
const eraSelect = document.querySelector('select[name="era"]');
const destinationSelect = document.querySelector('select[name="destination"]');
const typeSelect = document.querySelector('select[name="type"]');
const cards = document.querySelectorAll(".catalog-grid .card-experience");

if (searchForm) {
    searchForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const search = searchInput.value.toLowerCase();
        const type = typeSelect.value;

        let era = "";
        let destination = "";

        if (eraSelect) {
            era = eraSelect.value;
        }

        if (destinationSelect) {
            destination = destinationSelect.value;
        }

        cards.forEach(function (card) {
            const title = card.querySelector("h3").textContent.toLowerCase();
            const cardEra = card.dataset.era;
            const cardDestination = card.dataset.destination;
            const cardType = card.dataset.type;

            if (
                title.includes(search) &&
                (era === "" || cardEra === era) &&
                (destination === "" || cardDestination === destination) &&
                (type === "" || cardType === type)
            ) {
                card.style.display = "";
            } else {
                card.style.display = "none";
            }
        });
    });
}

// Cálculo de créditos de la reserva

const reservationForm = document.querySelector(".reservation-form");
const travelersSelect = document.querySelector("#travelers");
const calculation = document.querySelector(".reservation-summary__calculation");
const totals = document.querySelectorAll(".reservation-summary__total");

if (reservationForm) {
    const price = Number(reservationForm.dataset.price);

    function updatePrice() {
        const travelers = Number(travelersSelect.value);
        const totalPrice = price * travelers;

        calculation.textContent = price + " créditos × " + travelers;
        totals.forEach(function (total) {
            total.textContent = totalPrice + " créditos";
        });
    }

    travelersSelect.addEventListener("change", updatePrice);

    updatePrice();
}

// Validación de la reserva

if (reservationForm) {
    const nameInput = document.querySelector("#name");
    const dateInput = document.querySelector("#date");

    reservationForm.addEventListener("submit", function (e) {
        const today = new Date();
        const travelDate = new Date(dateInput.value + "T00:00:00");

        today.setHours(0, 0, 0, 0);

        if (nameInput.value.trim() === "") {
            e.preventDefault();
            alert("Introduce el nombre del viajero.");
        } else if (travelDate < today) {
            e.preventDefault();
            alert("Selecciona una fecha válida.");
        }
    });
}

// Datos del billete temporal

const ticketName = document.querySelector(".ticket__name");
const ticketTravelers = document.querySelector(".ticket__travelers");
const ticketDate = document.querySelector(".ticket__date");
const ticketTotal = document.querySelector(".ticket__total");

if (ticketName) {
    const params = new URLSearchParams(window.location.search);     // Con ayuda de la IA he utilizado URLSearchParams para recuperar los datos del formulario desde la URL.

    const name = params.get("name");
    const travelers = Number(params.get("travelers"));
    const date = params.get("date");
    const price = Number(ticketTotal.dataset.price);

    if (name && travelers && date) {
        ticketName.textContent = name;
        if (travelers === 1) {
            ticketTravelers.textContent = "1 persona";
        } else {
            ticketTravelers.textContent = travelers + " personas";
        }
        ticketDate.textContent = date.split("-").reverse().join("/");
        ticketTotal.textContent = price * travelers + " créditos";
    }
}




// Descargar billete
// He consultado a la IA para saber cómo imprimir el billete o guardarlo como PDF mediante window.print().

const downloadButton = document.querySelector(".ticket__download");

function handleDownload() {
    window.print();
}

if (downloadButton) {
    downloadButton.addEventListener("click", handleDownload);
}


// Compartir billete
// He consultado a la IA para saber cómo copiar la URL del billete al portapapeles mediante navigator.clipboard.

const shareButton = document.querySelector(".ticket__share");

function handleShare() {
    navigator.clipboard.writeText(window.location.href);
    alert("Enlace del billete copiado.");
}

if (shareButton) {
    shareButton.addEventListener("click", handleShare);
}