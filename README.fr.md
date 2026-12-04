[🇬🇧 English](README.md) | [🇮🇹 Italiano](README.it.md) | [🇪🇸 Español](README.es.md) | **🇫🇷 Français** | [🇩🇪 Deutsch](README.de.md)

# ★ midigen

![midigen : choisis un genre, tourne la roue feel, exporte le MIDI](docs/screenshot-midigen.png)

![Démo midigen : crée, ajuste les accords, joue le piano roll, exporte](docs/demo-midigen.gif)

Générateur MIDI local : bibliothèque JS sans dépendance + app mobile hors-ligne — 8 presets de style avec leurs sonorités, roue feel + genres, mixeur, piano roll éditable, sections arrangeables, export de vrais `.mid`, MP3 et WAV. Toutes les données restent sur ton appareil. Fonctionne sur **Mac, PC, iOS et Android**. ★ BoduareLabs ©.

## Fonctionnalités

- 🎹 8 presets de style (trap, drill, disco, pluggnb, house, cinematic, soul, boombap) construits depuis 21 spécifications musicales intégrées — seedés, déterministes
- 🎛 Roue feel + genres avec Blend, tempo/key/swing/humanize, grille 4×4, mixeur (faders, mutes, timbres), sections avec split/extend, piano roll avec undo
- 🎼 Piano roll éditable (tap = ajouter/retirer), export `.mid` réel + MP3 (défaut) ou WAV via WebAudio
- 📚 Bibliothèque JS (`src/midigen/`) : progressions, batteries, basse 808, mélodies, arrangement, writer SMF — `npm test`, 100 asserts

## Démarrage rapide

```bash
git clone https://github.com/xil686344-cpu/midigen.git
cd midigen
```

1. Ouvre `index.html` (ou `python3 server.py`).
2. Create : choisis un genre, tourne la roue feel, appuie sur play.
3. Export : sauvegarde le vrai `.mid`, le MP3 ou le WAV. Bibliothèque : `node examples/make-examples.mjs`, `npm test`.

## Confidentialité

Tout reste sur ton appareil. Le MIDI et l'audio générés ne quittent jamais le navigateur.


## Historique

- **2026-12-04 — v4** : Blend des genres (pastille +Blend : batterie, basse, accords, lead et progression piochés dans plusieurs genres, BPM moyen) ; export audio multiformat avec MP3 par défaut (encodeur offline 128 kbps) + WAV ; APK dans `dist/`.
- **2026-12-04 — v3** : UI entièrement repensée (anneaux Create, roue feel, genres, mixeur, piano roll éditable, arrange, song, export, bibliothèque) ; timbres par piste avec caractère par style ; les sections custom survivent au rebuild ; GIF démo + capture ; build APK.
- **2026-12-04 — moteur audio** : vrai moteur WebAudio (kits A/B, basse 808/Sub/Pluck, leads Saw/Pluck/Soft/Strings, accords Stab/Pad/Keys) ; correctifs de changement de style ; nav safe-area.
- **2026-12-04 — base** : layout standard BoduareLabs © (app à la racine, shell PWA, wrappers android/ios, build APK sur CI) ; README en 5 langues ; correctifs Gradle/AGP/Kotlin.
- **Moteur** : bibliothèque JS sans dépendance construite sur 21 spécifications musicales intégrées — 8 styles déterministes seedés, progressions, batteries, basse 808, mélodies, arrangement, writer SMF (`npm test`, 100 asserts, exemples `.mid`).

## Licence

**MIT © 2026 BoduareLabs ©** — texte complet dans [`LICENSE`](LICENSE).











<p align="center">BoduareLabs ©</p>
