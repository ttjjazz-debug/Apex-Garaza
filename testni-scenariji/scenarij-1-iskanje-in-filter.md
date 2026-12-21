# Testni scenarij 1: Iskanje in filtriranje vozil

- **Avtor:** Tjaž Pahor (`ttjjazz-debug`)
- **ID testa:** TS-01
- **Namen:** Preveriti, ali lahko obiskovalec na spletni strani Apex Garaža odpre katalog vozil, uporabi iskanje/filtriranje in pregleda rezultate brez napak.
- **Predpogoji:**
  - Odprt brskalnik z dostopom do interneta (ali lokalno zagnan strežnik v mapi repozitorija).
  - Odprta objavljena stran `https://ttjjazz-debug.github.io/Apex-Garaza/` oziroma lokalni `index.html`.
  - Na voljo so vzorčni podatki o vozilih (`vozila.html` / `vozila.js`).

## Koraki za izvedbo

1. V naslovni vrstici brskalnika odpri `https://ttjjazz-debug.github.io/Apex-Garaza/`.
2. Preveri, da se naloži začetna stran (`index.html`) z glavo, navigacijo in iskalnim blokom.
3. V navigaciji klikni na **Vozila** (`vozila.html`).
4. V iskalnem polju ali filtrih izberi kriterij (npr. znamko, cenovni razred ali leto).
5. Sproži iskanje / uporabo filtra (ali preveri posodobljen seznam).
6. Klikni na izbrano vozilo, da preveriš prehod na podrobnosti (`podrobnosti.html`).

## Pričakovani rezultat

- Navigacija deluje brez 404 napak.
- Seznam vozil se omeji na zapise, ki ustrezajo izbranemu filtru (oz. prikaže sporočilo, če zadetkov ni).
- Klik na vozilo odpre stran s tehničnimi podatki in zgodovino izbranega vozila.
