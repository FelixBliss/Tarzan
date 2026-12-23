import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import type { GLTF } from 'three/addons/loaders/GLTFLoader.js';
import './style.css';

const gameRoot = document.querySelector<HTMLDivElement>('#game')!;
const screens = [...document.querySelectorAll<HTMLElement>('.screen')];
const screen = (id: string) => screens.forEach(item => item.classList.toggle('active', item.id === id));
const loadingOverlay = document.querySelector<HTMLElement>('#loading-screen')!;
const loadingBar = document.querySelector<HTMLElement>('#loading-progress')!;
const loadingPercent = document.querySelector<HTMLElement>('#loading-percent')!;
const loadingMessage = document.querySelector<HTMLElement>('#loading-message')!;
const retryLoading = document.querySelector<HTMLButtonElement>('#loading-retry')!;
const loadingManager = new THREE.LoadingManager();
loadingManager.onProgress = (_url, loaded, total) => {
  const percent = total ? Math.round((loaded / total) * 100) : 0;
  loadingBar.style.width = percent + '%';
  loadingPercent.textContent = percent + '%';
};
loadingManager.onStart = () => { loadingMessage.textContent = 'LOADING GAME ASSETS'; };
loadingManager.onLoad = () => { loadingMessage.textContent = 'PREPARING THE JUNGLE'; };
loadingManager.onError = url => console.warn('Asset request failed:', url);
const loader = new GLTFLoader(loadingManager);
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x13271a);
scene.fog = new THREE.FogExp2(0x13271a, 0.012);
const camera = new THREE.PerspectiveCamera(62, innerWidth / innerHeight, 0.1, 260);
camera.position.set(0, 4.4, 9);
const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
renderer.setSize(innerWidth, innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
gameRoot.appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xc9e5d0, 0x1c2818, 2.0));
const sun = new THREE.DirectionalLight(0xffe5b8, 2.1);
sun.position.set(-22, 34, 18);
scene.add(sun);
const fill = new THREE.DirectionalLight(0x6b9b80, 0.65);
fill.position.set(18, 12, -18);
scene.add(fill);

const rockShelves = [
  { x: -1.8, z: -29, width: 5.8, length: 9.5, height: 1.35 },
  { x: 2.1, z: -48, width: 6.2, length: 10.5, height: 1.8 },
  { x: -1.2, z: -66, width: 7.2, length: 10, height: 1.25 }
];
function groundHeightAt(x: number, z: number) {
  let h = 0.035 * Math.sin(x * 1.7 + z * 0.23) + 0.025 * Math.cos(z * 1.35 - x);
  for (const shelf of rockShelves) {
    const dx = (x - shelf.x) / (shelf.width * 0.62);
    const dz = (z - shelf.z) / (shelf.length * 0.62);
    const influence = Math.exp(-2.2 * (dx * dx + dz * dz));
    h += shelf.height * influence;
  }
  return h;
}
// One continuous, gently uneven forest floor. There is deliberately no road or cleared track.
const groundGeometry = new THREE.PlaneGeometry(220, 220, 180, 180);
const groundPositions = groundGeometry.attributes.position as THREE.BufferAttribute;
for (let i = 0; i < groundPositions.count; i++) {
  const x = groundPositions.getX(i);
  const z = -groundPositions.getY(i);
  groundPositions.setZ(i, groundHeightAt(x, z));
}
groundGeometry.rotateX(-Math.PI / 2);
groundGeometry.computeVertexNormals();
const ground = new THREE.Mesh(groundGeometry, new THREE.MeshStandardMaterial({ color: 0x35432a, roughness: 1 }));
ground.position.y = -0.04;
scene.add(ground);

// Leaf litter: overlapping, irregular patches break up every exposed patch of soil.
const litterMaterials = [0x59613a, 0x777044, 0x3f512e, 0x806d43, 0x465936].map(color =>
  new THREE.MeshStandardMaterial({ color, roughness: 1, side: THREE.DoubleSide }));
const litterGeometry = new THREE.SphereGeometry(1, 6, 4);
let seed = 4817;
const random = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
const litter = new THREE.Group();
for (let i = 0; i < 520; i++) {
  const x = (random() - 0.5) * 34;
  const z = 8 - random() * 94;
  const leaf = new THREE.Mesh(litterGeometry, litterMaterials[i % litterMaterials.length]);
  leaf.position.set(x, groundHeightAt(x, z) + 0.025 + random() * 0.035, z);
  leaf.scale.set(0.12 + random() * 0.22, 0.018, 0.07 + random() * 0.16);
  leaf.rotation.y = random() * Math.PI;
  leaf.rotation.z = (random() - 0.5) * 0.3;
  litter.add(leaf);
}
scene.add(litter);

