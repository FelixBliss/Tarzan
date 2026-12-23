# TARZAN — Android 3D Jungle Adventure Plan

## Product direction
- Android-first, third-person 3D jungle action-adventure.
- First public release: one complete, polished, replayable jungle level. Do not expand to multiple release levels until this one passes its quality gates.
- Gameplay is free 3D exploration and traversal, not an endless runner. Authored chase sequences may appear as short set pieces inside missions.
- Original protagonist, supporting characters, story, visual identity, UI, music and assets. The working project name is not a confirmed public release title.
- Visual target: believable, atmospheric, semi-realistic tropical rainforest, optimized for mid-range Android hardware.
- Core differentiator: responsive movement across real 3D terrain, branches, logs, hollow trunks and canopy routes, with momentum-based vine swinging.

## Original story premise
A five-year-old boy survives an aircraft crash deep in a vast rainforest. Separated from his family, he is discovered and protected by a female gorilla. He is gradually accepted by her gorilla family and learns to survive in the forest. As he grows, he learns to run, climb, jump, balance, swing, swim, explore and defend himself. The campaign follows his development and relationships with the forest, its wildlife and its dangers.

This is an original adaptation premise, not a retelling of a specific Tarzan book or film. Create original names, designs, scenes, dialogue, music and character relationships. Do not copy protected Tarzan/Disney character designs, film scenes, logos, soundtrack, dialogue or ripped game assets. The gorilla family are characters, not generic enemies; wildlife behavior should be believable and not every animal should be hostile.

## First-release scope
The first release contains one complete playable level built around the opening story: **The Crash and the First Friend**.
1. Aircraft crash site: introduce the child protagonist, movement and exploration.
2. Forest trail: follow animal sounds and discover signs of nearby wildlife.
3. First encounter: meet the protective gorilla and establish trust through a non-combat objective.
4. Canopy lesson: learn to jump between safe logs/branches, climb a trunk and use a vine.
5. Hollow tree passage: crouch/crawl through a hollow trunk and avoid roots, falling debris and other readable hazards.
6. Family refuge: reach the gorilla family’s safe area and complete the level.

These are mission beats/checkpoints within one authored level, not six separate release levels. Include optional coin routes, hidden collectibles and a small number of side objectives. Later childhood, adolescent/adult growth, additional regions, human expeditions, larger combat encounters and campaign chapters are future content, not release-one requirements.

## Core gameplay
- Free 3D movement over ground, logs, branches and authored traversal routes.
- Walk, run, accelerate, brake, turn, jump, double/variable jump only if deliberately designed, fall and land.
- Climb tagged tree trunks, roots and climbable surfaces.
- Grab, hang, swing, pump, steer, release and catch another branch/vine while preserving momentum.
- Slide down sloped branches/logs; crouch or crawl through hollow trunks and low passages.
- Swim/wade only where the first level needs it; otherwise reserve full swimming for later levels.
- Contextual interaction: inspect wreckage, collect objects, follow tracks, help wildlife and trigger story beats.
- Combat is a later progression feature. Release one may include a simple defensive encounter only if it supports the story; do not make the gorilla family hostile targets.
- Falling, damage, recovery, checkpoints, health and lives must have distinct rules.

## Controls and camera
- Landscape Android gameplay.
- Left virtual joystick: movement and direction.
- Right-side camera drag: camera orbit/aim, with adjustable sensitivity.
- Contextual action controls: jump, grab/release, climb/interact and crouch/slide as context requires.
- Third-person follow camera with collision avoidance, smoothing, anticipation and clear visibility of landing surfaces.
- The character must move through the actual 3D world. Camera movement must never substitute for player movement.

## Coins, missions and progression
- Coins are persistent level rewards used for optional upgrades/unlocks; do not require purchases or real-money monetization.
- Hidden routes and optional objectives award bonus coins.
- Gems/rare tokens may be used as special completion rewards, not as mandatory progression gates.
- Mission objectives, checkpoints and story triggers are data-driven.
- Health represents damage capacity. Lives represent remaining full-run attempts or retries; do not merge these systems.
- Results show completion, objectives, collectibles, time/rating where appropriate, and replay.
- First release should be fully playable offline.

## Technology
- TypeScript + Three.js for rendering, scene graph, animation and UI integration.
- Rapier 3D for collision, rigid bodies, triggers and physical interactions.
- Custom traversal controller layered over physics for stable vine swinging, momentum, release and catch.
- Vite for development and production builds.
- Capacitor for Android packaging and native lifecycle integration.
- GLB/glTF for characters, environments, props and animation; KTX2/Basis textures and Meshopt compression where supported.
- Blender for model cleanup, rigging, retargeting and export.
- gltf-transform for optimization.
- GitHub Actions for automated checks. Android signing credentials belong in repository secrets, never source control.

