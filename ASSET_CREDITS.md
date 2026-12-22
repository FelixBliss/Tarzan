# Asset Credits and License Register

The game currently ships with no third-party assets. It uses procedural placeholder geometry until real files are dropped into `public/assets/` (see `public/assets/README.md` for the exact file names).

Before adding any external asset, record the asset name/type, creator, source URL, exact license and URL, attribution, commercial-use/modification permissions, date checked, file path and modifications.

Potential sources to evaluate (verify each individual asset's license before use):
- https://polyhaven.com/ (CC0 textures and HDRI skies)
- https://kenney.nl/assets
- https://sketchfab.com/ (filter for licenses that allow commercial use)
- Original assets created in Blender.

Do not commit copyrighted Tarzan/Disney character models, film footage, soundtrack, logos or ripped game assets without explicit authorization.

## Register

Fill one row per file in `public/assets/`. Leave a row's status as "Pending" until its license is checked.

| Slot | File | Asset name | Creator | Source URL | License and URL | Attribution required | Commercial use | Date checked | Modifications | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| hero | `models/hero.glb` | | | | | | | | | Pending |
| tree | `models/tree.glb` | | | | | | | | | Pending |
| fern | `models/fern.glb` | | | | | | | | | Pending |
| rock | `models/rock.glb` | | | | | | | | | Pending |
| sky | `hdr/sky.hdr` | | | | | | | | | Pending |

## Candidate sources for the first jungle vertical slice

These are candidate sources, not yet imported into the game. Confirm the current license in the downloaded package before use and keep the license file.

- [Low Poly Swamp & Jungle Pack — reodesuxz](https://reodesuxz.itch.io/low-poly-swamp-jungle-pack): listing describes 28 GLB/FBX/OBJ/Blend assets, with personal and commercial use permitted and no attribution required; it prohibits reselling or redistributing the pack. Suitable for a fast blockout if its low-poly look is approved.
- [Kenney Nature Kit](https://kenney.nl/assets/nature-kit): broad outdoor asset kit; verify the included license and choose individual GLB assets for the scene.
- [Dense Temperate Forest Flora](https://3dassets.dev/packs/dense-temperate-forest-flora): listed as CC0 with 125 GLB models. Temperate rather than tropical, so useful for generic vegetation only.
- [Poly Haven](https://polyhaven.com/): CC0 PBR textures and HDRIs. Check each asset page.

Art direction note: a low-poly pack can block out gameplay, but it does not meet the semi-realistic final art target by itself. Replace or augment it with original or appropriately licensed hero, foliage, water and wildlife assets as the vertical slice matures.

## Previously referenced, no longer loaded

The earlier prototype fetched two Grab3D models at runtime. The game no longer requests them, so they are not part of the build. Their license terms were recorded as CC0 1.0 in an earlier note, which has not been re-checked. Re-verify them on the source page before any reuse: https://grab3d.com/license/

- Rainforest diorama: https://grab3d.com/models/nature/rainforest/
- Jungle tree: https://grab3d.com/models/nature/jungle-tree/

The earlier prototype also loaded a hero character directly from a GitHub URL (`Vuena/free-low-poly-characters-cc0`, `blocky_01_hero.glb`), recorded as CC0 1.0. It is not bundled now. To use it, download the file, check its license again, and place it at `public/assets/models/hero.glb`.
