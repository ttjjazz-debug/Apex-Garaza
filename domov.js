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

// Modeli v izbirniku se prilagodijo izbrani znamki.
const form = document.querySelector(".search-form");
const cards = [...document.querySelectorAll(".vehicle-card")];
const title = document.querySelector("#oglasi");
const more = document.querySelector(".section-heading a");
const reset = document.querySelector("#reset");
const empty = document.querySelector(".empty");
const saved = document.querySelector("#saved");
const brand = form.elements.znamka;
const model = form.elements.model;

function updateModels() {
  const selected = model.value;
  model.replaceChildren(new Option("Vsi modeli", ""));
  for (const card of cards) {
    if (!brand.value || card.dataset.brand === brand.value) {
      const name = card.dataset.model;
      model.add(new Option(name, name, false, name === selected));
    }
  }
}

brand.addEventListener("change", updateModels);
updateModels();

// Iskalnik filtrira izpostavljena vozila, dodatna ponudba je na vozila.html.
function showCars(mode) {
  const filters = form.elements;
  const favoritesOnly = mode === "saved";
  saved.setAttribute("aria-pressed", favoritesOnly);
  let count = 0;
  for (const card of cards) {
    const matches =
      (!brand.value || card.dataset.brand === brand.value) &&
      (!model.value || card.dataset.model === model.value) &&
      Number(card.querySelector("time").textContent) >= Number(filters.letnik.value) &&
      (!filters.cena.value || Number(card.querySelector("data").value) <= Number(filters.cena.value)) &&
      (!filters.gorivo.value || card.querySelector(".fuel").textContent === filters.gorivo.value);

    const isSaved = card.querySelector(".favorite").getAttribute("aria-pressed") === "true";
    card.hidden = favoritesOnly ? !isSaved : !matches;
    if (!card.hidden) count++;
  }

  title.textContent = "Izpostavljena vozila";
  if (mode === "search") title.textContent = "Rezultati iskanja (" + count + ")";
  if (favoritesOnly) title.textContent = "Shranjena vozila (" + count + ")";
  more.hidden = mode !== "all";
  reset.hidden = mode === "all";
  empty.hidden = count > 0;
  empty.textContent = favoritesOnly
    ? "Za shranjevanje vozila klikni srce na njegovi sliki."
    : "Med izpostavljenimi vozili ni zadetkov. Poskusi z drugimi filtri.";
}

function focusResults() {
  title.focus({ preventScroll: true });
  title.scrollIntoView({ block: "start" });
}

form.addEventListener("submit", event => {
  event.preventDefault();
  showCars("search");
  focusResults();
});

function clearFilters() {
  form.reset();
  updateModels();
  showCars("all");
}

reset.addEventListener("click", () => {
  clearFilters();
  title.focus({ preventScroll: true });
});
saved.addEventListener("click", () => {
  const open = saved.getAttribute("aria-pressed") === "true";
  clearFilters();
  if (!open) showCars("saved");
  focusResults();
});

// Shranjevanje je lokalno. Če je shramba blokirana, izbor velja do osvežitve.
const dialog = document.querySelector("#car-info");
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
    if (saved.getAttribute("aria-pressed") === "true") {
      showCars("saved");
      title.focus({ preventScroll: true });
    }
  });

  card.querySelector(".details").addEventListener("click", () => {
    dialog.querySelector("#car-name").textContent = card.querySelector("h3").textContent;
    dialog.querySelector("#car-photo").replaceChildren(card.querySelector("img").cloneNode(true));
    dialog.querySelector("#car-description").replaceChildren(
      card.querySelector("data").cloneNode(true),
      card.querySelector(".vehicle-specs").cloneNode(true),
      card.querySelector("template").content.cloneNode(true)
    );
    dialog.showModal();
  });
}

document.querySelector("#post-ad").addEventListener("click", () => {
  document.querySelector("#new-ad").showModal();
});
