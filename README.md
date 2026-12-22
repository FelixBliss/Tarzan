# Tarzan — Android Jungle Adventure

Android-first 3D action-adventure prototype. The project is built for mobile, not desktop.

## Current stack
- Three.js + TypeScript
- Vite development/build tooling
- Rapier 3D dependency reserved for the physics integration milestone
- Capacitor Android packaging is planned for the next foundation step

## Run locally
Requires Node.js 22 or newer.

```bash
npm install
npm run dev
```

Open the local Vite URL in a browser. Desktop keyboard controls: WASD/arrows to move, Space to jump, E to grab/release. Touch controls are included for mobile browser testing.

## Build and checks
```bash
npm run typecheck
npm run build
npm run preview
```

GitHub Actions runs typecheck and production build checks on pushes and pull requests.

## Project plan
See [docs/GAME_PLAN.md](docs/GAME_PLAN.md) for the full roadmap, systems, milestones, performance targets and acceptance criteria.
See [ASSET_CREDITS.md](ASSET_CREDITS.md) before adding any third-party asset.

## Prototype status
The current scene is an early procedural placeholder: basic third-person movement, camera, touch buttons, jump and a first-pass swing interaction. It is not yet production-quality physics. Rapier integration, robust rope constraints, vine-to-vine catching, character animation, real 3D art and the native Android wrapper are still outstanding.

## Size target
The initial Android download target is <=60 MB. This must be verified against actual signed release artifacts; it is not a current measured build size. Optional chapter downloads may be used to keep the initial install small.

## Asset and IP policy
Use original or properly licensed models, textures, animation, sound and music. Do not include copyrighted Tarzan/Disney character assets, film content, music, logos or ripped game assets without authorization.
