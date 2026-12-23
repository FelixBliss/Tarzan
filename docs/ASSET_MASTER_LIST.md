# A–Z Asset Master List — Original 3D Jungle Adventure

This is the planning inventory for the Tarzan project. It describes what the game will need; it does **not** mean the assets have been downloaded, approved, or integrated.

## Scope and status labels
- **R1** — required for the first release's single playable level, *The Crash and the First Friend*.
- **Later** — useful for later childhood/adult chapters or additional regions; do not block release one.
- **Conditional** — include only if the first-level storyboard uses the feature.
- **Code** — best generated procedurally or implemented as a system rather than downloaded as a model.
- **Source gate** — every third-party asset needs its exact license, author, source URL and redistribution rights checked before use. Paid assets require explicit approval.

## A–Z inventory

### A — Aircraft crash and atmosphere
- **R1:** crashed small aircraft exterior: fuselage sections, wing, tail, cockpit/cabin opening, broken propeller, landing gear and scattered fragments.
- **R1:** cabin interior fragments, seats, luggage, panels, safety equipment and personal effects for environmental storytelling.
- **R1:** smoke, dust, sparks and small fire effects (**Code/VFX**); avoid persistent heavy smoke simulation on mobile.
- **Later:** larger crash debris field and recoverable expedition equipment.
- **Audio:** distant impact memory sting, creaking metal, settling debris and wind through wreckage.

### B — Branches, bridges and branch traversal
- **R1:** modular straight, curved, forked, sloped, narrow and broken tree branches.
- **R1:** branch junctions, branch ends, landing platforms, snapping/breaking variants and collision meshes.
- **Later:** rope bridges, suspended walkways, collapsing bridges and canopy platforms.
- **Animations:** balance, vault, step-over, branch slide, catch and recovery.

### C — Character models, clothing and collectibles
- **R1:** original five-year-old human protagonist, rigged, skinned and with a distinct readable silhouette.
- **R1:** compatible child character variants or modular hair/face/clothing parts only where they do not compromise the original design.
- **Later:** older child, adolescent and adult protagonist models with compatible animation retargeting; exact age progression is still to be designed.
- **R1:** original simple clothing, hair, footwear/barefoot design and material variations appropriate to the story.
- **R1:** coin model and pickup effect; coin counter icon.
- **Later:** gems, rare tokens, badges and cosmetic items.
- **Important:** no copied Disney/Tarzan likeness, costume, face, logo or game collectible design.

### D — Debris, damage and dynamic props
- **R1:** falling branches, loose bark, stones, rotten wood, leaf piles and small breakable debris.
- **R1:** simple collision and break variants for level hazards.
- **Later:** larger rockfall, collapsing ruins and destructive set-piece props.
- **Code/VFX:** damage flashes, dust puffs, leaf bursts, impact particles and hit reactions.

### E — Environment, ecology and effects
- **R1:** rainforest ground tiles, soil, leaf litter, roots, moss, damp earth and undergrowth.
- **R1:** canopy layers, background tree silhouettes, distant vegetation and atmospheric depth.
- **R1:** ambient wind movement, leaf rustle and humidity/mist effects (**Code/VFX**).
- **Later:** river ecosystem, wetlands, caves, ruins, expedition camp and additional biomes.
- **Audio:** insects, wind, foliage, distant animal calls and rainforest ambience loops.

### F — Ferns, flowers, foliage and fruit
- **R1:** tree ferns, sword ferns, broad-leaf plants, monstera-like leaves, shrubs, grasses, vines-on-ground and small flowers.
- **R1:** banana plant and fruit clusters if used as food/collectible or environmental detail.
- **R1:** multiple leaf-cluster silhouettes and sizes for instanced vegetation.
- **Later:** papaya, cacao, palms, flowering plants, fruit trees and region-specific vegetation.
- **Technical:** alpha-cut foliage variants, low-poly LODs, impostors where needed and wind-pivot data.