const cache = new Map<string, Promise<GLTF>>();
function loadGLTF(file: string): Promise<GLTF> {
  if (!cache.has(file)) cache.set(file, loader.loadAsync('/assets/' + encodeURIComponent(file)));
  return cache.get(file)!;
}
async function model(file: string): Promise<THREE.Group | null> {
  try {
    const gltf = await loadGLTF(file);
    return gltf.scene.clone(true);
  } catch (error) {
    console.warn('Optional forest asset unavailable:', file, error);
    return null;
  }
}
function fitHeight(object: THREE.Object3D, height: number) {
  object.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(object);
  const size = box.getSize(new THREE.Vector3());
  if (size.y > 0) object.scale.multiplyScalar(height / size.y);
  object.updateMatrixWorld(true);
}
const hero = new THREE.Group();
scene.add(hero);
let heroMixer: THREE.AnimationMixer | null = null;
const heroActions = new Map<string, THREE.AnimationAction>();
let activeAnimation = '';
const crawlBones = new Map<string, { bone: THREE.Bone; base: THREE.Quaternion }>();
let currentScreen = 'home-screen';

async function loadHero() {
  let gltf: GLTF | null = null;
  let selectedFile = 'hero.glb';
  try {
    gltf = await loadGLTF('hero.glb');
    if (!gltf.scene || gltf.scene.children.length === 0) throw new Error('hero.glb contains no visible model');
  } catch (primaryError) {
    console.warn('Primary Tarzan model failed; trying man-average.glb:', primaryError);
    selectedFile = 'man-average.glb';
    gltf = await loadGLTF(selectedFile);
  }
  if (!gltf?.scene || gltf.scene.children.length === 0) throw new Error('No usable character model was found');
  const character = gltf.scene;
  fitHeight(character, 2.05);
  // This GLB faces opposite to the gameplay forward axis; correct the model, not the controls.
  character.rotation.y = Math.PI;
  const bounds = new THREE.Box3().setFromObject(character);
  const center = bounds.getCenter(new THREE.Vector3());
  character.position.x -= center.x;
  character.position.z -= center.z;
  character.position.y -= bounds.min.y;
  crawlBones.clear();
  character.traverse(node => {
    if ((node as THREE.Bone).isBone) crawlBones.set(node.name.toLowerCase(), { bone: node as THREE.Bone, base: node.quaternion.clone() });
  });
  hero.add(character);
  if (gltf.animations.length) {
    heroMixer = new THREE.AnimationMixer(character);
    for (const clip of gltf.animations) heroActions.set(clip.name.toLowerCase(), heroMixer.clipAction(clip));
    const idle = [...heroActions.keys()].find(name => name.includes('idle')) ?? heroActions.keys().next().value;
    if (idle) {
      heroActions.get(idle)!.play();
      activeAnimation = idle;
    }
  } else {
    console.warn(selectedFile + ' loaded without animation clips; character will remain visible in a static pose.');
  }
  console.info('Tarzan character loaded from', selectedFile, 'with', gltf.animations.length, 'animation clips.');
}
function applyCrawlPose(now: number) {
  if (!crawlBones.size) return;
  const phase = now * 0.0105;
  const gait = Math.sin(phase);
  const opposite = Math.sin(phase + Math.PI);
  const pose: Record<string, [number, number, number]> = {
    'bip02 pelvis': [-0.34, 0, 0],
    'bip02 spine': [-0.62, 0, 0],
    'bip02 spine1': [-0.38, 0, 0],
    'bip02 spine2': [-0.18, 0, 0],
    'bip02 neck': [0.18, 0, 0],
    'bip02 head': [0.12, 0, 0],
    'bip02 l upperarm': [0.82 + gait * 0.20, 0, -0.12],
    'bip02 r upperarm': [0.82 + opposite * 0.20, 0, 0.12],
    'bip02 l forearm': [-1.05, 0, 0],
    'bip02 r forearm': [-1.05, 0, 0],
    'bip02 l thigh': [-0.55 + opposite * 0.22, 0, 0],
    'bip02 r thigh': [-0.55 + gait * 0.22, 0, 0],
    'bip02 l calf': [0.88, 0, 0],
    'bip02 r calf': [0.88, 0, 0]
  };
  for (const [name, entry] of crawlBones) {
    const angles = pose[name];
    if (!angles) continue;
    const delta = new THREE.Quaternion().setFromEuler(new THREE.Euler(
      angles[0], angles[1], angles[2], 'XYZ'
    ));
    entry.bone.quaternion.copy(entry.base).multiply(delta);
  }
}

