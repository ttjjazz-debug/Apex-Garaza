# Testni scenarij 2: Preverjanje zgodovine vozila in pošiljanje povpraševanja

- **Avtor:** Tjaž Pahor (`ttjjazz-debug`)
- **ID testa:** TS-02
- **Namen:** Preveriti, ali lahko obiskovalec odpre zgodovino vozila (`zgodovina.html`) in nato prek kontaktnega obrazca (`kontakt.html`) odda povpraševanje za ogled ali dodatne podatke.
- **Predpogoji:**
  - Odprt brskalnik z dostopom do interneta (ali lokalno zagnan strežnik v mapi repozitorija).
  - Odprta objavljena stran `https://ttjjazz-debug.github.io/Apex-Garaza/` oziroma lokalni `index.html`.
  - Pripravljeni testni podatki za pošiljanje obrazca (ime, e-pošta, vprašanje).

## Koraki za izvedbo

1. Odpri `https://ttjjazz-debug.github.io/Apex-Garaza/` v brskalniku.
2. V navigacijski vrstici klikni na **Zgodovina in podatki** (`zgodovina.html`).
3. Preveri, da so prikazani podatki o preteklih lastnikih, servisih in morebitnih poškodbah.
4. V navigacijski vrstici klikni na **Kontakt** (`kontakt.html`).
5. Izpolni obvezna polja v kontaktnem obrazcu (ime, e-poštni naslov, sporočilo).
6. Klikni gumb za pošiljanje obrazca.

## Pričakovani rezultat

- Stran `zgodovina.html` prikaže pregledno evidenco brez praznih ali pokvarjenih razdelkov.
- Obrazec na `kontakt.html` potrdi vnos (oz. opozori, če manjka obvezno polje).
