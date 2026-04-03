# WorshipFlow 🎹

Pads en tiempo real para worship y eventos.

## Stack
- React + Vite
- Tone.js (síntesis de audio en el navegador)
- PWA (Progressive Web App) — instalable en iOS, Android y desktop

## Features MVP
- 12 tonalidades con cambio sin cortar el audio
- 5 capas mezclables en tiempo real: Strings, Synth Pad, Choir, High Shimmer, Bass
- Drums con BPM ajustable (40-160) y 3 patrones: Worship, Groove, Half-time
- Carga de audio local por capa
- Offline-ready con Service Worker

## Desarrollo
```bash
npm install
npm run dev
```

## Build
```bash
npm run build        # Web/PWA
npm run build:electron  # Electron (ejecutar en Mac para generar .dmg)
```