function animateHero(state: string) {
  if (!heroMixer) return;
  const aliases: Record<string, string[]> = { idle: ['idle'], crawl: ['crawl', 'crouch', 'quadruped', 'walk', 'run'], run: ['crawl', 'walk', 'run'], jump: ['jump'], fall: ['fall', 'idle'], swing: ['swing'], climb: ['climb'], slide: ['slide', 'crawl', 'walk'], attack: ['punch', 'attack', 'idle'] };
  const candidates = aliases[state] ?? [state, 'idle'];
  const name = [...heroActions.keys()].find(key => candidates.some(alias => key.includes(alias))) ?? [...heroActions.keys()][0];
  if (!name || activeAnimation === name) return;
  heroActions.get(name)!.reset().fadeIn(0.16).play();
  heroActions.get(activeAnimation)?.fadeOut(0.16);
  activeAnimation = name;
}

const forestObjects: THREE.Object3D[] = [];
const ropeAnchors = [new THREE.Vector3(-2.5, 7.2, -16), new THREE.Vector3(2.8, 7.8, -34), new THREE.Vector3(-1.5, 7.1, -52)];
async function addTreeAsset(file: string, x: number, z: number, height: number, yaw = 0) {
  const object = await model(file);
  if (!object) return;
  object.updateMatrixWorld(true);
  const initialBounds = new THREE.Box3().setFromObject(object);
  const initialSize = initialBounds.getSize(new THREE.Vector3());
  // Some scanned/FBX trees are Z-up; rotate those upright before fitting.
  if (initialSize.z > initialSize.y * 1.2) object.rotation.x = Math.PI / 2;
  fitHeight(object, height);
  object.position.set(x, groundHeightAt(x, z), z);
  object.rotation.y = yaw;
  scene.add(object);
  forestObjects.push(object);
}
async function addAsset(file: string, x: number, z: number, height: number, yaw = 0) {
  const object = await model(file);
  if (!object) return;
  fitHeight(object, height);
  object.position.set(x, groundHeightAt(x, z), z);
  object.rotation.y = yaw;
  scene.add(object);
  forestObjects.push(object);
}
async function addVine(file: string, anchor: THREE.Vector3) {
  const object = await model(file);
  if (!object) return;
  fitHeight(object, anchor.y);
  object.position.set(anchor.x, anchor.y * 0.5, anchor.z);
  scene.add(object);
  forestObjects.push(object);
}
function addHangingRope(anchor: THREE.Vector3, length = 5.8) {
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(anchor.x, anchor.y, anchor.z),
    new THREE.Vector3(anchor.x + 0.12, anchor.y - length * 0.28, anchor.z + 0.06),
    new THREE.Vector3(anchor.x - 0.08, anchor.y - length * 0.68, anchor.z - 0.05),
    new THREE.Vector3(anchor.x + 0.04, anchor.y - length, anchor.z)
  ]);
  const rope = new THREE.Mesh(
    new THREE.TubeGeometry(curve, 18, 0.045, 5, false),
    new THREE.MeshStandardMaterial({ color: 0x766044, roughness: 1 })
  );
  scene.add(rope);
  forestObjects.push(rope);
}
async function addForestEnvironment() {
  const gltf = await loadGLTF('forest.glb');
  const environment = gltf.scene.clone(true);
  environment.updateMatrixWorld(true);
  const bounds = new THREE.Box3().setFromObject(environment);
  const size = bounds.getSize(new THREE.Vector3());
  const horizontalSpan = Math.max(size.x, size.z);
  if (horizontalSpan > 0) environment.scale.multiplyScalar(112 / horizontalSpan);
  environment.updateMatrixWorld(true);
  const fitted = new THREE.Box3().setFromObject(environment);
  const center = fitted.getCenter(new THREE.Vector3());
  environment.position.x -= center.x;
  environment.position.z += -43 - center.z;
  environment.position.y -= fitted.min.y;
  scene.add(environment);
  forestObjects.push(environment);
}

async function addLog(file: string, x: number, z: number, length: number, yaw: number, lift = 0.12) {
  const object = await model(file);
  if (!object) return;
  object.updateMatrixWorld(true);
  const bounds = new THREE.Box3().setFromObject(object);
  const size = bounds.getSize(new THREE.Vector3());
  const horizontalLength = Math.max(size.x, size.z);
  if (horizontalLength > 0) object.scale.multiplyScalar(length / horizontalLength);
  object.position.set(x, groundHeightAt(x, z) + lift, z);
  object.rotation.y = yaw;
  scene.add(object);
  forestObjects.push(object);
}

