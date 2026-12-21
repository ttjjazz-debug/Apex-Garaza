# KLM ocena – Objava in predogled oglasa

**Avtor:** Jakob Šimunić (JakobSimunic)  
**ID testa:** TS-03  
**Metoda:** Keystroke-Level Model (KLM)

## Uporabljeni operatorji

| Operator | Pomen | Čas |
|---|---|---:|
| K | Pritisk tipke | 0,28 s |
| P | Premik miške na cilj | 1,10 s |
| B | Pritisk ali spust gumba miške | 0,10 s |
| H | Premik roke med miško in tipkovnico | 0,40 s |
| M | Miselna priprava | 1,35 s |
| R | Odziv sistema | Izmerjeno |

En klik miške predstavlja dva operatorja B (2B = 0,20 s).

## Meritve odzivnega časa sistema

Meritve so bile izvedene v brskalniku Google Chrome z uporabo
razvojnih orodij DevTools (Network in Performance).

Za nalaganje strani je bil uporabljen čas Load, za posamezne
interakcije pa vrednosti INP iz ločenih snemanj kot približki
odzivnega časa sistema.

| Dejanje | Oznaka | Odzivni čas |
|---|---|---:|
| Odpiranje strani za objavo oglasa | R1 | 1,010 s |
| Samodejno izpolnjevanje podatkov | R2 | 0,015 s |
| Posodobitev predogleda oglasa | R3 | 0,008 s |
| Prikaz obvestila o objavi | R4 | 0,008 s |

## KLM analiza testnega scenarija

Predpostavljamo, da ima uporabnik na začetku roko na miški
in da pozna postopek izvedbe testa. Kratka preverjanja rezultatov
so ocenjena z enim operatorjem M. Čas drsenja po strani ni vključen.

| Korak | Opis dejanja | Operatorji | Čas |
|---|---|---|---:|
| 1 | Klik na gumb »Objavi oglas« | M + P + 2B + R1 | 3,660 s |
| 2 | Preverjanje odprte strani | M | 1,350 s |
| 3 | Samodejno izpolnjevanje vzorčnih podatkov | M + P + 2B + R2 | 2,665 s |
| 4 | Preverjanje izpolnjenih podatkov | M | 1,350 s |
| 5 | Klik v polje za vnos cene | M + P + 2B | 2,650 s |
| 6 | Premik roke na tipkovnico in Ctrl + A | H + 2K | 0,960 s |
| 7 | Vnos nove cene 23500 | 5K | 1,400 s |
| 8 | Premik roke na miško in klik na »Predogled oglasa« | H + M + P + 2B + R3 | 3,058 s |
| 9 | Preverjanje posodobljene cene | M | 1,350 s |
| 10 | Klik na »Objavi oglas (predstavitev)« | M + P + 2B + R4 | 2,658 s |
| 11 | Preverjanje obvestila o objavi | M | 1,350 s |
| | **Skupaj** | | **22,451 s** |

## Skupni predvideni čas

T = 9M + 5P + 10B + 2H + 7K + R1 + R2 + R3 + R4

T = 9 × 1,35 + 5 × 1,10 + 10 × 0,10 + 2 × 0,40
+ 7 × 0,28 + 1,010 + 0,015 + 0,008 + 0,008

**Skupni predvideni čas izvedbe je približno 22,45 sekunde.**

## Komentar in predlog izboljšave

Največ časa med posameznimi koraki vzame odpiranje strani
za objavo oglasa (3,66 s), saj vključuje miselno pripravo,
premik miške, klik in čakanje na nalaganje strani.

Dodaten čas zahteva spreminjanje cene in ročno posodabljanje
predogleda oglasa.

**Predlog izboljšave:** Predogled oglasa bi se lahko samodejno
posodobil ob spremembi podatkov v obrazcu. Tako uporabniku
ne bi bilo treba posebej klikniti gumba »Predogled oglasa«,
kar bi zmanjšalo število potrebnih dejanj in skrajšalo čas
izvedbe postopka.