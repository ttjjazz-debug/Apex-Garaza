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

// Elementi obrazca in predogleda
const form = document.querySelector("#objavi-obrazec");
const vinInput = document.querySelector("#vin");
const znamkaInput = document.querySelector("#znamka");
const modelInput = document.querySelector("#model");
const letnikInput = document.querySelector("#letnik");
const kmInput = document.querySelector("#kilometri");
const cenaInput = document.querySelector("#cena");
const fotoInput = document.querySelector("#fotografije");
const opisInput = document.querySelector("#opis");

const previewTitle = document.querySelector("#predogled-naslov-vozila");
const previewVin = document.querySelector("#predogled-vin");
const previewYear = document.querySelector("#predogled-letnik");
const previewKm = document.querySelector("#predogled-km");
const previewDesc = document.querySelector("#predogled-opis");
const previewPrice = document.querySelector("#predogled-cena");
const previewImg = document.querySelector("#predogled-slika");
const statusText = document.querySelector("#stanje-predstavitve");

function posodobiPredogled() {
  const znamka = znamkaInput.value.trim();
  const model = modelInput.value.trim();
  const naslov = [znamka, model].filter(Boolean).join(" ") || "Izbrano športno vozilo";

  previewTitle.textContent = naslov;
  previewVin.textContent = "VIN: " + (vinInput.value.trim() || "ni vnesen");
  previewYear.textContent = letnikInput.value.trim() || "—";

  const kmNum = Number(kmInput.value);
  previewKm.textContent = kmInput.value.trim() ? kmNum.toLocaleString("sl-SI") + " km" : "—";

  const cenaNum = Number(cenaInput.value);
  previewPrice.textContent = cenaInput.value.trim() ? cenaNum.toLocaleString("sl-SI") + " €" : "— €";

  previewDesc.textContent = opisInput.value.trim() || "Vnesi opis vozila, opremo in opravljen servis.";
}

fotoInput.addEventListener("change", () => {
  const datoteka = fotoInput.files && fotoInput.files[0];
  if (!datoteka) return;
  const reader = new FileReader();
  reader.onload = () => {
    previewImg.src = String(reader.result);
    previewImg.alt = "Naložena fotografija vozila: " + (previewTitle.textContent || "");
  };
  reader.readAsDataURL(datoteka);
});

document.querySelector("#izpolni-primer").addEventListener("click", () => {
  vinInput.value = "WBA5R1C09MFH12345";
  znamkaInput.value = "BMW";
  modelInput.value = "320d M Sport";
  letnikInput.value = "2021";
  kmInput.value = "89000";
  cenaInput.value = "24900";
  opisInput.value = "En lastnik od leta 2021. Pri 84.300 km zamenjano motorno olje in filter ter pregledane zavore.";
  previewImg.src = "slike/vozila/bmw-320d.webp";
  posodobiPredogled();
  statusText.textContent = "Vzorčni podatki so pripravljeni v predogledu (predstavitveni primer).";
});

document.querySelector("#gumb-predogled").addEventListener("click", () => {
  posodobiPredogled();
  statusText.textContent = "Predogled je posodobljen (podatki ostanejo le v brskalniku).";
});

form.addEventListener("submit", event => {
  event.preventDefault();
  posodobiPredogled();
  statusText.textContent = "Predstavitveni obrazec: oglas se ne shrani v podatkovno bazo in ni objavljen na spletu.";
});

posodobiPredogled();