## Art direction
- Dense tropical rainforest, giant broadleaf trees, banyan roots, kapok-like trunks, palms, vines, layered canopy, mossy logs, ferns, humid mist and shafts of warm light.
- Believable 3D geometry and depth; avoid a flat 2D scene or generic primitive-only forest.
- Strong character silhouette and readable poses at phone size.
- Original child protagonist for the opening story. Later age variants (older child/adolescent/adult) must be designed as original compatible characters; the exact age progression and whether the first release includes a time jump remain open.
- Gorilla family: expressive, anatomically plausible models with distinct size/age variants and non-hostile social animations.

## Asset pipeline and licensing
- Primary formats: GLB for models/rigged characters/animations; PNG or KTX2 for UI/texture sources; HDR/EXR only where runtime budget allows; OGG for audio.
- Prefer original Blender assets or individually verified CC0/CC-BY assets with commercial-use rights confirmed.
- Verify the exact license of every downloaded file at the source, including redistribution in a packaged mobile game, modification, attribution, and any restrictions.
- Record creator, source URL, exact license and license URL, attribution, commercial-use permission, date checked, local path, modifications, file size, triangle count, texture sizes, rig and animation details in `ASSET_CREDITS.md`.
- Keep source license/readme files with each downloaded pack. Do not accept a collection-level license as proof for every file unless it explicitly covers all included files.
- Paid assets require explicit user approval before purchase.
- No AI-generated or third-party asset enters the build until its usage and redistribution terms are verified.
- Asset candidates are not approved assets until the file is downloaded, integrity-checked, opened and inspected.

## Performance and package targets
- First release package target: <=60 MB compressed, measured on the actual APK/AAB; this is a target, not a guarantee.
- 30 FPS minimum on the selected baseline Android device; 60 FPS goal on stronger devices.
- Aim for <=150,000 visible scene triangles as an initial ceiling, then profile rather than treating it as a hard quality limit.
- Use LODs, instancing, frustum/occlusion culling, texture atlases, KTX2/Basis, Meshopt, pooled effects and limited real-time shadow casters.
- Establish baseline phone, memory, thermal, startup and battery measurements before locking assets.
- First level assets must be local and available offline.

## Milestones and gates
### M0 — Story, scope and asset specification
- [x] Confirm 3D adventure rather than endless runner.
- [x] Confirm one-level first release.
- [x] Confirm original protagonist and original story direction.
- [ ] Finalize first-level storyboard, objective graph and child hero design.
- [ ] Complete A–Z asset inventory and asset register.
### M1 — Asset collection and verification
- [ ] Source hero and gorilla-family models.
- [ ] Source/prepare compatible locomotion and traversal animations.
- [ ] Source tropical environment kit, branches, logs, vines and hollow trunks.
- [ ] Source first-level props, collectibles, UI and sound.
- Acceptance: every required asset file opens, matches its intended use, performs within budget and has a verified commercial-use license.
### M2 — Traversal prototype
- [ ] Validate movement, jump, climb, hang, swing, release, catch, slide and landing.
- Acceptance: reliable touch-controlled traversal on a physical Android phone.
### M3 — First-level vertical slice
- [ ] Build the aircraft crash, forest trail, gorilla encounter, canopy lesson, hollow-tree passage and family refuge as one continuous level.
- [ ] Add coins, optional objectives, checkpoints, health/lives and results.
- Acceptance: a new player can complete the level, understand the story and replay it.
### M4 — Polish and Android release
- [ ] Optimize models, textures, lighting, audio and controls.
- [ ] Test on at least three Android devices, including the baseline device.
- [ ] Package with Capacitor, test offline, profile thermal/memory/frame time and prepare store materials.
- Acceptance: no critical crashes, verified asset register, stable 30 FPS baseline target and measured package size.

## Current work boundary
The present task is planning and asset sourcing only. Do not begin new gameplay implementation, modify game code, deploy, purchase assets or expand the release scope until the user explicitly authorizes it.

## Definition of done
Release one is complete when the single opening level is fully playable offline on supported Android devices, its story and objectives are understandable, traversal feels reliable, coins/checkpoints/health/lives/results work, performance has been measured, and every included asset has a verified license record.
