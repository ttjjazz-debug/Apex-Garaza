# KLM ocena 1: Iskanje in filtriranje vozil (TS-01)

- **Avtor:** Tjaž Pahor (`ttjjazz-debug`)
- **Povezani scenarij:** `testni-scenariji/scenarij-1-iskanje-in-filter.md`

| Korak | Operatorji | Izračun (s) |
| :--- | :--- | :--- |
| 1. Odprtje strani v brskalniku | `M + P + B(2) + R` | `1,35 + 1,10 + 0,20 + 1,00 = 3,65 s` |
| 2. Pregled začetne strani | `M` | `1,35 s` |
| 3. Klik na Vozila v navigaciji | `P + B(2) + R` | `1,10 + 0,20 + 0,60 = 1,90 s` |
| 4. Izbira filtra / iskalnega kriterija | `M + P + B(2) + H + K(8)` | `1,35 + 1,10 + 0,20 + 0,40 + 2,24 = 5,29 s` |
| 5. Sprožitev iskanja in pregled rezultatov | `H + P + B(2) + R` | `0,40 + 1,10 + 0,20 + 0,60 = 2,30 s` |
| 6. Odprtje podrobnosti izbranega vozila | `P + B(2) + R` | `1,10 + 0,20 + 0,60 = 1,90 s` |

- **Skupni predvideni čas:** `16,34 s` (odziv sistema `R` je ocenjen za statično/lokalno predpomnjeno stran).

## Komentar

Največ časa vzame **4. korak (izbira filtra in vnos iskalnega kriterija)** zaradi kombinacije miselne priprave, premika roke med miško in tipkovnico ter tipkanja.

**Predlog izboljšave:** Dodaj hitre gumbe (npr. pogoste znamke ali cenovne razrede) in privzeto ohranjen fokus v iskalnem polju, da uporabnik ne potrebuje menjave med miško in tipkovnico.