// A natural route made from fallen trunks and thick branches, not a paved road.
// The route bends gently through the trees and ends beside the gorilla refuge.
const routeWaypoints = [
  { z: 5, x: 0 }, { z: -12, x: -0.8 }, { z: -25, x: -1.7 },
  { z: -39, x: 0.2 }, { z: -53, x: 1.8 }, { z: -65, x: 1.0 },
  { z: -76, x: 4.0 }, { z: -82, x: 4.2 }
];
function routeCenterX(z: number): number {
  for (let i = 0; i < routeWaypoints.length - 1; i++) {
    const a = routeWaypoints[i], b = routeWaypoints[i + 1];
    if (z <= a.z && z >= b.z) {
      const t = (a.z - z) / (a.z - b.z);
      return THREE.MathUtils.lerp(a.x, b.x, t);
    }
  }
  return z > routeWaypoints[0].z ? routeWaypoints[0].x : routeWaypoints[routeWaypoints.length - 1].x;
}
async function addNaturalRoute() {
  const jobs: Promise<void>[] = [];
  // Two irregular, overlapping log lines make the route visible from the follow camera.
  for (let z = 3, i = 0; z > -82; z -= 4.6, i++) {
    const centre = routeCenterX(z);
    const drift = Math.sin(i * 1.7) * 0.22;
    jobs.push(addLog('fallen-log.glb', centre - 1.55 + drift, z, 6.1, Math.PI / 2 + Math.sin(i) * 0.07, 0.055));
    jobs.push(addLog(i % 2 ? 'fallen-oak-log.glb' : 'fallen-log.glb', centre + 1.55 - drift, z - 1.1, 5.8, Math.PI / 2 - Math.sin(i * 0.8) * 0.06, 0.07));
    // Short branch crosspieces create a rough, organic tree-root walkway.
    if (i % 2 === 0) jobs.push(addLog('fallen-oak-log.glb', centre, z - 2.35, 3.25, Math.sin(i * 0.9) * 0.12, 0.09));
  }
  await Promise.all(jobs);
}

async function buildForest() {
  const treeFiles = ['acacia-tree.glb', 'tree_optimised.glb', 'palm_optimised.glb', 'oak-tree.glb', 'dead-tree.glb', 'coconut-palm.glb', 'palm_leaning.glb', 'high_quality_tree_26.glb', 'free_tree_bark_scan__retopologized.glb'];
  const jobs: Promise<void>[] = [];
  jobs.push(addForestEnvironment());
  jobs.push(addNaturalRoute());
  // Dense, staggered tree layers close the sightlines like a real rainforest.
  for (let i = 0; i < 42; i++) {
    const z = 8 - Math.floor(i / 2) * 4.35;
    const side = i % 2 === 0 ? -1 : 1;
    const x = side * (5.0 + (i % 5) * 1.05);
    const file = treeFiles[i % treeFiles.length];
    jobs.push(addTreeAsset(file, x, z, 9.2 + (i % 4) * 1.15, (i * 0.71) % (Math.PI * 2)));
  }
  // Layered understory: ferns, broad-leaf plants, bamboo and low shrubs.
  for (let i = 0; i < 88; i++) {
    const z = 7 - random() * 91;
    const side = i % 2 === 0 ? -1 : 1;
    const x = side * (2.8 + random() * 5.6);
    const pick = i % 5;
    const file = pick === 0 ? 'monstera.glb' : pick === 1 ? 'bamboo-clump.glb' : pick === 2 ? 'berry-bush.glb' : 'fern.glb';
    const height = pick === 0 ? 1.35 : pick === 1 ? 2.2 : pick === 2 ? 0.9 : 1.25;
    jobs.push(addAsset(file, x, z, height, random() * Math.PI * 2));
  }
  // Ground-cover tufts fill gaps between the larger plants.
  for (let i = 0; i < 34; i++) {
    const z = 7 - random() * 90;
    const x = (random() - 0.5) * 15;
    jobs.push(addAsset('grass-tuft.glb', x, z, 0.48 + random() * 0.28, random() * Math.PI * 2));
  }
  // Exposed rock shelves, outcrop edges and natural stepping surfaces.
  for (let i = 0; i < rockShelves.length; i++) {
    const shelf = rockShelves[i];
    jobs.push(addAsset('mossy-boulders.glb', shelf.x - 2.2, shelf.z - 1.2, 2.5, i * 0.73));
    jobs.push(addAsset('mossy-boulders.glb', shelf.x + 2.1, shelf.z + 1.6, 2.1, i * 1.13));
  }
  // Fallen trunks lie across the natural route; they are not road barriers.
  jobs.push(addLog('fallen-log.glb', -1.5, -16, 6.4, 0.42, 0.16));
  jobs.push(addLog('fallen-oak-log.glb', 1.1, -31, 5.8, -0.28, 0.32));
  jobs.push(addLog('fallen-log.glb', 2.2, -50, 6.8, 0.2, 0.38));
  jobs.push(addLog('fallen-oak-log.glb', -1.4, -67, 5.6, 0.55, 0.2));
  jobs.push(addAsset('broken-tree-stump.glb', -3.7, -25, 1.5, 0.4));
  jobs.push(addAsset('tree-stump.glb', 4.0, -45, 1.35, 1.1));
  jobs.push(addAsset('broken-tree-stump.glb', -4.2, -61, 1.6, 2.0));
  const vineFiles = ['lod0.glb', 'lod0 (1).glb', 'lod0 (2).glb'];
  for (let i = 0; i < ropeAnchors.length; i++) {
    jobs.push(addVine(vineFiles[i], ropeAnchors[i]));
    addHangingRope(ropeAnchors[i], 5.8 + (i % 2) * 0.7);
  }
  jobs.push(addAsset('plane-wreck.glb', -3.8, -3.5, 4.1, 0.7));
  jobs.push(addAsset('mountain-gorilla-small.glb', 4.2, -72, 2.2, -0.4));
  await Promise.all(jobs);
}

