import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import './style.css';

const root = document.querySelector<HTMLDivElement>('#game')!;
const statusEl = document.querySelector<HTMLDivElement>('#status');
const hintEl = document.querySelector<HTMLDivElement>('#hint');

const scene = new THREE.Scene();
const gltfLoader = new GLTFLoader();

// CC0 lightweight models. Kept remote until binary files can be transferred into the repository.
const REMOTE_ASSETS = {
  rainforest: 'https://grab3d.com/dl/rainforest/rainforest-light.glb',
  jungleTree: 'https://grab3d.com/dl/jungle-tree/jungle-tree-light.glb'
};
scene.background = new THREE.Color(0x8ab7a0);
scene.fog = new THREE.FogExp2(0x8ab7a0, 0.012);
const camera = new THREE.PerspectiveCamera(65, innerWidth / innerHeight, 0.1, 260);
camera.position.set(0, 5, 11);

const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
root.appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xc9edff, 0x263b1d, 2));
const sun = new THREE.DirectionalLight(0xffe4b5, 2.4);
sun.position.set(-18, 32, 14);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
scene.add(sun);

const material = (color: number) => new THREE.MeshStandardMaterial({ color, roughness: 1 });
const ground = new THREE.Mesh(new THREE.PlaneGeometry(240, 240), material(0x315b32));
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);
const trunkMat = material(0x60442b);
const leafMats = [material(0x245b32), material(0x34713b), material(0x477e3e)];
const vineMat = new THREE.LineBasicMaterial({ color: 0xb99a60 });
const platformMat = material(0x87623b);

function addTree(x: number, z: number, scale = 1) {
  const group = new THREE.Group();
  group.position.set(x, 0, z);
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(.38 * scale, .72 * scale, 8 * scale, 7), trunkMat);
  trunk.position.y = 4 * scale;
  trunk.castShadow = true;
  group.add(trunk);
  for (let i = 0; i < 5; i++) {
    const crown = new THREE.Mesh(new THREE.IcosahedronGeometry((2.3 + Math.random()) * scale, 1), leafMats[i % 3]);
    crown.position.set((Math.random() - .5) * 2.8 * scale, (7 + Math.random() * 2.4) * scale, (Math.random() - .5) * 2.8 * scale);
    crown.castShadow = true;
    group.add(crown);
  }
  scene.add(group);
}
for (let i = 0; i < 38; i++) {
  const angle = i / 38 * Math.PI * 2;
  const radius = 17 + Math.random() * 25;
  addTree(Math.cos(angle) * radius, Math.sin(angle) * radius, .7 + Math.random() * .8);
}
addTree(-7, -5, 1.45); addTree(8, -8, 1.3); addTree(10, 7, 1.15); addTree(-11, 9, 1.25);

const platform = new THREE.Mesh(new THREE.BoxGeometry(5, .45, 3), platformMat);
platform.position.set(0, 6, -13);
platform.castShadow = true;
platform.receiveShadow = true;
scene.add(platform);

const anchors = [
  new THREE.Vector3(0, 6, 1),
  new THREE.Vector3(-7, 9, -5),
  new THREE.Vector3(0, 10, -13),
  new THREE.Vector3(8, 9, -8)
];
const vines: THREE.Line[] = [];
anchors.forEach(anchor => {
  const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints([anchor.clone().add(new THREE.Vector3(0, 5, 0)), anchor]), vineMat);
  scene.add(line); vines.push(line);
  const knot = new THREE.Mesh(new THREE.SphereGeometry(.17, 8, 8), material(0xc5a66b));
  knot.position.copy(anchor); scene.add(knot);
});

const player = new THREE.Group();
const body = new THREE.Mesh(new THREE.CapsuleGeometry(.42, 1, 4, 8), material(0xc18a53));
body.position.y = 1.1; body.castShadow = true; player.add(body);
const head = new THREE.Mesh(new THREE.SphereGeometry(.32, 12, 10), material(0x9d6942));
head.position.y = 1.95; player.add(head);
const hair = new THREE.Mesh(new THREE.SphereGeometry(.34, 10, 8), material(0x241c14));
hair.scale.set(1, .65, 1); hair.position.set(0, 2.13, -.06); player.add(hair);
scene.add(player);
player.position.set(0, 0, 5);