### G — Gorilla family and ground creatures
- **R1:** protective adult female gorilla, rigged and skinned, with a distinct original face and body design.
- **R1:** at least one additional adult gorilla and one juvenile/young gorilla to establish a family group; can be reused with controlled variation.
- **R1:** social animation set: idle, breathing, walk, sit, look, observe, approach, protect, gesture, groom and family interaction.
- **Later:** additional gorilla family members and other primates.
- **Conditional:** small forest mammals such as squirrels or other region-appropriate creatures.
- **Important:** gorillas are family/neutral characters in the opening story, not default enemies.

### H — Hollow trees, hollow logs and hideaways
- **R1:** large hollow trunk tunnel with walk/crawl clearance and a traversable interior.
- **R1:** hollow log sections, broken openings, roots, cavities and exit variants.
- **R1:** interior bark/wood material and occlusion-friendly geometry.
- **Later:** tree caves, deeper natural caves, hidden dens and underground passages.
- **Animations:** crouch, crawl, enter/exit, squeeze-through and stand-up transitions.

### I — Interactables, inventory and interface icons
- **R1:** aircraft clues, safe supplies, collectible pickups, simple story interaction props and checkpoint marker.
- **R1:** original icons for coin, health, life, objective, interaction, jump, grab, climb and pause.
- **Later:** inventory objects, journal clues, crafting/upgrade items and equipment.
- **Code/UI:** objective tracker, interaction prompt, collection feedback, tutorial prompts and results panel.

### J — Jungle canopy and giant trees
- **R1:** at least 3–5 distinct tropical tree silhouettes: giant broadleaf tree, banyan-like tree with aerial roots, kapok-like trunk, palm and smaller understory tree.
- **R1:** modular trunk sections, roots, buttress roots, branch sockets, canopy crowns and climbable trunk variants.
- **R1:** canopy background and foreground trees for true 3D depth.
- **Later:** rare giant trees, ancient forest specimens and biome-specific tree sets.
- **Technical:** LOD0–LOD3 where available, collision proxies, instancing and shared materials.

### K — Kinematics, climbing and traversal rig assets
- **R1:** climbable surface markers/anchor helpers and vine attachment points (**Code/data**, not decorative models).
- **R1:** hero animations: idle, walk, run, turn, jump start, airborne, fall, grab, hang, swing, release, catch, climb up/down, slide, crawl, land and recovery.
- **R1:** gorilla movement and social clips.
- **Later:** swim, dive, stealth, combat, throw, dodge, block, rescue and victory clips.
- **Technical:** skeleton/retargeting compatibility notes, root-motion policy, clip names and loop flags.

### L — Logs, lianas and landing surfaces
- **R1:** fallen logs, mossy logs, hollow logs, sloping logs, forked logs, stacked logs and safe landing stumps.
- **R1:** hanging lianas/vines with several lengths and attachment styles.
- **R1:** vine anchors and swing target markers (**Code/data**).
- **Later:** rope bridges, rope ladders, suspended platforms and complex vine networks.
- **Technical:** vines should use procedural spline/tube geometry and physics constraints where practical; do not rely on a static vine mesh for swing physics.

### M — Materials, maps and modular environment pieces
- **R1:** PBR materials for bark, wet bark, moss, leaf, soil, rock, wood, aircraft metal, cloth and skin.
- **R1:** base color, normal, roughness and ambient-occlusion maps as needed.
- **R1:** shared trim sheets/atlases to reduce draw calls and memory.
- **Later:** stone ruins, camp canvas, rope, metal equipment and water materials.
- **Technical:** use 512–2048 px source textures according to asset importance; compress to KTX2/Basis for runtime where supported.

### N — Navigation, natural hazards and navigation markers
- **R1:** route landmarks, branch path markers, safe landing zones and checkpoint marker.
- **R1:** roots, low branches, thorn patches, unstable wood, small rockfalls and falling debris.
- **Later:** river rapids, waterfalls, moving platforms, traps, collapsing ruins and larger chase hazards.
- **Code/data:** navigation meshes or authored traversal links, hazard trigger volumes, checkpoint triggers and objective zones.

