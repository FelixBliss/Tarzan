# Drop-in assets

Put files at the exact paths below. The game picks them up on the next load, with no code changes.
Anything missing keeps its procedural placeholder, so the game always runs.

| File | Used for | Target height | Notes |
|---|---|---|---|
| `models/hero.glb` | Tarzan | 2.0 m | Rigged. Clip names should include `idle`, `run`, `jump`, `fall`, `punch`. `swing` or `grab` is used when present. |
| `models/tree.glb` | Every forest tree | 11 m | One tree, cloned and rotated at random. |
| `models/fern.glb` | Understory plants | 1.4 m | One plant. |
| `models/rock.glb` | Mission boulders | 1.9 m | One boulder. |
| `hdr/sky.hdr` | Lighting and reflections | n/a | Equirectangular Radiance `.hdr`. Poly Haven HDRIs work well. |

## Rules
- Use GLB (glTF binary). Embed textures in the GLB, or keep them beside it.
- Keep each file small. Target under 3 MB for each model and under 20 MB for the HDR. Compress with gltf-transform before dropping it in.
- Any origin and any scale work. The game fits each model to its target height and grounds it.
- Record every file's source and license in `ASSET_CREDITS.md` before committing it.
- Check the console on first load. It lists the hero clips it found and any slots using placeholders.
