// Single list of every asset slot the game understands.
//
// To use a real asset, place a file at the path below (inside public/).
// If the file is missing, the game keeps using its procedural placeholder.
// Each model is scaled so its height equals targetHeight (world units, 1 unit ≈ 1 m)
// and its base is placed on the ground at y = 0, whatever origin the file uses.

export const MODEL_SLOTS = {
  // Player character. Clip names are matched by substring (see main.ts setHeroAnimation).
  hero: { file: 'assets/models/hero.glb', targetHeight: 2.0 },
  // One full-size jungle tree. Used for every tree in the forest, rotated randomly.
  tree: { file: 'assets/models/tree.glb', targetHeight: 11 },
  // One fern or understory plant.
  fern: { file: 'assets/models/fern.glb', targetHeight: 1.4 },
  // One boulder for mission hazards.
  rock: { file: 'assets/models/rock.glb', targetHeight: 1.9 }
} as const;

// Equirectangular HDR sky (Radiance .hdr). Used for image-based lighting and reflections.
export const ENVIRONMENT_SLOT = { file: 'assets/hdr/sky.hdr' } as const;

export type ModelSlotId = keyof typeof MODEL_SLOTS;
