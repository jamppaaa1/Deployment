# AT00BY10 Kirjaston Yksikkötestit

Yksikkötestit [AT00BY10](https://github.com/petri-rantanen/AT00BY10) kirjastolle käyttäen **Jestiä** ja **Coveralls**-kattavuusraportointia.

## Testien ajaminen

```bash
cd testing-project
npm install
node --experimental-vm-modules node_modules/jest/bin/jest.js --coverage
```

## Testitulokset

- **209 testiä** — kaikki läpäisty ✅
- **Kattavuus: 93%** — yli vaaditun 60% ✅

## CI/CD

GitHub Actions ajaa testit automaattisesti jokaisella pushilla ja lähettää kattavuusraportin Coverallsiin.

## Löydetyt bugit

Testauksessa löydettiin 11 bugia. Katso [Issues](https://github.com/jamppaaa1/Deployment/issues).
