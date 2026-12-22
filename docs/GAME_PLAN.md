# TARZAN — Android Game Development Plan

## Product direction
- Android only: ARM64, APK for testing and AAB for Play Store.
- Genre: third-person 3D jungle action-adventure with mission-based progression.
- Visual target: cinematic semi-realistic rainforest, scalable to mid-range Android hardware.
- Initial download budget: target <=60 MB compressed package. Measure actual release artifacts; move later chapters/assets to optional downloads if needed.
- Core differentiator: responsive momentum-based vine swinging and continuous traversal.
- Use original characters, story, music and assets. Do not use protected Tarzan/Disney designs, film footage, music, logos or ripped game assets without permission.

## Technology
- TypeScript + Three.js for rendering and scene management.
- Rapier 3D for rigid-body physics, collision and physical interactions.
- Custom swing controller layered over physics constraints for stable vine traversal.
- Vite for development and production builds.
- Capacitor for Android packaging and native lifecycle integration.
- GLB/glTF models and animation; KTX2/Basis textures; Meshopt compression.
- GitHub Actions for automated checks. Android signing credentials belong in repository secrets, never source control.

## Design pillars
1. Excellent traversal: swing, release, catch, climb, jump and land.
2. Mission-led exploration: objectives, clues, rescues, stealth and environmental puzzles.
3. Living jungle: vegetation, wind, wildlife, water, ambience and weather.
4. Mobile-first controls: movement stick, camera drag and contextual action buttons.
5. Performance: LOD, instancing, culling, texture budgets and scalable quality.

## Campaign
- Prologue — The Awakening: movement tutorial and first vine.
- Chapter 1 — The Great Canopy: branch routes, swing chains and canopy traversal.
- Chapter 2 — River of Danger: rapids, rocks, wildlife threat and water crossings.
- Chapter 3 — The Strangers: observe an expedition camp, stealth and clue discovery.
- Chapter 4 — Lost Ruins: environmental puzzles, traps and rescue objectives.
- Chapter 5 — Heart of the Jungle: multi-stage rescue and campaign finale.
Each chapter has short missions, primary objectives, optional discoveries, checkpoints and completion ratings.

## Gameplay systems
- Third-person controller: acceleration, braking, slope handling, jump buffering, coyote time, landing recovery and animation state.
- Swinging: reachable anchor detection, rope length, gravity-driven pendulum motion, steering, pumping, momentum-preserving release, air steering, catch windows and landing.
- Traversal: climbable surfaces, branch balance zones, vaults, slides, swimming and contextual interactions.
- Camera: collision-aware follow, smoothing, recentering and adjustable sensitivity.
- Missions: objective graph, triggers, checkpoints, save state, rewards and progression.
- AI: wildlife routines, threat perception, patrol/search states and stealth.
- Content: clues, collectibles, rescue targets, hazards and puzzles.
- Audio: spatial ambience, foliage, water, animal calls and adaptive music.

## Art and asset pipeline
- Create original hero and creature models or use properly licensed assets.
- Potential sources: Blender-made original assets; Poly Haven and Kenney where the specific asset license permits use; Sketchfab only after checking each model's license; paid marketplaces only after verifying mobile redistribution rights.
- Never assume an asset is free for commercial use. Record creator, source, exact license, attribution and modifications in ASSET_CREDITS.md.
- Modular kits: tree trunks, canopy branches, roots, rocks, foliage, vines, camp props, ruins and river pieces.
- Hero GLB animation set: idle, run, jump, fall, grab, swing, release, climb, land and interact.
- Textures: 512–2048 px according to importance; KTX2/Basis compression; atlases where useful.
- Geometry: GLB + Meshopt; LOD variants; instanced foliage; avoid excessive transparent overdraw.

## Android UX
- Landscape gameplay.
- Left virtual joystick for movement; right-side drag for camera.
- Contextual jump, grab/release and climb/action buttons.
- Pause, objective, settings and accessibility.
- Android back button, pause/resume, audio focus and safe-area handling.
- First playable mission should work offline.

## Performance and size
- Initial download target <=60 MB; verify actual APK/AAB after each release build.
- Keep first mission assets local; later chapter packs may download on demand.
- Target 30 FPS minimum on baseline devices and 60 FPS on capable devices.
- Dynamic resolution and quality tiers; cap pixel ratio; limit real-time shadow casters; bake static lighting where practical.
- Frustum/occlusion culling, LOD, instancing, pooled effects, compressed audio and texture atlases.
- Profile physical Android devices: startup, memory, frame time, thermal throttling and battery.

## Milestones and acceptance criteria
### M0 — Repository and foundation
- [x] Create private GitHub repository.
- [ ] Add architecture, roadmap, asset policy and build instructions.
- [ ] Add TypeScript/Vite app scaffold and CI checks.
### M1 — Playable traversal prototype
- [ ] Third-person camera and player movement.
- [ ] Jump, fall and land.
- [ ] Vine anchor detection and swing/release.
- [ ] Touch controls and Android shell.
- Acceptance: move, jump, attach, swing, release and land in a test arena on a real Android phone.
### M2 — Swing quality
- [ ] Momentum tuning, steering, pumping and air control.
- [ ] Vine-to-vine catch and animation transitions.
- [ ] Camera anticipation and collision.
- Acceptance: repeatable multi-vine traversal without disorientation or physics instability.
### M3 — Vertical slice
- [ ] One polished jungle environment, river hazard, mission and checkpoint.
- [ ] Hero animation set, sound and UI.
- Acceptance: 10–15 minute playable mission with clear objective and completion.
### M4 — Campaign systems
- [ ] Mission framework, save/progression, wildlife, stealth, clues, rescues and puzzles.
### M5 — Content production
- [ ] Build chapters and original assets; maintain asset credits and size budgets.
### M6 — Android optimization and release
- [ ] Device compatibility, profiling, crash handling, privacy disclosures, signed AAB and store assets.

## Immediate next actions
1. Complete the starter prototype and automated checks.
2. Replace placeholder geometry with licensed/original GLB hero and jungle assets.
3. Integrate Rapier and validate character/rope physics.
4. Package with Capacitor and test on a physical Android device.
5. Measure actual install size and performance before expanding content.

## Definition of done
A release must build reproducibly, run on a physical Android device, pass traversal and mission tests, meet measured size/performance targets or document an approved exception, and contain only assets with verified licenses.
