# Technical Architecture

## Runtime stack
- TypeScript and Three.js: rendering, scene graph, camera, animation and UI integration.
- Rapier 3D: character collision, rigid bodies, dynamic obstacles and triggers.
- Custom traversal controller: stable vine swing, momentum, release, catch, climb and air control integrated with Rapier.
- Vite: development and optimized web build.
- Capacitor: Android application shell, lifecycle, haptics/audio integration and release packaging.
- GLB/glTF: characters, environments, props and animation clips.

## Application architecture
Keep systems separated by responsibility. Avoid a monolithic entry file.

Suggested modules:
- src/app/: boot, app state, navigation and screen registry.
- src/screens/: splash, home, save slots, character select, world map, chapter, mission select, briefing, gameplay, pause, results, collection and settings.
- src/game/: game session, level loader, mission graph, checkpoint and progression.
- src/player/: movement, camera, animation state, traversal and combat.
- src/physics/: Rapier world, collision layers, triggers, swing constraints and query helpers.
- src/world/: biome scene composition, streaming, lighting, foliage and water.
- src/ai/: wildlife and enemy state machines.
- src/ui/: forest UI kit, buttons, panels, HUD and touch controls.
- src/audio/: ambience, music, effects and audio focus.
- src/data/: typed chapter, mission, character, item and tuning definitions.
- src/platform/: Capacitor lifecycle, storage, haptics and Android behavior.

## Scene and screen boundaries
- Menu screens are not gameplay scenes.
- Each chapter/mission loads a distinct level configuration and can stream reusable environment chunks.
- Gameplay HUD is minimal. Mission briefing, inventory, settings and results are separate screens.
- Use typed screen routes and a navigation stack; do not place all page content in one DOM or canvas scene.

## Physics and traversal
- Use a kinematic character controller for predictable movement and Rapier queries for ground/obstacle detection.
- Swing ropes use a stable constraint/pendulum representation; a visual rope alone is not physics.
- Anchor detection uses tagged authored anchors plus range/visibility checks.
- Preserve tangential velocity on release. Add steer/pump input, air control, catch validation and landing recovery.
- Use swept queries or substeps for fast movement to reduce tunneling.
- Tune physics against real Android frame times.

## Mission data
Missions are data-driven and independently loadable. Each definition includes id, chapter id, level scene, objective graph, checkpoints, unlock conditions, rewards, hazards, enemy/wildlife sets and asset bundle references. Validate definitions with schema/tests.

## Android
- Landscape orientation; touch-first controls with adjustable layout and sensitivity.
- Handle pause/resume, Android back, audio focus, safe areas and app lifecycle.
- Local-first first mission; chapter bundles may download later only after size and offline policy are decided.
- Package APK for device testing and signed AAB for store release.
- Keep signing keys and secrets out of Git.

## Performance gates
- Establish minimum supported device and baseline test device before art lock.
- Profile CPU, GPU, memory, thermal behavior and battery.
- Use KTX2/Basis textures, Meshopt, LOD, instancing, culling, pooled effects, compressed audio and limited real-time shadows.
- Verify actual APK/AAB size. The <=60 MB initial package is a target, not an assumption.
- Test at 30 FPS on baseline devices; allow 60 FPS on stronger devices with adaptive quality.
