# KLM ocena 2: Preverjanje zgodovine vozila in pošiljanje povpraševanja (TS-02)

- **Avtor:** Tjaž Pahor (`ttjjazz-debug`)
- **Povezani scenarij:** `testni-scenariji/scenarij-2-zgodovina-in-kontakt.md`

| Korak | Operatorji | Izračun (s) |
| :--- | :--- | :--- |
| 1. Odprtje strani v brskalniku | `M + P + B(2) + R` | `1,35 + 1,10 + 0,20 + 1,00 = 3,65 s` |
| 2. Prehod na Zgodovina in podatki | `P + B(2) + R` | `1,10 + 0,20 + 0,60 = 1,90 s` |
| 3. Pregled lastnikov, servisov in poškodb | `M` | `1,35 s` |
| 4. Prehod na Kontakt | `P + B(2) + R` | `1,10 + 0,20 + 0,60 = 1,90 s` |
| 5. Izpolnitev obrazca (ime, e-pošta, sporočilo) | `M + P + B(2) + H + K(35) + M` | `1,35 + 1,10 + 0,20 + 0,40 + 9,80 + 1,35 = 14,20 s` |
| 6. Klik na gumb za pošiljanje | `H + P + B(2) + R` | `0,40 + 1,10 + 0,20 + 0,60 = 2,30 s` |

- **Skupni predvideni čas:** `25,25 s` (odziv sistema `R` je ocenjen za statično/lokalno predpomnjeno stran).

## Komentar

Največ časa vzame **5. korak (izpolnjevanje kontaktnega obrazca)** zaradi dolgega vnosa besedila (`K(35)`) in vmesne miselne priprave.

**Predlog izboljšave:** Dodaj vnaprej pripravljene hitre možnosti povpraševanja (npr. *Povpraševanje po ogledu*, *Zahteva za servisno knjigo*) kot izbirne gumbe, ki samodejno izpolnijo osnutek sporočila.
