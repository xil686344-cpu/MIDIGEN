[🇬🇧 English](README.md) | [🇮🇹 Italiano](README.it.md) | **🇪🇸 Español** | [🇫🇷 Français](README.fr.md) | [🇩🇪 Deutsch](README.de.md)

# ★ MIDIGEN

![MIDIGEN: elige un género, gira la rueda feel, exporta el MIDI](docs/screenshot-MIDIGEN.png)

![Demo de MIDIGEN: crea, ajusta acordes, toca el piano roll, exporta](docs/demo-MIDIGEN.gif)

Generador MIDI local: librería JS sin dependencias + app móvil offline — 8 presets de estilo con sus sonoridades, rueda feel + géneros, mezclador, piano roll editable, secciones arreglables, exportación de `.mid` reales, MP3 y WAV. Todos los datos quedan en tu dispositivo. Funciona en **Mac, PC, iOS y Android**. ★ BoduareLabs ©.

## Funciones

- 🎹 8 presets de estilo (trap, drill, disco, pluggnb, house, cinematic, soul, boombap) construidos desde 21 especificaciones musicales integradas — con semilla, deterministas
- 🎛 Rueda feel + géneros con Blend, tempo/key/swing/humanize, rejilla 4×4, mezclador (faders, muteos, timbres), secciones con split/extend, piano roll con undo
- 🎼 Piano roll editable (tap = añadir/quitar), export `.mid` real + MP3 (defecto) o WAV vía WebAudio
- 📚 Librería JS (`src/MIDIGEN/`): progresiones, baterías, bajo 808, melodías, arreglo, writer SMF — `npm test`, 100 asserts

## Inicio rápido

```bash
git clone https://github.com/xil686344-cpu/MIDIGEN.git
cd MIDIGEN
```

1. Abre `index.html` (o `python3 server.py`).
2. Create: elige un género, gira la rueda feel, pulsa play.
3. Export: guarda el `.mid` real, el MP3 o el WAV. Librería: `node examples/make-examples.mjs`, `npm test`.

## Privacidad

Todo queda en tu dispositivo. El MIDI y el audio generados nunca salen del navegador.


## Historial

- 12/4/2026 — primera subida: motor JS, README raíz, GIF demo, READMEs en 5 idiomas.
- 12/4/2026 — layout estándar BoduareLabs © (app en root, shell PWA, wrappers android/ios, build APK en CI); arreglos Gradle 8.10.2, AGP, JVM 17.
- 12/4/2026 — verdadero motor WebAudio (kits A/B, bajo 808/Sub/Pluck, leads Saw/Pluck/Soft/Strings, acordes Stab/Pad/Keys); arreglos de cambio de estilo; nav safe-area.
- 12/4/2026 — UI rediseñada por completo (anillos Create, rueda feel, géneros, mezclador, piano roll editable, arrange, song, export, biblioteca); timbres por pista; secciones a salvo; build APK; GIF demo + captura.
- 12/4/2026 — v4: Blend de géneros (píldora +Blend, BPM promedio), MP3 por defecto (encoder offline 128 kbps) o WAV, APK en `dist/`, release v4.
- 12/4/2026 — limpieza README: sección Monterey/Trashcan eliminada, historial con fechas, BoduareLabs © en todas partes.

## Licencia

**MIT © 2026 BoduareLabs ©** — texto completo en [`LICENSE`](LICENSE).











<p align="center">BoduareLabs ©</p>