const player = { x: 0, y: 0, z: 1.5, yaw: 0, verticalVelocity: 0, grounded: true, sliding: false, climbing: false, swinging: false, ropeIndex: -1, swingPhase: 0, swingSpeed: 0 };
const treeTrunks = Array.from({length:24}, (_,i) => ({x:(i%2===0?-1:1)*(5.5+(i%4)*1.25),z:7-Math.floor(i/2)*7.3,radius:1.15}));
const storyStages = [
  {z:-5,title:'THE CRASH',detail:'Explore the wreckage and find a way into the forest.'},
  {z:-23,title:'INTO THE WILD',detail:'Follow the trail. Listen and watch for movement.'},
  {z:-43,title:'CANOPY LESSON',detail:'Find a hanging vine. Grab it, then swing to the next ledge.'},
  {z:-62,title:'A NEW FRIEND',detail:'Approach the gorilla slowly and lower your hands.'},
  {z:-75,title:'FAMILY REFUGE',detail:'You have reached the gorilla family refuge.'}
];
let storyStage = -1;
let storyPromptUntil = 0;
let gorillaTrusted = false;
const moveInput = { x: 0, y: 0 };
let coins = 0;
let lastFrame = performance.now();
let climbTime = 0;
const ropeLineGeometry = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]);
const ropeLine = new THREE.Line(ropeLineGeometry, new THREE.LineBasicMaterial({ color: 0xb7a06d }));
ropeLine.visible = false;
scene.add(ropeLine);

function setSwingUI(active: boolean) {
  const button = document.querySelector<HTMLButtonElement>('#swing-action')!;
  button.hidden = !active;
  document.querySelector('#grab-action')?.classList.toggle('active-action', active);
}
function grabRope() {
  if (player.swinging) {
    player.swinging = false;
    player.ropeIndex = -1;
    ropeLine.visible = false;
    setSwingUI(false);
    player.y = Math.max(0, player.y);
    player.verticalVelocity = 3.2;
    return;
  }
  let best = -1, distance = 4.6;
  ropeAnchors.forEach((anchor, index) => {
    const d = Math.hypot(player.x - anchor.x, player.z - anchor.z);
    if (d < distance && player.y < anchor.y - 1) { best = index; distance = d; }
  });
  if (best < 0) return;
  player.swinging = true;
  player.ropeIndex = best;
  player.swingPhase = 0;
  player.swingSpeed = 0.65;
  player.y = ropeAnchors[best].y - 3.1;
  player.verticalVelocity = 0;
  ropeLine.visible = true;
  setSwingUI(true);
  animateHero('swing');
}
function pumpSwing() {
  if (!player.swinging) return;
  player.swingSpeed = Math.min(2.6, player.swingSpeed + 0.45);
}
function jump() {
  if (player.swinging) { grabRope(); return; }
  if (player.grounded) {
    player.verticalVelocity = 7.4;
    player.grounded = false;
    player.sliding = false;
    animateHero('jump');
  }
}
function slide() {
  if (!player.swinging && player.grounded) {
    player.sliding = true;
    setTimeout(() => { player.sliding = false; }, 650);
    animateHero('slide');
  }
}
function climb() {
  const nearest = treeTrunks.reduce((best, tree, index) => {
    const d = Math.hypot(player.x - tree.x, player.z - tree.z);
    return d < best.distance ? { index, distance: d } : best;
  }, { index: -1, distance: 99 });
  if (nearest.distance < 3.2 && !player.swinging && player.grounded) {
    player.climbing = true;
    player.grounded = false;
    player.verticalVelocity = 0;
    climbTime = 2.1;
    animateHero('climb');
  }
}
function attack() {
  const nearGorilla = Math.hypot(player.x - 4.2, player.z + 72) < 5.2;
  if (!nearGorilla) return;
  gorillaTrusted = true;
  const mission = document.querySelector<HTMLElement>('#mission-title');
  const detail = document.querySelector<HTMLElement>('#mission-detail');
  if (mission) mission.textContent = 'A NEW FRIEND';
  if (detail) detail.textContent = 'The gorilla accepts you. Follow her to the family refuge.';
  storyPromptUntil = performance.now() + 6500;
  document.querySelector<HTMLButtonElement>('#attack-action')!.hidden = true;
}
document.querySelector('#jump-action')?.addEventListener('click', jump);
document.querySelector('#grab-action')?.addEventListener('click', grabRope);
document.querySelector('#swing-action')?.addEventListener('click', pumpSwing);
document.querySelector('#climb-action')?.addEventListener('click', climb);
document.querySelector('#attack-action')?.addEventListener('click', attack);

