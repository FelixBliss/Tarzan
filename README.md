# Tarzan — Android Jungle Adventure

Android-first 3D jungle action-adventure. The game uses separate forest-themed screens, a world map, chapter missions, character progression and touch-first gameplay controls.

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
The project now has separate home, world map, mission list, mission briefing, character, settings, gameplay, pause and results screens. The first campaign map and mission progression are connected to the 3D scene. The current hero and environment still need final art integration; robust Rapier traversal, combat, authored mission environments and Capacitor Android packaging remain in development. No APK/AAB has been completed or device-tested yet.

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

## Dropping in real assets
Place GLB and HDR files at the paths listed in [public/assets/README.md](public/assets/README.md). The game loads them on start. Anything missing keeps its procedural placeholder, so the game still runs. Record each file in [ASSET_CREDITS.md](ASSET_CREDITS.md) before committing it.

## Asset and IP policy
Use original or properly licensed models, textures, animation, sound and music. Verify each asset's license and record its creator, source, attribution and modifications. Do not include unauthorized copyrighted Tarzan/Disney character assets, film content, music, logos or ripped game assets.
