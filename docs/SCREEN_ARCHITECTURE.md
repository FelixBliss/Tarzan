# Screen and Navigation Architecture

## Non-negotiable UI rule
The game is a multi-screen adventure. Do not compress the game into one page, one dashboard, or one scrolling screen. Each major activity has its own dedicated screen/scene, with clear navigation and a consistent forest-crafted visual language.

## Main navigation flow
1. Splash — original jungle emblem, short atmospheric animation, then continue.
2. Title / Home — hero character posed beside the primary Play button; layered rainforest background; Continue, New Adventure, Characters, Settings and Extras as separate wood-and-vine controls.
3. Profile / Save Slots — separate save selection, progress, difficulty and reset confirmation.
4. Character Selection — full-body character preview, name, attributes, unlocked status and select action.
5. World Map — illustrated forest map showing unlocked regions, chapter gates and completed areas.
6. Chapter Briefing — dedicated chapter art, story setup, objectives, threats and recommended traversal skills.
7. Mission Select — individual mission nodes, locked/unlocked/completed state, medal/reward and replay.
8. Mission Briefing — objective, optional challenge, collectible, threat and start mission.
9. Gameplay — immersive full-screen 3D play. HUD only: objective tracker, health/stamina, contextual controls and pause.
10. Pause — Resume, Restart Checkpoint, Controls, Settings, Quit to Home.
11. Mission Results — completion grade, objectives, collectibles, rewards and Continue/Replay.
12. Inventory / Collection — separate pages for clues, artifacts, journal and unlocked items.
13. Character Progression — skills, traversal upgrades, combat abilities and cosmetics.
14. Settings — audio, graphics, controls, sensitivity, language, accessibility and data.
15. Credits / Legal — original contributors and asset attributions.

## Navigation rules
- Home, world map, chapter, mission select, briefing, gameplay, results, character, collection and settings are distinct screens.
- A mission is a discrete playable level, not a tab inside a long page.
- Back navigation returns to the previous logical screen; gameplay pause is its own overlay/state.
- Preserve save/progression when navigating. Confirm destructive actions.
- Use short transitions that feel like entering a forest path or opening a carved wooden panel.
- No generic dashboard layout, oversized explanatory paragraphs, or unrelated controls on the same screen.

## Visual direction
- Dense rainforest atmosphere: deep canopy greens, warm sunlight shafts, mist, moss, bark, vines, stone and river tones.
- Buttons: carved wood plaques, wrapped vines, leaf/rope accents, restrained gold highlights and tactile pressed states.
- Typography: highly legible, compact, adventurous; avoid tiny labels and excessive text.
- Home composition: hero character on one side, large Play/Continue control on the other; background has depth and environmental motion.
- UI must remain readable on landscape Android screens and scale to narrow aspect ratios.
- Use original iconography and art. Do not imitate protected Tarzan/Disney branding or character likenesses.


## On-screen command language
- Home: PLAY, WORLD MAP, CHARACTER, SETTINGS.
- Gameplay: MOVE, JUMP, GRAB, POWER, PAUSE.
- Pause: RESUME, RESTART, STOP.
- Mission flow: WORLD MAP → CHAPTER → MISSION → PLAY → RESULTS.
- Keep prompts short and action-led. Show only the current objective and the controls needed at that moment. No debug labels, developer commentary, test-game wording, test menus or long tutorial paragraphs in the player-facing interface.