const movePad = document.querySelector<HTMLElement>('#move-pad')!;
const moveKnob = document.querySelector<HTMLElement>('#move-knob')!;
let padPointer: number | null = null;
function updatePad(event: PointerEvent) {
  const rect = movePad.getBoundingClientRect();
  const dx = event.clientX - (rect.left + rect.width / 2);
  const dy = event.clientY - (rect.top + rect.height / 2);
  const radius = rect.width * 0.36;
  const length = Math.max(1, Math.hypot(dx, dy));
  const scale = Math.min(1, radius / length);
  const x = dx * scale, y = dy * scale;
  moveKnob.style.transform = 'translate(' + x + 'px,' + y + 'px)';
  moveInput.x = x / radius;
  moveInput.y = y / radius;
}
movePad.addEventListener('pointerdown', event => {
  event.preventDefault();
  event.stopPropagation();
  padPointer = event.pointerId;
  movePad.setPointerCapture(event.pointerId);
  updatePad(event);
});
movePad.addEventListener('pointermove', event => {
  if (event.pointerId !== padPointer) return;
  event.preventDefault();
  updatePad(event);
});
function releasePad(event: PointerEvent) {
  if (event.pointerId !== padPointer) return;
  padPointer = null; moveInput.x = 0; moveInput.y = 0;
  moveKnob.style.transform = 'translate(0,0)';
}
movePad.addEventListener('pointerup', releasePad);
movePad.addEventListener('pointercancel', releasePad);

const gestureLayer = document.querySelector<HTMLElement>('#gesture-layer')!;
const gestures = new Map<number, { x: number; y: number }>();
gestureLayer.addEventListener('pointerdown', event => {
  gestures.set(event.pointerId, { x: event.clientX, y: event.clientY });
  gestureLayer.setPointerCapture(event.pointerId);
});
gestureLayer.addEventListener('pointerup', event => {
  const start = gestures.get(event.pointerId);
  gestures.delete(event.pointerId);
  if (!start) return;
  const dx = event.clientX - start.x, dy = event.clientY - start.y;
  if (Math.hypot(dx, dy) < 48) return;
  if (Math.abs(dx) > Math.abs(dy)) {
    player.yaw += dx > 0 ? -Math.PI / 3 : Math.PI / 3;
  } else if (dy < 0) jump();
  else slide();
});
gestureLayer.addEventListener('pointercancel', event => gestures.delete(event.pointerId));

