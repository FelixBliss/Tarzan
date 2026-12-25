// GLB assets used by the natural rainforest environment.
// All paths are relative to public/. Models are fitted to their target height
// while preserving their original proportions and materials.
export const MODEL_SLOTS = {
  hero: { file: 'assets/hero.glb', targetHeight: 2.0 },
  tree: { file: 'assets/tree_optimised.glb', targetHeight: 11 },
  treeAlt: { file: 'assets/acacia-tree.glb', targetHeight: 10 },
  palm: { file: 'assets/palm_optimised.glb', targetHeight: 12 },
  fern: { file: 'assets/fern.glb', targetHeight: 1.4 },
  monstera: { file: 'assets/monstera.glb', targetHeight: 1.7 },
  bamboo: { file: 'assets/bamboo-clump.glb', targetHeight: 3.4 },
  grass: { file: 'assets/grass-tuft.glb', targetHeight: 0.7 },
  rock: { file: 'assets/mossy-boulders.glb', targetHeight: 1.9 },
  log: { file: 'assets/fallen-log.glb', targetHeight: 1.15 },
  stump: { file: 'assets/tree-stump.glb', targetHeight: 1.4 },
  vine: { file: 'assets/lod0.glb', targetHeight: 5.5 },
  liana: { file: 'assets/lod0 (1).glb', targetHeight: 4.5 },
  vineSwag: { file: 'assets/lod0 (2).glb', targetHeight: 4.5 },
  leopard: { file: 'assets/leopard.glb', targetHeight: 1.3 }
} as const;

export const ENVIRONMENT_SLOT = { file: 'assets/hdr/sky.hdr' } as const;
export type ModelSlotId = keyof typeof MODEL_SLOTS;
