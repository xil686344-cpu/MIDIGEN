[🇬🇧 English](README.md) | [🇮🇹 Italiano](README.it.md) | **🇪🇸 Español** | [🇫🇷 Français](README.fr.md) | [🇩🇪 Deutsch](README.de.md)

# ★ midigen

![midigen: elige un género, gira la rueda feel, exporta el MIDI](docs/screenshot-midigen.png)

![Demo de midigen: crea, ajusta acordes, toca el piano roll, exporta](docs/demo-midigen.gif)

Generador MIDI local a partir de especificaciones Songen: librería JS sin dependencias + app móvil offline — 8 presets de estilo con sus sonoridades, rueda feel + géneros, mezclador, piano roll editable, secciones arreglables, exportación de `.mid` reales y WAV. Todos los datos quedan en tu dispositivo. Funciona en **Mac, PC, iOS y Android**. ★ BoduareLabs ©.

## Funciones

- 🎹 8 presets de estilo (trap, drill, disco, pluggnb, house, cinematic, soul, boombap) construidos desde 21 especificaciones Songen — con semilla, deterministas
- 🎛 Rueda feel + géneros, tempo/key/swing/humanize, rejilla 4×4, mezclador (faders, muteos, timbres), secciones con split/extend, piano roll con undo
- 🎼 Piano roll editable (tap = añadir/quitar), export `.mid` real + WAV vía WebAudio
- 📚 Librería JS (`src/midigen/`): progresiones, baterías, bajo 808, melodías, arreglo, writer SMF — `npm test`, 100 asserts

## Inicio rápido

```bash
git clone https://github.com/xil686344-cpu/midigen.git
cd midigen
```

1. Abre `index.html` (o `python3 server.py`).
2. Create: elige un género, gira la rueda feel, pulsa play.
3. Export: guarda el `.mid` real o el WAV. Librería: `node examples/make-examples.mjs`, `npm test`.

## Privacidad

Todo queda en tu dispositivo. El MIDI y el audio generados nunca salen del navegador.

## Monterey en Mac Pro 2013 (Trashcan): TIPS y WORKAROUNDS

Pensado para este Mac: **Mac Pro 2013 (MacPro6,1, Trashcan) — Xeon 6-core, 64 GB de RAM, doble AMD FirePro D500 — con macOS Monterey (12.x)**, el último macOS oficial para esta máquina. Catalina sigue soportada: abajo hay notas extra para Monterey.

- **Navegador**: en Monterey usa Chrome o Firefox actualizados (Safari 16 sirve para lo básico; la vista previa WebAudio va mejor en Chrome). Todo corre en local: abre `index.html` o ejecuta `python3 server.py 808X` y ve a http://localhost:808X.
- **Audio**: vista previa y export WAV en WebAudio, 100% en el dispositivo. Sin cuenta, sin nube.
- **Instalable y offline**: en iPhone/Android Compartir → Añadir a Home; en Mac/PC funciona como página offline. Sin cuenta, sin nube.
- **WORKAROUND puertos**: si el puerto está ocupado cámbialo (`python3 server.py 8085`) o cierra la otra app — el Trashcan Pack usa 8081–8098.

## Licencia

**MIT © 2026 BoduareLabs** — texto completo en [`LICENSE`](LICENSE).











<p align="center">BoduareLabs ©</p>
