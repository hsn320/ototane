const seedSelect = document.getElementById("seedSelect");
const SeedBtn = document.getElementById("seedBtn");

SeedBtn.addEventListener("click", () => {
    // seedSelect.classList.toggle('is-open');
    if (seedSelect) seedSelect.style.display = 'block';
})