// Oznaka v povezavi podrobnosti.html?id=... je tudi začetek imena slike.
const vozila = [
  {
    id: "bmw-320d",
    model: "BMW 320d M Sport",
    cena: 24900,
    letnik: 2021,
    kilometri: 89000,
    gorivo: "Dizel",
    moc: 140,
    opis: "Limuzina z 8-stopenjskim avtomatskim menjalnikom in zadnjim pogonom.",
    lastnistvo: "En lastnik od prve registracije leta 2021.",
    servis: "Pri 84.300 km so zamenjali motorno olje in oljni filter ter pregledali zavore."
  },
  {
    id: "audi-a4",
    model: "Audi A4 Avant 40 TDI",
    cena: 22500,
    letnik: 2020,
    kilometri: 112000,
    gorivo: "Dizel",
    moc: 140,
    opis: "Karavan s 7-stopenjskim menjalnikom S tronic in sprednjim pogonom.",
    lastnistvo: "Dva lastnika od prve registracije leta 2020.",
    servis: "Pri 108.200 km so zamenjali motorno olje, zračni filter in sprednje zavorne ploščice."
  },
  {
    id: "golf-gti",
    model: "Volkswagen Golf GTI",
    cena: 24900,
    letnik: 2022,
    kilometri: 65000,
    gorivo: "Bencin",
    moc: 180,
    opis: "Kombilimuzina s 7-stopenjskim menjalnikom DSG in sprednjim pogonom.",
    lastnistvo: "En lastnik od prve registracije leta 2022.",
    servis: "Pri 60.000 km so zamenjali motorno olje in svečke ter pregledali podvozje."
  }
];

function prikaziGalerijo(avto) {
  const galerija = document.querySelector(".car-gallery");
  const predloga = document.querySelector("#pogled");
  const pogledi = [
    ["", "Pogled od spredaj"],
    ["-zadaj", "Pogled od zadaj"],
    ["-kabina", "Voznikov prostor"],
    ["-platisce", "Sprednje platišče"]
  ];

  for (const [pripona, pogled] of pogledi) {
    const element = predloga.content.cloneNode(true);
    const izbira = element.querySelector("input");
    const pot = "slike/vozila/" + avto.id + pripona + ".webp";
    izbira.checked = pripona === "";
    izbira.setAttribute("aria-label", pogled);
    element.querySelector(".thumb").src = pot;
    element.querySelector(".photo").src = pot;
    element.querySelector(".photo").alt = avto.model + " – " + pogled;
    galerija.append(element);
  }
}

function prikaziVozilo(avto) {
  document.title = avto.model + " | Apex Garaža";
  document.querySelector("#model").textContent = avto.model;
  document.querySelector(".car-price").textContent = avto.cena.toLocaleString("sl-SI") + " €";
  document.querySelector("#car-year").textContent = avto.letnik;
  document.querySelector("#car-km").textContent = avto.kilometri.toLocaleString("sl-SI") + " km";
  document.querySelector("#car-fuel").textContent = avto.gorivo;
  document.querySelector("#car-power").textContent = avto.moc + " kW";
  document.querySelector(".drive").textContent = avto.opis;
  document.querySelector("#lastnistvo").textContent = avto.lastnistvo;
  document.querySelector("#servis").textContent = avto.servis;
  document.querySelector("#povprasevanje").href += "?subject=" + encodeURIComponent(avto.model);
  document.querySelector("#natisni").addEventListener("click", () => window.print());
  prikaziGalerijo(avto);
  document.querySelector(".car-layout").hidden = false;
  document.querySelector("#porocilo").hidden = false;
}

// Pri odpiranju datoteke brez oznake prikažemo prvi oglas.
const oznaka = new URLSearchParams(location.search).get("id") ?? vozila[0].id;
const izbranoVozilo = vozila.find(avto => avto.id === oznaka);
if (izbranoVozilo) {
  prikaziVozilo(izbranoVozilo);
} else {
  document.querySelector("#manjka").hidden = false;
}