function startGame() {
  player.x = 0; player.z = 1.5; player.y = groundHeightAt(0, player.z); player.yaw = 0;
  storyStage = -1;
  gorillaTrusted = false;
  document.querySelector<HTMLButtonElement>('#attack-action')!.hidden = true;
  const mission = document.querySelector<HTMLElement>('#mission-title');
  const detail = document.querySelector<HTMLElement>('#mission-detail');
  if (mission) mission.textContent = 'THE CRASH';
  if (detail) detail.textContent = 'Explore the wreckage and find a way into the forest.';
  player.verticalVelocity = 0; player.grounded = true; player.sliding = false;
  player.climbing = false; player.swinging = false; player.ropeIndex = -1;
  moveInput.x = 0; moveInput.y = 0; coins = 0;
  document.querySelector('#coin-count')!.textContent = '0';
  setSwingUI(false);
  ropeLine.visible = false;
  hero.position.set(0, groundHeightAt(0, 5) + 0.22, 5);
  hero.rotation.y = 0;
  camera.position.set(0, 4.4, 10);
  screen('gameplay-screen');
  currentScreen = 'gameplay-screen';
}
document.querySelector('#start-level')?.addEventListener('click', () => { if (assetsReady) startGame(); });
document.querySelector('#pause-game')?.addEventListener('click', () => { screen('pause-screen'); currentScreen = 'pause-screen'; });
document.querySelector('#resume-game')?.addEventListener('click', () => { screen('gameplay-screen'); currentScreen = 'gameplay-screen'; });
document.querySelector('#restart-game')?.addEventListener('click', startGame);
document.querySelector('#exit-game')?.addEventListener('click', () => { player.swinging = false; setSwingUI(false); screen('home-screen'); currentScreen = 'home-screen'; });
document.querySelectorAll<HTMLElement>('[data-go]').forEach(button => button.addEventListener('click', () => {
  const next = button.dataset.go!;
  screen(next); currentScreen = next;
}));
document.querySelectorAll<HTMLButtonElement>('[data-setting]').forEach(button => button.addEventListener('click', () => {
  const value = button.querySelector<HTMLElement>('.setting-value')!;
  if (button.dataset.setting === 'quality') value.textContent = value.textContent === 'HIGH' ? 'MEDIUM' : 'HIGH';
  else value.textContent = value.textContent === 'ON' ? 'OFF' : 'ON';
}));

function updatePlayer(dt: number) {
  if (currentScreen !== 'gameplay-screen') {
    hero.position.set(0, groundHeightAt(0, 1.4) + 0.22, 1.4);
    hero.rotation.y = Math.sin(performance.now() * 0.00025) * 0.12;
    animateHero('idle');
    return;
  }
  const speed = player.sliding ? 5.2 : 4.1;
  if (player.swinging) {
    const anchor = ropeAnchors[player.ropeIndex];
    player.swingSpeed *= 0.995;
    player.swingPhase += dt * player.swingSpeed;
    const angle = Math.sin(player.swingPhase) * 0.92;
    player.x = anchor.x + Math.sin(angle) * 3.1;
    player.z = anchor.z + Math.cos(angle) * 1.2;
    player.y = anchor.y - Math.cos(angle) * 3.1;
    const points = [new THREE.Vector3(anchor.x, anchor.y, anchor.z), new THREE.Vector3(player.x, player.y + 1.5, player.z)];
    ropeLine.geometry.dispose();
    ropeLine.geometry = new THREE.BufferGeometry().setFromPoints(points);
    hero.rotation.y = Math.atan2(anchor.x - player.x, anchor.z - player.z);
  } else {
    const forwardMove = -moveInput.y;
    const forward = new THREE.Vector3(Math.sin(player.yaw), 0, -Math.cos(player.yaw));
    const right = new THREE.Vector3(Math.cos(player.yaw), 0, Math.sin(player.yaw));
    const local = right.multiplyScalar(moveInput.x).add(forward.multiplyScalar(forwardMove));
    if (local.lengthSq() > 0.01) {
      local.normalize();
      player.x += local.x * speed * dt;
      player.z += local.z * speed * dt;
      hero.rotation.y = Math.atan2(local.x, -local.z);
      animateHero('crawl');
    } else if (!player.climbing && player.grounded && !player.sliding) animateHero('idle');
    if (player.climbing && climbTime > 0) {
      player.verticalVelocity = 0;
      player.y += 2.8 * dt;
      climbTime -= dt;
      if (climbTime <= 0) { player.climbing = false; player.verticalVelocity = 1.8; }
    } else {
      player.verticalVelocity -= 18 * dt;
      player.y += player.verticalVelocity * dt;
    }
    const floorHeight = groundHeightAt(player.x, player.z);
    if (player.y <= floorHeight) {
      player.y = floorHeight; player.verticalVelocity = 0; player.grounded = true; player.climbing = false;
      if (!player.sliding && !player.climbing && moveInput.x === 0 && moveInput.y === 0) animateHero('idle');
    } else player.grounded = false;
  }
  // Keep the player on the branch-and-log route while allowing room to steer around obstacles.
  player.z = THREE.MathUtils.clamp(player.z, -88, 8);
  player.x = THREE.MathUtils.clamp(player.x, routeCenterX(player.z) - 3.15, routeCenterX(player.z) + 3.15);
  const crawling = !player.swinging && !player.climbing && (Math.abs(moveInput.x) + Math.abs(moveInput.y) > 0.08 || player.sliding);
  // Keep the mesh above the terrain surface; the source GLB's animated feet dip below its bind-pose bounds.
  hero.scale.set(1, 1, 1);
  hero.rotation.x = 0;
  hero.position.set(player.x, player.y + 0.22, player.z);
  if (crawling) applyCrawlPose(performance.now());
  const forward = new THREE.Vector3(Math.sin(player.yaw), 0, -Math.cos(player.yaw));
  const target = new THREE.Vector3(player.x - forward.x * 6.0, player.y + 3.05, player.z - forward.z * 6.0);
  camera.position.lerp(target, 1 - Math.pow(0.0008, dt));
  camera.lookAt(player.x + forward.x * 2.2, player.y + 1.05, player.z + forward.z * 2.2);
  if (player.z < -18 && player.z > -23 && coins === 0) {
    coins = 1;
    document.querySelector('#coin-count')!.textContent = String(coins);
  }
  for (let i = storyStage + 1; i < 3; i++) {
    if (player.z <= storyStages[i].z) {
      storyStage = i;
      const mission = document.querySelector<HTMLElement>('#mission-title');
      const detail = document.querySelector<HTMLElement>('#mission-detail');
      if (mission) mission.textContent = storyStages[i].title;
      if (detail) detail.textContent = storyStages[i].detail;
      storyPromptUntil = performance.now() + 5000;
      break;
    }
  }
  const gorillaDistance = Math.hypot(player.x - 4.2, player.z + 72);
  const gorillaAction = document.querySelector<HTMLButtonElement>('#attack-action');
  if (gorillaAction) gorillaAction.hidden = gorillaTrusted || gorillaDistance > 5.2;
  if (!gorillaTrusted && gorillaDistance <= 5.2 && storyStage < 3) {
    storyStage = 3;
    const mission = document.querySelector<HTMLElement>('#mission-title');
    const detail = document.querySelector<HTMLElement>('#mission-detail');
    if (mission) mission.textContent = 'A NEW FRIEND';
    if (detail) detail.textContent = 'Approach slowly and offer your hand.';
    storyPromptUntil = performance.now() + 5000;
  }
  if (gorillaTrusted && storyStage < 4 && player.z < -75) {
    storyStage = 4;
    const mission = document.querySelector<HTMLElement>('#mission-title');
    const detail = document.querySelector<HTMLElement>('#mission-detail');
    if (mission) mission.textContent = 'FAMILY REFUGE';
    if (detail) detail.textContent = 'You have reached the gorilla family refuge.';
    storyPromptUntil = performance.now() + 7000;
  }
  const worldEdge = 14;
  player.x = THREE.MathUtils.clamp(player.x, -worldEdge, worldEdge);
  player.z = THREE.MathUtils.clamp(player.z, -88, 8);
  const missionPanel = document.querySelector<HTMLElement>('.mission-panel');
  if (missionPanel) missionPanel.classList.toggle('mission-active', performance.now() < storyPromptUntil);
}

