[🇬🇧 English](README.md) | [🇮🇹 Italiano](README.it.md) | [🇪🇸 Español](README.es.md) | **🇫🇷 Français** | [🇩🇪 Deutsch](README.de.md)

# ★ MIDIGEN

![MIDIGEN : choisis un genre, tourne la roue feel, exporte le MIDI](docs/screenshot-MIDIGEN.png)

![Démo MIDIGEN : crée, ajuste les accords, joue le piano roll, exporte](docs/demo-MIDIGEN.gif)

Générateur MIDI local : bibliothèque JS sans dépendance + app mobile hors-ligne — 8 presets de style avec leurs sonorités, roue feel + genres, mixeur, piano roll éditable, sections arrangeables, export de vrais `.mid`, MP3 et WAV. Toutes les données restent sur ton appareil. Fonctionne sur **Mac, PC, iOS et Android**. ★ BoduareLabs ©.

## Fonctionnalités

- 🎹 8 presets de style (trap, drill, disco, pluggnb, house, cinematic, soul, boombap) construits depuis 21 spécifications musicales intégrées — seedés, déterministes
- 🎛 Roue feel + genres avec Blend, tempo/key/swing/humanize, grille 4×4, mixeur (faders, mutes, timbres), sections avec split/extend, piano roll avec undo
- 🎼 Piano roll éditable (tap = ajouter/retirer), export `.mid` réel + MP3 (défaut) ou WAV via WebAudio
- 📚 Bibliothèque JS (`src/MIDIGEN/`) : progressions, batteries, basse 808, mélodies, arrangement, writer SMF — `npm test`, 100 asserts

## Démarrage rapide

```bash
git clone https://github.com/xil686344-cpu/MIDIGEN.git
cd MIDIGEN
```

1. Ouvre `index.html` (ou `python3 server.py`).
2. Create : choisis un genre, tourne la roue feel, appuie sur play.
3. Export : sauvegarde le vrai `.mid`, le MP3 ou le WAV. Bibliothèque : `node examples/make-examples.mjs`, `npm test`.

## Confidentialité

Tout reste sur ton appareil. Le MIDI et l'audio générés ne quittent jamais le navigateur.


## Historique

- 12/4/2026 — premier upload : moteur JS, README racine, GIF démo, README en 5 langues.
- 12/4/2026 — layout standard BoduareLabs © (app à la racine, shell PWA, wrappers android/ios, build APK sur CI) ; correctifs Gradle 8.10.2, AGP, JVM 17.
- 12/4/2026 — vrai moteur WebAudio (kits A/B, basse 808/Sub/Pluck, leads Saw/Pluck/Soft/Strings, accords Stab/Pad/Keys) ; correctifs de changement de style ; nav safe-area.
- 12/4/2026 — UI entièrement repensée (anneaux Create, roue feel, genres, mixeur, piano roll éditable, arrange, song, export, bibliothèque) ; timbres par piste ; sections à l’abri ; build APK ; GIF démo + capture.
- 12/4/2026 — v4 : Blend des genres (pastille +Blend, BPM moyen), MP3 par défaut (encodeur offline 128 kbps) ou WAV, APK dans `dist/`, release v4.
- 12/4/2026 — nettoyage README : section Monterey/Trashcan supprimée, historique daté, BoduareLabs © partout.

## Licence

**MIT © 2026 BoduareLabs ©** — texte complet dans [`LICENSE`](LICENSE).











<p align="center">BoduareLabs ©</p>
