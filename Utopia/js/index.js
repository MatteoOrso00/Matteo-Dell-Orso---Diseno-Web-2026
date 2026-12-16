// Buscador de experiencias

const searchForm = document.querySelector(".search-form");
const searchInput = document.querySelector('input[name="search"]');
const cards = document.querySelectorAll(".card-experience");

searchForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const search = searchInput.value.toLowerCase()

    cards.forEach(function(card) {
        const title = card.querySelector("h3").textContent.toLowerCase();

        if (title.includes(search)) {
            card.style.display = ""
        } else {
            card.style.display = "none"
        }
    })
})