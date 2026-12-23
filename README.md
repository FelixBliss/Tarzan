# Tarzan — Android 3D Jungle Adventure

Android-first third-person 3D jungle action-adventure. The first release is one complete playable level following an original young jungle hero from an aircraft crash to his first encounter with a protective gorilla family.

## Current stack
- Three.js + TypeScript
- Vite development/build tooling
- Rapier 3D for physics and traversal
- Capacitor for Android packaging
- Blender and GLB/glTF for 3D asset preparation

## Project design documents
- [Full game plan](docs/GAME_PLAN.md)
- [Campaign and first-release mission design](docs/CAMPAIGN_AND_MISSIONS.md)
- [A–Z asset master list](docs/ASSET_MASTER_LIST.md)
- [Screen and navigation architecture](docs/SCREEN_ARCHITECTURE.md)
- [Art direction](docs/ART_DIRECTION.md)
- [Technical architecture](docs/TECHNICAL_ARCHITECTURE.md)
- [Asset credits and licensing register](ASSET_CREDITS.md)

## Gameplay direction
Free third-person 3D exploration and traversal: movement, running, jumping, climbing, vine swinging, sliding, crawling through hollow trees, wildlife encounters, collectibles and mission objectives. Authored chase sequences may appear as short story set pieces; this is not an endless runner.

## First release
One complete offline-capable level: **The Crash and the First Friend**. The player explores an aircraft crash site, follows signs into the forest, meets a protective gorilla, learns canopy traversal, passes through a hollow tree and reaches the gorilla family's refuge. These are connected beats/checkpoints within one level, not separate release levels. Later life stages, regions and expanded combat are future content.

## Story and intellectual property
The protagonist, gorilla family, story events, character designs, costume, dialogue, UI, music and visual identity must be original. The story uses a broad jungle-adventure premise and must not copy protected Tarzan/Disney character designs, film scenes, dialogue, logos, music or ripped game assets. The working project name is not a confirmed public release title.

## Product structure
Dedicated splash, home, save slots, character selection, world map, chapter briefing, mission selection, mission briefing, gameplay, pause, results, collection, progression and settings screens. Release one exposes only the first complete playable level; later regions may remain locked or marked as future content.

## Current implementation status
The repository contains the app foundation and separate navigation/game screens. The current hero and environment still require final art integration; robust traversal, authored first-level environment, gorilla interactions, mission objectives, asset integration and Capacitor Android packaging remain work items. No APK/AAB has been completed or device-tested yet. Consult the design documents for the current approved scope.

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
Use original or properly licensed models, textures, animation, sound and music. Verify each asset's license and record its creator, source, attribution and modifications. Do not include unauthorized copyrighted Tarzan/Disney character assets, film content, music, logos or ripped game assets. Paid assets require explicit approval.