const heroMixer = { current: null as THREE.AnimationMixer | null, actions: {} as Record<string, THREE.AnimationAction> };
gltfLoader.load('https://raw.githubusercontent.com/Vuena/free-low-poly-characters-cc0/main/GLB/blocky_01_hero.glb', gltf => {
  body.visible = false;
  head.visible = false;
  hair.visible = false;
  const hero = gltf.scene;
  hero.scale.setScalar(0.95);
  hero.position.y = 0;
  hero.traverse(object => { if (object instanceof THREE.Mesh) { object.castShadow = true; object.receiveShadow = true; } });
  player.add(hero);
  heroMixer.current = new THREE.AnimationMixer(hero);
  for (const clip of gltf.animations) heroMixer.actions[clip.name.toLowerCase()] = heroMixer.current.clipAction(clip);
  const idle = heroMixer.actions['idle'] || gltf.animations[0] && heroMixer.current.clipAction(gltf.animations[0]);
  idle?.play();
}, undefined, () => setStatus(''));



function loadRemoteModel(url: string, position: THREE.Vector3, scale: number, label: string, fallbackUrl?: string) {
  gltfLoader.load(
    url,
    gltf => {
      const model = gltf.scene;
      model.position.copy(position);
      model.scale.setScalar(scale);
      model.traverse(object => {
        if (object instanceof THREE.Mesh) {
          object.castShadow = true;
          object.receiveShadow = true;
        }
      });
      scene.add(model);
      setStatus(label + ' asset loaded');
    },
    undefined,
    () => { if (fallbackUrl && url !== fallbackUrl) loadRemoteModel(fallbackUrl, position, scale, label); }
  );
}
loadRemoteModel('/assets/rainforest-light.glb', new THREE.Vector3(-4.2, 0, -7), 1.25, 'Rainforest', REMOTE_ASSETS.rainforest);
loadRemoteModel('/assets/jungle-tree-light.glb', new THREE.Vector3(10, 0, -2), 0.9, 'Jungle tree', REMOTE_ASSETS.jungleTree);

const keys = new Set<string>();
const move = { forward: false, back: false, left: false, right: false };
const velocity = new THREE.Vector3();
let swinging = false;
let ropeLength = 0;
const anchor = new THREE.Vector3();
const swingDirection = new THREE.Vector3(0, 0, -1);
let swingSpeed = 0;
let activeVine = -1;
let yaw = 0;
let pitch = .15;
let pointerDown = false;
let lastPointer = new THREE.Vector2();
let lastTime = performance.now();

function setStatus(message: string) { if (statusEl) statusEl.textContent = message; }
function grabOrRelease() {
  if (swinging) {
    swinging = false;
    velocity.copy(swingDirection).multiplyScalar(swingSpeed);
    velocity.y += 1.2;
    activeVine = -1;
    setStatus('Released — momentum carried forward!');
    if (hintEl) hintEl.textContent = 'Move through the air and grab another vine';
    return;
  }
  let best = -1;
  let nearest = 8;
  anchors.forEach((a, i) => {
    const distance = player.position.distanceTo(a);
    if (distance < nearest && a.y > player.position.y + .8) { nearest = distance; best = i; }
  });
  if (best < 0) { setStatus('Move closer to a hanging vine to grab it'); return; }
  activeVine = best;
  anchor.copy(anchors[best]);
  ropeLength = Math.max(2.2, player.position.distanceTo(anchor));
  const radial = player.position.clone().sub(anchor).normalize();
  swingDirection.set(-radial.z, 0, radial.x).normalize();
  swingSpeed = Math.max(2.5, velocity.length() * .65);
  swinging = true;
  setStatus('Vine caught — build momentum, then release!');
  if (hintEl) hintEl.textContent = 'Use movement controls to steer your swing';
}
function jump() {
  if (swinging) { grabOrRelease(); return; }
  if (player.position.y < .12) { velocity.y = 7.2; setStatus('Jump!'); }
}
window.addEventListener('keydown', e => {
  keys.add(e.key.toLowerCase());
  if (e.key === ' ') jump();
  if (e.key.toLowerCase() === 'e') grabOrRelease();
});
window.addEventListener('keyup', e => keys.delete(e.key.toLowerCase()));
document.querySelector('#jump')?.addEventListener('pointerdown', e => { e.preventDefault(); jump(); });
document.querySelector('#grab')?.addEventListener('pointerdown', e => { e.preventDefault(); grabOrRelease(); });
document.querySelectorAll<HTMLButtonElement>('[data-move]').forEach(button => {
  const direction = button.dataset.move as keyof typeof move;
  button.addEventListener('pointerdown', e => { e.preventDefault(); move[direction] = true; button.setPointerCapture(e.pointerId); });
  const release = () => { move[direction] = false; };
  button.addEventListener('pointerup', release);
  button.addEventListener('pointercancel', release);
  button.addEventListener('lostpointercapture', release);
});
renderer.domElement.addEventListener('pointerdown', e => { pointerDown = true; lastPointer.set(e.clientX, e.clientY); });
window.addEventListener('pointerup', () => { pointerDown = false; });
window.addEventListener('pointermove', e => {
  if (!pointerDown) return;
  yaw -= (e.clientX - lastPointer.x) * .004;
  pitch = THREE.MathUtils.clamp(pitch + (e.clientY - lastPointer.y) * .002, -.25, .65);
  lastPointer.set(e.clientX, e.clientY);
});