function animate(now: number) {
  requestAnimationFrame(animate);
  const dt = Math.min((now - lastFrame) / 1000, 0.04);
  lastFrame = now;
  heroMixer?.update(dt);
  updatePlayer(dt);
  renderer.render(scene, camera);
}
requestAnimationFrame(animate);

window.addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});
let assetsReady = false;
async function bootGame() {
  retryLoading.hidden = true;
  loadingMessage.textContent = 'LOADING THE FOREST';
  loadingPercent.textContent = '0%';
  loadingBar.style.width = '0%';
  loadingOverlay.classList.remove('loading-error', 'loading-hidden');
  const startButton = document.querySelector<HTMLButtonElement>('#start-level');
  if (startButton) startButton.disabled = true;
  try {
    await Promise.all([loadHero(), buildForest()]);
    if (!hero.children.length) throw new Error('Tarzan could not be initialized');
    assetsReady = true;
    if (startButton) startButton.disabled = false;
    loadingBar.style.width = '100%';
    loadingPercent.textContent = '100%';
    loadingMessage.textContent = 'THE JUNGLE IS READY';
    await new Promise<void>(resolve => setTimeout(resolve, 450));
    loadingOverlay.classList.add('loading-hidden');
  } catch (error) {
    assetsReady = false;
    console.error('Game startup failed:', error);
    loadingOverlay.classList.add('loading-error');
    loadingMessage.textContent = 'GAME ASSETS FAILED TO LOAD. CHECK CONNECTION AND RETRY.';
    retryLoading.hidden = false;
  }
}
retryLoading.addEventListener('click', () => {
  for (const object of forestObjects.splice(0)) scene.remove(object);
  hero.clear();
  heroMixer = null;
  heroActions.clear();
  activeAnimation = '';
  cache.clear();
  void bootGame();
});
void bootGame();
