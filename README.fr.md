[🇬🇧 English](README.md) | [🇮🇹 Italiano](README.it.md) | [🇪🇸 Español](README.es.md) | **🇫🇷 Français** | [🇩🇪 Deutsch](README.de.md)

# ★ midigen

![midigen : choisis un genre, tourne la roue feel, exporte le MIDI](docs/screenshot-midigen.png)

![Démo midigen : crée, ajuste les accords, joue le piano roll, exporte](docs/demo-midigen.gif)

Générateur MIDI local à partir des spécifications Songen : bibliothèque JS sans dépendance + app mobile hors-ligne — 8 presets de style avec leurs sonorités, roue feel + genres, mixeur, piano roll éditable, sections arrangeables, export de vrais `.mid` et WAV. Toutes les données restent sur ton appareil. Fonctionne sur **Mac, PC, iOS et Android**. ★ BoduareLabs ©.

## Fonctionnalités

- 🎹 8 presets de style (trap, drill, disco, pluggnb, house, cinematic, soul, boombap) construits depuis 21 spécifications Songen — seedés, déterministes
- 🎛 Roue feel + genres, tempo/key/swing/humanize, grille 4×4, mixeur (faders, mutes, timbres), sections avec split/extend, piano roll avec undo
- 🎼 Piano roll éditable (tap = ajouter/retirer), export `.mid` réel + WAV via WebAudio
- 📚 Bibliothèque JS (`src/midigen/`) : progressions, batteries, basse 808, mélodies, arrangement, writer SMF — `npm test`, 100 asserts

## Démarrage rapide

```bash
git clone https://github.com/xil686344-cpu/midigen.git
cd midigen
```

1. Ouvre `index.html` (ou `python3 server.py`).
2. Create : choisis un genre, tourne la roue feel, appuie sur play.
3. Export : sauvegarde le vrai `.mid` ou le WAV. Bibliothèque : `node examples/make-examples.mjs`, `npm test`.

## Confidentialité

Tout reste sur ton appareil. Le MIDI et l'audio générés ne quittent jamais le navigateur.

## Monterey sur Mac Pro 2013 (Trashcan) : TIPS et WORKAROUNDS

Pensé pour ce Mac : **Mac Pro 2013 (MacPro6,1, Trashcan) — Xeon 6-core, 64 Go de RAM, double AMD FirePro D500 — avec macOS Monterey (12.x)**, le dernier macOS officiel pour cette machine. Catalina reste supportée : ci-dessous des notes pour Monterey.

- **Navigateur** : sur Monterey utilise Chrome ou Firefox à jour (Safari 16 suffit pour les bases ; l'aperçu WebAudio est meilleur sur Chrome). Tout tourne en local : ouvre `index.html` ou lance `python3 server.py 808X` puis http://localhost:808X.
- **Audio** : aperçu et export WAV en WebAudio, 100% sur l'appareil. Sans compte, sans cloud.
- **Installable et hors-ligne** : sur iPhone/Android Partager → Ajouter à Home ; sur Mac/PC ça marche comme page hors-ligne. Sans compte, sans cloud.
- **WORKAROUND ports** : si le port est occupé change-le (`python3 server.py 8085`) ou quitte l'autre app — le Trashcan Pack utilise 8081–8098.

## Licence

**MIT © 2026 BoduareLabs** — texte complet dans [`LICENSE`](LICENSE).











<p align="center">BoduareLabs ©</p>
