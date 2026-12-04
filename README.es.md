[🇬🇧 English](README.md) | [🇮🇹 Italiano](README.it.md) | **🇪🇸 Español** | [🇫🇷 Français](README.fr.md) | [🇩🇪 Deutsch](README.de.md)

# ★ midigen

![midigen: elige un género, gira la rueda feel, exporta el MIDI](docs/screenshot-midigen.png)

![Demo de midigen: crea, ajusta acordes, toca el piano roll, exporta](docs/demo-midigen.gif)

Generador MIDI local: librería JS sin dependencias + app móvil offline — 8 presets de estilo con sus sonoridades, rueda feel + géneros, mezclador, piano roll editable, secciones arreglables, exportación de `.mid` reales, MP3 y WAV. Todos los datos quedan en tu dispositivo. Funciona en **Mac, PC, iOS y Android**. ★ BoduareLabs ©.

## Funciones

- 🎹 8 presets de estilo (trap, drill, disco, pluggnb, house, cinematic, soul, boombap) construidos desde 21 especificaciones musicales integradas — con semilla, deterministas
- 🎛 Rueda feel + géneros con Blend, tempo/key/swing/humanize, rejilla 4×4, mezclador (faders, muteos, timbres), secciones con split/extend, piano roll con undo
- 🎼 Piano roll editable (tap = añadir/quitar), export `.mid` real + MP3 (defecto) o WAV vía WebAudio
- 📚 Librería JS (`src/midigen/`): progresiones, baterías, bajo 808, melodías, arreglo, writer SMF — `npm test`, 100 asserts

## Inicio rápido

```bash
git clone https://github.com/xil686344-cpu/midigen.git
cd midigen
```

1. Abre `index.html` (o `python3 server.py`).
2. Create: elige un género, gira la rueda feel, pulsa play.
3. Export: guarda el `.mid` real, el MP3 o el WAV. Librería: `node examples/make-examples.mjs`, `npm test`.

## Privacidad

Todo queda en tu dispositivo. El MIDI y el audio generados nunca salen del navegador.


## Historial

- **2026-12-04 — v4**: Blend de géneros (píldora +Blend: batería, bajo, acordes, lead y progresión de varios géneros, BPM promedio); export de audio multiformato con MP3 por defecto (encoder offline 128 kbps) + WAV; APK en `dist/`.
- **2026-12-04 — v3**: UI rediseñada por completo (anillos Create, rueda feel, géneros, mezclador, piano roll editable, arrange, song, export, biblioteca); timbres por pista con carácter por estilo; las secciones personalizadas sobreviven al rebuild; GIF demo + captura; build APK.
- **2026-12-04 — motor de audio**: verdadero motor WebAudio (kits A/B, bajo 808/Sub/Pluck, leads Saw/Pluck/Soft/Strings, acordes Stab/Pad/Keys); arreglos de cambio de estilo; nav safe-area.
- **2026-12-04 — base**: layout estándar BoduareLabs © (app en root, shell PWA, wrappers android/ios, build APK en CI); READMEs en 5 idiomas; arreglos Gradle/AGP/Kotlin.
- **Motor**: librería JS sin dependencias construida sobre 21 especificaciones musicales integradas — 8 estilos deterministas con semilla, progresiones, baterías, bajo 808, melodías, arreglo, writer SMF (`npm test`, 100 asserts, ejemplos `.mid`).

## Licencia

**MIT © 2026 BoduareLabs ©** — texto completo en [`LICENSE`](LICENSE).











<p align="center">BoduareLabs ©</p>
