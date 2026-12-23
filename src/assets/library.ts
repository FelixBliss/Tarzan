import * as THREE from 'three';
import { GLTFLoader, type GLTF } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';
import { MODEL_SLOTS, ENVIRONMENT_SLOT, type ModelSlotId } from './manifest';

interface Template {
  gltf: GLTF;
  scale: number;
  offset: THREE.Vector3;
}

// Resolves a path under public/ against the page URL, so it works in dev,
// in the production build and inside the Capacitor Android shell.
function assetUrl(path: string): string {
  return new URL(path, document.baseURI).href;
}

// Computes the uniform scale and offset that make an object `height` units tall
// with its base on y = 0 and its centre on the origin in x and z.
function measureFit(object: THREE.Object3D, height: number): { scale: number; offset: THREE.Vector3 } {
  object.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(object);
  const size = box.getSize(new THREE.Vector3());
  const scale = size.y > 0 ? height / size.y : 1;
  const centre = box.getCenter(new THREE.Vector3());
  return {
    scale,
    offset: new THREE.Vector3(-centre.x * scale, -box.min.y * scale, -centre.z * scale)
  };
}

export class AssetLibrary {
  private templates = new Map<ModelSlotId, Template>();
  // Needed for meshopt-compressed GLB files such as the hero model.
  private loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  readonly loaded: ModelSlotId[] = [];
  readonly missing: ModelSlotId[] = [];

  // Loads every model slot. Never throws: a missing file just leaves its placeholder in use.
  async loadAll(): Promise<void> {
    const ids = Object.keys(MODEL_SLOTS) as ModelSlotId[];
    await Promise.all(ids.map(id => this.loadModel(id)));
  }

  private async loadModel(id: ModelSlotId): Promise<void> {
    const slot = MODEL_SLOTS[id];
    try {
      const gltf = await this.loader.loadAsync(assetUrl(slot.file));
      const { scale, offset } = measureFit(gltf.scene, slot.targetHeight);
      this.templates.set(id, { gltf, scale, offset });
      this.loaded.push(id);
    } catch {
      this.missing.push(id);
    }
  }

  has(id: ModelSlotId): boolean {
    return this.templates.has(id);
  }

  clips(id: ModelSlotId): THREE.AnimationClip[] {
    return this.templates.get(id)?.gltf.animations ?? [];
  }

  // Returns a fresh, fitted copy of a model, or null if its file was not loaded.
  // The returned Group is placed by the caller; its base already sits on y = 0.
  instantiate(id: ModelSlotId): THREE.Group | null {
    const template = this.templates.get(id);
    if (!template) return null;
    const holder = new THREE.Group();
    const model = SkeletonUtils.clone(template.gltf.scene);
    model.scale.setScalar(template.scale);
    model.position.copy(template.offset);
    holder.add(model);
    holder.traverse(object => {
      if (object instanceof THREE.Mesh) {
        object.castShadow = true;
        object.receiveShadow = true;
      }
    });
    return holder;
  }

  // Loads the HDR sky and uses it for lighting and reflections on PBR materials.
  // Returns false (and leaves the default lighting) if the file is missing.
  async loadEnvironment(renderer: THREE.WebGLRenderer, scene: THREE.Scene): Promise<boolean> {
    try {
      const hdr = await new RGBELoader().loadAsync(assetUrl(ENVIRONMENT_SLOT.file));
      const pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromEquirectangular(hdr).texture;
      hdr.dispose();
      pmrem.dispose();
      return true;
    } catch {
      return false;
    }
  }
}
