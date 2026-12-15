# SELENIA: Verdant Forest Prototype

A standalone offline-first 2D RPG vertical slice, independent of the main SELENIA repository.

## Current slice
- Phaser 3 bundled locally with Vite.
- Procedural forest clearing with trees, undergrowth, rocks, flowers, stream, path and cottage.
- Keyboard and touchscreen movement, camera follow, collision and interaction prompts.
- Player idle/walk animation, two NPCs and two forest creatures.
- Node automated tests and GitHub Actions build.

## Run
```bash
npm install
npm run dev
npm test
npm run build
```

Controls: WASD/arrows to move; E or Space to interact. Mobile has touch controls.

The first pass is an integrated technical slice, not final production art or a complete SELENIA release. Android APK packaging, persistent saves, interiors, autonomous NPCs and final directional sprite atlases remain future work. Measure FPS on the target tablet before claiming performance targets.

See `docs/ART_DIRECTION.md`, `docs/ARCHITECTURE.md` and `docs/TEST_PLAN.md`.