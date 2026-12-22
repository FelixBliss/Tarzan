# Tarzan — Android Jungle Adventure

Android-first 3D jungle action-adventure. The intended product is a complete, mission-based adventure with separate screens and levels—not a single-screen test game.

## Current stack
- Three.js + TypeScript
- Vite development/build tooling
- Rapier 3D for physics and traversal
- Capacitor for Android packaging

## Project design documents
- [Full game plan](docs/GAME_PLAN.md)
- [Screen and navigation architecture](docs/SCREEN_ARCHITECTURE.md)
- [Campaign and mission design](docs/CAMPAIGN_AND_MISSIONS.md)
- [Art direction](docs/ART_DIRECTION.md)
- [Technical architecture](docs/TECHNICAL_ARCHITECTURE.md)
- [Asset credits and licensing](ASSET_CREDITS.md)

## Product structure
Dedicated splash, home, save slots, character selection, world map, chapter briefing, mission selection, mission briefing, gameplay, pause, results, collection, progression and settings screens. Missions are distinct levels with their own objectives, hazards, checkpoints and rewards.

## Gameplay direction
Third-person jungle adventure with free traversal, vine swinging, climbing, jumping, swimming, stealth, combat, rescues, environmental puzzles and authored Temple Run-style chase sequences. Chase set pieces include collapsing bridges, falling trees, rolling obstacles, river hazards and chained jumps.

## Current implementation status
The repository contains an early procedural prototype, not a finished game. Robust Rapier traversal, original character/animation assets, complete screen navigation, mission systems, art production and Capacitor Android packaging remain to be implemented. No APK/AAB has been completed or device-tested yet.

## Build and checks
Requires Node.js 22 or newer.
```bash
npm install
npm run dev
npm run typecheck
npm run build
```
GitHub Actions is configured for typecheck and production build checks. The latest attempted run was blocked by GitHub account billing/security restrictions, not a reported code compilation error.

## Performance target
Initial Android download target: <=60 MB, subject to measurement on the actual release artifact. Target 30 FPS on baseline Android devices and up to 60 FPS on stronger devices.

## Asset and IP policy
Use original or properly licensed models, textures, animation, sound and music. Verify each asset's license and record its creator, source, attribution and modifications. Do not include unauthorized copyrighted Tarzan/Disney character assets, film content, music, logos or ripped game assets.
