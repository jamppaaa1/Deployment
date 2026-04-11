# AT00BY10 Kirjaston Yksikkötestit

Yksikkötestit [AT00BY10](https://github.com/petri-rantanen/AT00BY10) kirjastolle käyttäen **Jestiä** ja **Coveralls**-kattavuusraportointia.

## Testien ajaminen

```bash
npm install
node --experimental-vm-modules node_modules/jest/bin/jest.js --coverage
```

## Testatut tiedostot

Kaikki 42 julkista `src/*.js`-tiedostoa on testattu. `.internal/`-hakemisto on jätetty pois tehtävänannon mukaisesti.

## Löydetyt bugit

| Funktio | Bugi |
|---|---|
| `camelCase` | Palauttaa tuloksen jossa on alussa välilyönti (`' fooBar'` eikä `'fooBar'`) |
| `chunk` | `resIndex` ei kasva while-silmukassa → **ikuinen silmukka** ei-tyhjillä taulukoilla |
| `clamp` | Logiikka on käänteinen, ylärajaa ei sovelleta koskaan |
| `compact` | `resIndex` alkaa `-1`, ensimmäinen elementti menetetään aina |
| `countBy` | Alustaa laskurin arvoon `0` eikä `1`, joten kaikki luvut ovat yhdellä pienempiä |
| `defaultTo` | Ei tarkista `NaN`-arvoa, vain `null` ja `undefined` |
| `divide` | Toteutus on `divisor/divisor` eikä `dividend/divisor`, palauttaa aina `1` |
| `eq` | Käyttää `==` eikä `===`, merkkijono ja String-objekti tulkitaan samoiksi |
| `filter` | Tulos alustetaan `[[]]` eikä `[]`, palauttaa `[[]]` kun ei löydy osumia |
| `isBuffer` | ESM-moduuliympäristössä ei tunnista Buffer-objekteja |
| `toString` | Ei käsittele `null`/`undefined`, palauttaa `"null"`/`"undefined"` eikä `""` |

## CI/CD

GitHub Actions ajaa testit automaattisesti jokaisella pushilla ja lähettää kattavuusraportin Coverallsiin.

## Testitulokset

- **209 testiä** — kaikki läpäisty ✅
- **Kattavuus: 93%** — yli vaaditun 60% ✅