function update(dt: number) {
  heroMixer.current?.update(dt);
  const forward = new THREE.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw));
  const right = new THREE.Vector3(forward.z, 0, -forward.x);
  const input = new THREE.Vector3();
  if (keys.has('w') || keys.has('arrowup') || move.forward) input.add(forward);
  if (keys.has('s') || keys.has('arrowdown') || move.back) input.sub(forward);
  if (keys.has('a') || keys.has('arrowleft') || move.left) input.sub(right);
  if (keys.has('d') || keys.has('arrowright') || move.right) input.add(right);
  if (input.lengthSq() > 0) input.normalize();

  if (swinging) {
    const radial = player.position.clone().sub(anchor).normalize();
    const tangent = input.clone().addScaledVector(swingDirection, .8);
    tangent.add(new THREE.Vector3(0, -9.81 * dt, 0));
    tangent.addScaledVector(radial, -tangent.dot(radial));
    swingDirection.addScaledVector(tangent, dt).normalize();
    swingSpeed = THREE.MathUtils.clamp(swingSpeed + input.dot(swingDirection) * dt * 2.4, 0, 15);
    player.position.copy(anchor).addScaledVector(swingDirection, ropeLength);
    velocity.copy(swingDirection).multiplyScalar(swingSpeed);
    player.rotation.y = Math.atan2(velocity.x, velocity.z);
    if (activeVine >= 0) vines[activeVine].geometry.setFromPoints([anchor.clone(), player.position.clone()]);
  } else {
    velocity.x += input.x * 17 * dt;
    velocity.z += input.z * 17 * dt;
    velocity.x *= Math.pow(.08, dt);
    velocity.z *= Math.pow(.08, dt);
    velocity.y -= 18 * dt;
    player.position.addScaledVector(velocity, dt);
    if (player.position.y < 0) { player.position.y = 0; velocity.y = 0; }
    if (input.lengthSq() > .05) player.rotation.y = Math.atan2(input.x, input.z);
  }
  const target = player.position.clone().add(new THREE.Vector3(currentScreenId === 'home-screen' ? 2.4 : 0, 2, 0));
  const desired = target.clone().add(new THREE.Vector3(Math.sin(yaw) * 8, 4 + pitch * 5, Math.cos(yaw) * 8));
  camera.position.lerp(desired, 1 - Math.pow(.001, dt));
  camera.lookAt(target);
}
function animate(now: number) {
  requestAnimationFrame(animate);
  const dt = Math.min((now - lastTime) / 1000, .033);
  lastTime = now;
  update(dt);
  renderer.render(scene, camera);
}
requestAnimationFrame(animate);
window.addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.setSize(innerWidth, innerHeight);
});

