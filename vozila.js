// Glavni meni na ozkih zaslonih
const menuButton = document.querySelector("#menu-toggle");
const menu = document.querySelector("#meni");

function toggleMenu(open) {
  menu.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", open);
  menuButton.querySelector("use").setAttribute("href", open ? "#close" : "#menu");
}

menuButton.addEventListener("click", () => toggleMenu(!menu.classList.contains("open")));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.classList.contains("open")) {
    toggleMenu(false);
    menuButton.focus();
  }
});
document.addEventListener("click", event => {
  if (!event.target.closest("#meni, #menu-toggle")) toggleMenu(false);
});

// Elementi filtrov, razvrščanja in seznama vozil
const filterForm = document.querySelector("#filter-form");
const grid = document.querySelector("#seznam-vozil");
const cards = [...grid.querySelectorAll(".vehicle-card")];
const countHeading = document.querySelector("#rezultati-stevilo");
const emptyMessage = document.querySelector(".empty");
const sortSelect = document.querySelector("#razvrsti");
const resetButton = document.querySelector("#ponastavi-filtre");
const savedButton = document.querySelector("#saved");
const paginationNav = document.querySelector("#strani-nav");

const PER_PAGE = 6;
let onlySaved = false;

function formatCountLabel(count) {
  if (count === 1) return "1 vozilo";
  if (count === 2) return "2 vozili";
  if (count === 3 || count === 4) return count + " vozila";
  return count + " vozil";
}

function sortCards(list) {
  const mode = sortSelect.value;
  return [...list].sort((a, b) => {
    if (mode === "cena-narascajoce") return Number(a.dataset.cena) - Number(b.dataset.cena);
    if (mode === "cena-padajoce") return Number(b.dataset.cena) - Number(a.dataset.cena);
    if (mode === "km-narascajoce") return Number(a.dataset.km) - Number(b.dataset.km);
    return Number(b.dataset.letnik) - Number(a.dataset.letnik);
  });
}

function updatePagination(totalCount) {
  paginationNav.replaceChildren();
  if (totalCount <= PER_PAGE) {
    paginationNav.hidden = true;
    return;
  }
  paginationNav.hidden = false;
  const pages = Math.ceil(totalCount / PER_PAGE);
  for (let i = 1; i <= pages; i++) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "button";
    btn.textContent = String(i);
    paginationNav.append(btn);
  }
}

function applyFilters() {
  const cenaOd = Number(document.querySelector("#cena-od").value) || 0;
  const cenaDo = Number(document.querySelector("#cena-do").value) || Infinity;
  const letnikOd = Number(document.querySelector("#letnik-od").value) || 0;
  const letnikDo = Number(document.querySelector("#letnik-do").value) || Infinity;
  const kmDo = Number(document.querySelector("#km-do").value) || Infinity;
  const menjalnik = document.querySelector("#menjalnik").value;
  const samoVin = document.querySelector("#samo-vin").checked;

  const sorted = sortCards(cards);
  let visibleCount = 0;

  for (const card of sorted) {
    grid.append(card);
    const cena = Number(card.dataset.cena);
    const letnik = Number(card.dataset.letnik);
    const km = Number(card.dataset.km);
    const cardMenjalnik = card.dataset.menjalnik;
    const hasVin = card.dataset.vin === "da";
    const isSaved = card.querySelector(".favorite").getAttribute("aria-pressed") === "true";

    const matches =
      cena >= cenaOd &&
      cena <= cenaDo &&
      letnik >= letnikOd &&
      letnik <= letnikDo &&
      km <= kmDo &&
      (!menjalnik || cardMenjalnik === menjalnik) &&
      (!samoVin || hasVin) &&
      (!onlySaved || isSaved);

    card.hidden = !matches;
    if (matches) visibleCount++;
  }

  const prefix = onlySaved ? "Shranjena vozila" : "Rezultati iskanja";
  countHeading.textContent = `${prefix} (${formatCountLabel(visibleCount)})`;
  emptyMessage.hidden = visibleCount > 0;
  updatePagination(visibleCount);
}

filterForm.addEventListener("submit", event => {
  event.preventDefault();
  applyFilters();
});

sortSelect.addEventListener("change", applyFilters);

resetButton.addEventListener("click", () => {
  filterForm.reset();
  document.querySelector("#km-do").value = "";
  document.querySelector("#samo-vin").checked = false;
  sortSelect.value = "najnovjsi";
  onlySaved = false;
  savedButton.setAttribute("aria-pressed", "false");
  applyFilters();
});

savedButton.addEventListener("click", () => {
  onlySaved = !onlySaved;
  savedButton.setAttribute("aria-pressed", String(onlySaved));
  applyFilters();
});

// Lokalno shranjevanje priljubljenih vozil
for (const card of cards) {
  const favorite = card.querySelector(".favorite");
  const key = "apex:" + card.id;
  try {
    favorite.setAttribute("aria-pressed", localStorage.getItem(key) === "true");
  } catch {
    favorite.setAttribute("aria-pressed", "false");
  }

  favorite.addEventListener("click", () => {
    const selected = favorite.getAttribute("aria-pressed") !== "true";
    favorite.setAttribute("aria-pressed", selected);
    try {
      localStorage.setItem(key, String(selected));
    } catch {
      favorite.title = "Izbor velja do osvežitve strani";
    }
    if (onlySaved) applyFilters();
  });
}

applyFilters();