### O — Objects, obstacles and original weapons
- **R1:** aircraft debris, fallen trunks, low arches, root tunnels, rocks, thorny plants and breakable branches.
- **Later:** throwable stones, seed pods or other original age/story-appropriate defensive items; projectile models and impact effects.
- **Later:** human expedition props such as tents, crates, ropes, tools, lanterns and equipment.
- **Design gate:** combat weapons are not required for the opening level unless the approved story specifically includes a defensive encounter.

### P — Python, predators and particle effects
- **Later/Conditional:** articulated python model with elongated deformable body, head control, coil, slither, strike/lunge and retreat animation.
- **Later:** other predators only when justified by a chapter and researched for believable behavior.
- **R1:** dust, leaf, pollen and small impact particles.
- **Code/VFX:** pooling-based particles, simple GPU/CPU effects and low-cost hit/landing effects.
- **Important:** do not use a static coiled snake as a substitute for an animated chase enemy.

### Q — Quest, chapter and quality-of-life UI assets
- **R1:** original mission/objective icons, checkpoint symbol, coin counter, health display, life indicator, pause button and tutorial indicators.
- **R1:** chapter/mission briefing background and level-complete/result screen.
- **Later:** journal, map pins, region icons, character progression, equipment and achievement badges.
- **Code/UI:** all interface graphics should be original, high-contrast and readable on a phone in landscape mode.

### R — Rocks, roots, rainforest terrain and ruins
- **R1:** rocks in multiple sizes, boulders, cliffs, root clusters, buttress roots, soil mounds and uneven ground pieces.
- **R1:** collision-ready ground and traversal surfaces.
- **Later:** river stones, waterfalls, cave rock formations, ancient ruins and temple pieces.
- **Technical:** create simplified collision meshes separate from detailed render meshes.

### S — Sky, sound, story props and swimming
- **R1:** rainforest sky/skybox or lightweight HDRI; use compressed/low-resolution lighting source.
- **R1:** sound effects: footsteps on soil/wood, jump, landing, grab, swing, vine creak, leaves, coin pickup, interaction, checkpoint and UI.
- **R1:** music/ambient loops for menu and opening forest, with rights checked.
- **R1:** story props: aircraft cabin pieces, personal effects, supplies and clues.
- **Later/Conditional:** swimming/diving animations, underwater materials, bubbles and water movement if a river/water mission is added.

### T — Textures, tree variants and touch-control visuals
- **R1:** texture sets for bark, leaves, moss, soil, wood, rock, aircraft metal, cloth and skin.
- **R1:** multiple tropical tree and canopy variants for visual diversity.
- **R1:** virtual joystick, jump, interact/grab, climb and contextual slide/crouch control visuals.
- **Later:** region-specific texture sets and weather variants.
- **Technical:** atlas repeated vegetation and use mipmaps/anisotropy carefully on mobile.

### U — User interface, upgrades and utility assets
- **R1:** splash/title artwork, home screen background, pause/results panels, objective tracker, HUD, settings icons and accessibility control icons.
- **R1:** original forest-themed UI frame materials and buttons; keep text legible and avoid clutter.
- **Later:** upgrade icons, cosmetics, collection gallery, journal and expanded map.
- **Code/UI:** save-slot visuals, local save-state indicators, audio controls, sensitivity settings and language-ready text layout.

### V — Vines, vegetation movement and visual effects
- **R1:** hanging vine variants (short, medium, long), leaf clusters around anchors and vine attachment points.
- **R1:** vine grab/swing/release visual effects and motion audio.
- **R1:** foliage wind animation and light mist.
- **Later:** vine bridges, dense vine curtains, waterfalls and rain.
- **Code:** procedural spline/tube vines, spring/pendulum constraints, wind sway, instancing and pooled particles.

### W — Water, weather, wildlife and world audio
- **R1:** small stream/pond only if present in the first-level layout; otherwise defer water assets.
- **R1:** rain-free baseline weather, ambient wind, insects, birds and forest soundscape.
- **Later:** river surface, rapids, waterfalls, underwater effects, rain, wetness and storm audio.
- **Wildlife:** birds in canopy, small insects/fireflies, monkeys/primates and gorilla family.
- **Audio:** bird calls, insects, wind, leaves, gorilla vocalizations, distant forest ambience and dynamic music transitions.

