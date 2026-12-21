# Testni scenarij 3 – Objava in predogled oglasa

**Avtor:** Jakob Šimunić (JakobSimunic)  
**ID testa:** TS-03

## Namen

Preveriti pravilno delovanje obrazca za objavo vozila,
samodejno izpolnjevanje vzorčnih podatkov, spreminjanje
cene vozila in prikaz posodobljenega predogleda oglasa.

## Predpogoji

- Uporabnik ima dostop do interneta.
- Uporabnik uporablja spletni brskalnik z omogočenim JavaScriptom.
- Odprta je začetna stran https://ttjjazz-debug.github.io/Apex-Garaza/.
- Uporabnik uporablja računalnik z miško in tipkovnico.

## Koraki za izvedbo testa

1. Na začetni strani v zgornjem desnem kotu klikni gumb »Objavi oglas«.
2. Preveri, ali se odpre stran z naslovom »Obrazec za objavo vozila«.
3. Klikni gumb »Samodejno izpolni vzorčne podatke (BMW 320d M Sport)«.
4. Preveri, ali so se izpolnila polja z vzorčnimi podatki vozila BMW.
5. Klikni v polje za vnos cene vozila.
6. S kombinacijo tipk Ctrl + A označi obstoječo ceno.
7. Vpiši novo ceno 23500.
8. Klikni gumb »Predogled oglasa«.
9. Preveri, ali je v predogledu oglasa prikazana nova cena 23.500 €.
10. Klikni gumb »Objavi oglas (predstavitev)«.
11. Preveri, ali se prikaže obvestilo o predstavitvenem načinu objave.

## Pričakovani rezultat

- Stran za objavo oglasa se pravilno odpre.
- Obrazec se samodejno izpolni s podatki vozila BMW 320d M Sport.
- Uporabnik lahko spremeni ceno vozila.
- Predogled oglasa prikazuje novo ceno 23.500 € in fotografijo vozila.
- Po kliku na gumb za objavo se prikaže obvestilo, da se oglas
  ne shrani v podatkovno bazo in ni objavljen na spletu.