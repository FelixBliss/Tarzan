# Asset Credits and License Register

No third-party art, models, audio or textures are included in the initial prototype. The current scene uses procedural placeholder geometry generated in code.

Before adding any external asset, record the asset name/type, creator, source URL, exact license and URL, attribution, commercial-use/modification permissions, date checked, file path and modifications.

Potential sources to evaluate (verify each individual asset's license before use):
- https://polyhaven.com/
- https://kenney.nl/assets
- https://sketchfab.com/
- Original assets created in Blender.

Do not commit copyrighted Tarzan/Disney character models, film footage, soundtrack, logos or ripped game assets without explicit authorization.

## Shortlist for the first jungle vertical slice

These are candidate sources, not yet imported into the game. Confirm the current license in the downloaded package before use and retain the license file.

- [Low Poly Swamp & Jungle Pack — reodesuxz](https://reodesuxz.itch.io/low-poly-swamp-jungle-pack): listing describes 28 GLB/FBX/OBJ/Blend assets (jungle trees, plants, rocks, ruins, props and creatures), with personal and commercial use permitted and no attribution required; it prohibits reselling/redistributing the pack. Suitable for a fast prototype if its low-poly art direction is approved.
- [Kenney Nature Kit](https://kenney.nl/assets/nature-kit): broad outdoor asset kit; verify the official download's included license and choose individual GLB assets suitable for the scene.
- [Dense Temperate Forest Flora](https://3dassets.dev/packs/dense-temperate-forest-flora): 125 GLB models, 8.9 MB total, CC0 according to the pack listing. Temperate rather than tropical; useful for generic vegetation only.
- [Poly Haven](https://polyhaven.com/): useful for CC0 PBR textures/HDRIs and selected environment assets; verify each asset page.

Art direction note: the first asset pack may be used to block out gameplay, but it does not meet the intended cinematic semi-realistic final art target by itself. Replace or augment with original/appropriately licensed hero, foliage, water and wildlife assets as the vertical slice matures.

## Assets referenced by the current prototype

The prototype currently attempts to load these lightweight GLBs directly from their public source URLs at runtime. They have not been committed as local binary files because the browser automation session could not retrieve the binary downloads.

| Asset | Runtime source | Format/size | License |
|---|---|---:|---|
| Rainforest diorama | https://grab3d.com/dl/rainforest/rainforest-light.glb | GLB, approx. 944 KB | CC0 1.0 |
| Jungle tree | https://grab3d.com/dl/jungle-tree/jungle-tree-light.glb | GLB, approx. 589 KB | CC0 1.0 |

Source pages: https://grab3d.com/models/nature/rainforest/ and https://grab3d.com/models/nature/jungle-tree/
License terms: https://grab3d.com/license/

**Important:** Remote loading requires internet access and successful cross-origin requests from the asset host. These files are not yet bundled in the Android package. Before an offline-capable Android release, download the GLBs and store them under `public/assets/`, then change the loader URLs to local paths. Keep procedural geometry as a fallback.


## Verified CC0 assets selected for integration

- [Rainforest Diorama — Grab3D](https://grab3d.com/models/nature/rainforest/): lightweight GLB, 944 KB, 20,778 triangles, 1K textures, CC0 1.0. Download source: https://grab3d.com/dl/rainforest/rainforest-light.glb. TinyFish completed the browser download, but repository upload has not yet been confirmed.
- [Jungle Tree — Grab3D](https://grab3d.com/models/nature/jungle-tree/): lightweight GLB, 589 KB, 10,713 triangles, 1K textures, CC0 1.0. Download source: https://grab3d.com/dl/jungle-tree/jungle-tree-light.glb.
- [Low Poly Hero Character — Vuena](https://github.com/Vuena/free-low-poly-characters-cc0): `GLB/blocky_01_hero.glb`, 370,184 bytes, rigged with 10 clips including idle, walk, run, jump, fall, punch and death. CC0 1.0; commercial use allowed, no attribution required. Runtime source: https://raw.githubusercontent.com/Vuena/free-low-poly-characters-cc0/main/GLB/blocky_01_hero.glb.

The hero is a lightweight temporary character base. Final jungle-protagonist styling and traversal/combat animation coverage will be developed or sourced separately. Grab3D license terms: https://grab3d.com/license/.