### X — eXtra collectibles, effects and special encounters
- **R1:** hidden coin trails, rare collectible variant, secret discovery effect and completion reward.
- **R1:** small, optimized pickup sparkle and sound.
- **Later:** rare gems, badges, animal rescue tokens, special encounter props and chapter-specific reward assets.
- **Code:** collectible placement data, pickup trigger, animation, score update and save persistence.

### Y — Young hero, age variants and character animation
- **R1:** five-year-old original hero model with child-appropriate proportions, rig, face, hair and outfit; model must be suitable for the opening story.
- **R1:** child animation clips for walk, run, jump, fall, land, climb, grab, hang, swing, release, crawl and basic interactions.
- **Later:** older-child, adolescent and adult character models and retargeted clips to support the longer life story.
- **Technical:** child proportions require their own movement/animation tuning; do not simply scale an adult skeleton down and assume the result works.

### Z — Zone dressing, LODs, compression and final QA assets
- **R1:** reusable zone dressing for crash site, forest trail, canopy route, hollow tree and gorilla refuge.
- **R1:** low/medium/high LOD variants, collision proxies, impostors and simplified shadow meshes where needed.
- **R1:** compressed GLB models, Meshopt geometry and KTX2/Basis textures.
- **R1:** optimized OGG audio loops and short sound effects.
- **Code/data:** spawn points, camera rails/volumes, occlusion zones, objective triggers, checkpoint volumes, collectible placement and level boundaries.
- **QA:** reference screenshots, asset preview renders, file-integrity checks, license copies and device performance captures.

## Minimum asset pack for the first level
The following is the smallest credible first-release collection. Variants may be combined into modular assets, but do not omit required gameplay interactions.

1. Child hero GLB with a working rig and the first-level animation set.
2. Protective adult female gorilla GLB and at least one additional family gorilla variant, with social animations.
3. Tropical tree kit: 3–5 silhouettes, trunk/root/branch modules and canopy pieces.
4. Branch/log kit: straight, curved, forked, sloped, broken, fallen and hollow variants.
5. Climbable trunk surfaces and vine anchor data.
6. Hanging vines (or procedural vine system) with swing support.
7. Hollow tree tunnel with crawl clearance and collision.
8. Crash-site aircraft wreckage and story props.
9. Rocks, roots, soil, moss, ferns, grasses, broad leaves and flowers.
10. Coin model, pickup effect, coin icon and HUD.
11. Checkpoint/objective/result UI artwork and touch control visuals.
12. Bark, leaf, moss, soil, rock, wood, metal, cloth and skin materials.
13. Sky/lighting source and lightweight mist/leaf effects.
14. First-level ambience, footsteps, jump/land/grab/swing, gorilla calls, pickup and UI audio.
15. Collision meshes, LODs, optimized textures and a complete license register.

## Asset acceptance checklist
For every file:
- Verify the exact source URL, creator, license name and license URL.
- Confirm commercial use, modification and redistribution inside a packaged Android game are permitted.
- Record required attribution and include license/readme files.
- Download the actual file; do not treat a web preview or download button click as a successful download.
- Verify file integrity and GLB structure; open it in Blender or a GLB viewer.
- Check scale, orientation, normals, UVs, materials, embedded textures and transparency.
- For characters, verify skeleton, skin weights, bone names, animation clips, retargeting and loop quality.
- Record triangle count, material count, texture dimensions, file size and LODs.
- Check mobile rendering and collision suitability.
- Mark the register **Verified** only after all required checks pass. Candidate/source-page research remains **Candidate**, not Verified.

## Asset register
The authoritative per-file register is maintained in [ASSET_CREDITS.md](../ASSET_CREDITS.md). This A–Z document is the requirements inventory, not evidence that any candidate has been downloaded or approved.