const chapters = [
  { title: 'THE FIRST CALL', name: 'Prologue', missions: [
    ['Awakening','Find your way through the forest and learn to move.','Reach the clearing'],
    ['Into the Canopy','Climb the roots and leap to the first branch.','Reach the high branch'],
    ['First Swing','Catch a vine, build speed and release across the gap.','Cross the ravine'],
    ['The Broken Crossing','Escape the collapsing bridge and reach the safe path.','Reach the far side']
  ]},
  { title: 'GREENHEART CANOPY', name: 'Greenheart', missions: [
    ['Canopy Run','Race across the high branches and leap the broken limbs.','Reach the watch platform'],
    ['Vineway','Swing across the ravine and catch the hanging vines.','Cross the ravine'],
    ['The Falling Timber','Escape as the old bridge breaks beneath your feet.','Reach the far side'],
    ['Nest of Thorns','Cross the thorn grove and protect the nest.','Find the safe trail'],
    ['The Lost Trail','Follow the signs deeper into the rainforest.','Find the hidden path']
  ]},
  { title: 'RIVER TEETH', name: 'River', missions: [
    ['Downstream','Run beside the river and avoid falling trees.','Reach the river bend'],
    ['The Rapids','Swim through the rapids and climb to safety.','Reach the far bank'],
    ['Broken Ferry','Cross the moving platforms and failing rope bridge.','Reach the ferry landing'],
    ['River Hunter','Escape the hunter through the winding river path.','Survive the chase'],
    ['The Other Bank','Defend the riverside camp and free the captive.','Rescue the captive']
  ]},
  { title: 'THE SILENT EXPEDITION', name: 'Expedition', missions: [
    ['Watchers','Study the patrols and move without being seen.','Reach the camp edge'],
    ['Camp Perimeter','Slip past the guards and recover the supplies.','Recover the supplies'],
    ['Ambush Trail','Face the expedition guards on the forest trail.','Clear the trail'],
    ['The Prisoner','Reach the cage and free the captive.','Free the prisoner'],
    ['Escape the Camp','Flee through tents, logs and collapsing walkways.','Escape the camp']
  ]},
  { title: 'THE FORGOTTEN RUINS', name: 'Ruins', missions: [
    ['Stone Gate','Solve the old mechanism and open the gate.','Open the stone gate'],
    ['Trap Corridor','Cross the ancient traps and falling floors.','Reach the inner chamber'],
    ['The Sunken Court','Swim through the submerged passage.','Reach the surface'],
    ['Guardian Chamber','Face the guardian and survive its attacks.','Defeat the guardian'],
    ['Rescue at the Falls','Rescue the lost explorer beside the waterfall.','Complete the rescue']
  ]},
  { title: 'HEART OF THE WILD', name: 'Heart', missions: [
    ['The Last Ascent','Climb and swing to the highest canopy.','Reach the summit'],
    ['Warpath','Combine stealth, combat and fast traversal.','Cross the warpath'],
    ['The Great Collapse','Escape the collapsing bridge and falling canopy.','Survive the collapse'],
    ['The Final Rescue','Fight through the last camp and complete the rescue.','Reach the rescue point'],
    ['Home Through the Canopy','Make the final journey through the wild.','Return home']
  ]}
];
let selectedChapter = 0;
let selectedMission = 0;
let missionActive = false;
let earnedStars = 0;
const unlockedMissions = new Set<string>(['0-0']);
const screens = Array.from(document.querySelectorAll<HTMLElement>('.screen'));
let currentScreenId = 'home-screen';
function showScreen(id: string) {
  currentScreenId = id;
  screens.forEach(screen => screen.classList.toggle('active', screen.id === id));
}
document.querySelectorAll<HTMLElement>('[data-screen]').forEach(button => {
  button.addEventListener('click', () => showScreen(button.dataset.screen!));
});
function renderMissions() {
  const chapter = chapters[selectedChapter];
  const list = document.querySelector<HTMLDivElement>('#mission-list')!;
  document.querySelector('#mission-chapter')!.textContent = 'CHAPTER ' + String(selectedChapter + 1).padStart(2,'0') + ' · ' + chapter.title;
  list.innerHTML = '';
  chapter.missions.forEach((mission, index) => {
    const key = selectedChapter + '-' + index;
    const unlocked = unlockedMissions.has(key);
    const card = document.createElement('button');
    card.className = 'mission-card' + (unlocked ? '' : ' locked');
    card.innerHTML = '<span class="number">' + String(index + 1).padStart(2,'0') + '</span><span><b>' + mission[0] + '</b><small>' + (unlocked ? 'PLAY MISSION  →' : 'LOCKED') + '</small></span>';
    card.disabled = !unlocked;
    card.addEventListener('click', () => {
      selectedMission = index;
      document.querySelector('#brief-title')!.textContent = mission[0];
      document.querySelector('#brief-chapter')!.textContent = chapter.title;
      document.querySelector('#brief-description')!.textContent = mission[1];
      document.querySelector('#brief-goal')!.textContent = mission[2];
      document.querySelector('#game-objective')!.textContent = mission[2].toUpperCase();
      showScreen('briefing-screen');
    });
    list.appendChild(card);
  });
}
document.querySelectorAll<HTMLButtonElement>('[data-chapter]').forEach(button => {
  button.addEventListener('click', () => {
    selectedChapter = Number(button.dataset.chapter);
    document.querySelectorAll('.region-node').forEach(node => node.classList.remove('selected'));
    button.classList.add('selected');
    document.querySelector('#region-kicker')!.textContent = 'CHAPTER ' + String(selectedChapter + 1).padStart(2,'0');
    document.querySelector('#region-title')!.textContent = chapters[selectedChapter].title;
  });
});
document.querySelector('#open-missions')?.addEventListener('click', () => { renderMissions(); showScreen('missions-screen'); });
function beginMission() {
  missionActive = true;
  player.position.set(0, 0, 5);
  velocity.set(0, 0, 0);
  swinging = false;
  showScreen('gameplay-screen');
  setStatus('');
}
document.querySelector('#start-mission')?.addEventListener('click', beginMission);
document.querySelector('#pause-game')?.addEventListener('click', () => { if (missionActive) showScreen('pause-screen'); });
document.querySelector('#resume-game')?.addEventListener('click', () => showScreen('gameplay-screen'));
document.querySelector('#restart-game')?.addEventListener('click', beginMission);
document.querySelector('#stop-game')?.addEventListener('click', () => {
  missionActive = false;
  earnedStars += 1;
  document.querySelectorAll('.star-total').forEach(el => el.innerHTML = '✦ <b>' + earnedStars + '</b> STARS');
  document.querySelectorAll('.game-stars').forEach(el => el.innerHTML = '✦ <b>' + earnedStars + '</b>');
  if (selectedMission < chapters[selectedChapter].missions.length - 1) unlockedMissions.add(selectedChapter + '-' + (selectedMission + 1));
  else if (selectedChapter < chapters.length - 1) unlockedMissions.add((selectedChapter + 1) + '-0');
  const continueButton = document.querySelector<HTMLButtonElement>('#results-continue');
  if (continueButton) continueButton.dataset.next = selectedMission < chapters[selectedChapter].missions.length - 1 ? 'missions-screen' : 'world-screen';
  document.querySelector('#result-title')!.textContent = chapters[selectedChapter].missions[selectedMission][0].toUpperCase();
  showScreen('results-screen');
});
document.querySelector('#power-action')?.addEventListener('click', () => {
  if (swinging) { swingSpeed = Math.min(17, swingSpeed + 3.5); }
  else { velocity.y = Math.max(velocity.y, 8.5); velocity.z -= 2.5; }
  setStatus('');
});
document.querySelectorAll<HTMLButtonElement>('[data-move]').forEach(button => {
  button.addEventListener('pointerdown', event => { event.preventDefault(); });
});

renderMissions();
document.querySelector('#results-continue')?.addEventListener('click', () => {
  const nextScreen = document.querySelector<HTMLButtonElement>('#results-continue')?.dataset.next;
  if (nextScreen === 'missions-screen') renderMissions();
  else if (nextScreen === 'world-screen') {
    selectedChapter = Math.min(selectedChapter + 1, chapters.length - 1);
    document.querySelector('#region-kicker')!.textContent = 'CHAPTER ' + String(selectedChapter + 1).padStart(2,'0');
    document.querySelector('#region-title')!.textContent = chapters[selectedChapter].title;
    document.querySelectorAll('.region-node').forEach((node, index) => node.classList.toggle('selected', index === selectedChapter));
  }
  showScreen(nextScreen || 'world-screen');
});
showScreen('home-screen');
setStatus('');
