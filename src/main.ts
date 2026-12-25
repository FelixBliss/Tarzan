import * as THREE from 'three';
import RAPIER from '@dimforge/rapier3d-compat';
import { AssetLibrary } from './assets/library';
import './style.css';

const root = document.querySelector<HTMLDivElement>('#game')!;
const statusEl = document.querySelector<HTMLDivElement>('#status');
const hintEl = document.querySelector<HTMLDivElement>('#hint');

const scene = new THREE.Scene();
const assets = new AssetLibrary();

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
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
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

const fernMat = material(0x276b38);
const grassMats = [material(0x376f32), material(0x56833b), material(0x244f2b)];
const mossMat = material(0x6b8738);
const barkMat = material(0x4b3020);
function addTree(x: number, z: number, scale = 1) {
  const glbTree = assets.instantiate('tree');
  if (glbTree) { glbTree.position.set(x, 0, z); glbTree.rotation.y = Math.random() * Math.PI * 2; glbTree.scale.multiplyScalar(scale); scene.add(glbTree); return; }
  const group = new THREE.Group(); group.position.set(x, 0, z);
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(.34*scale,.72*scale,10*scale,10), trunkMat);
  trunk.position.y=5*scale; trunk.castShadow=true; group.add(trunk);
  for(let b=0;b<5;b++){
    const branch=new THREE.Mesh(new THREE.CylinderGeometry(.09*scale,.2*scale,3.8*scale,7),barkMat);
    branch.position.set(Math.cos(b*1.25)*1.25*scale,(5.8+b*.55)*scale,Math.sin(b*1.25)*1.25*scale);
    branch.rotation.z=-.75+Math.sin(b)*.18; branch.rotation.y=b*1.25; group.add(branch);
  }
  for(let layer=0;layer<4;layer++){
    const radius=(2.5-layer*.25)*scale, y=(7.2+layer*1.1)*scale;
    for(let j=0;j<7;j++){
      const leaf=new THREE.Mesh(new THREE.IcosahedronGeometry(radius*(.65+Math.random()*.18),1),leafMats[(j+layer)%3]);
      leaf.scale.set(1.35,.58,1.05); leaf.position.set(Math.cos(j*Math.PI/3.5)*radius*.62,y+Math.sin(j*2.1)*.4*scale,Math.sin(j*Math.PI/3.5)*radius*.62);
      leaf.rotation.y=j*.7; leaf.castShadow=true; group.add(leaf);
    }
  }
  const roots=6;
  for(let r=0;r<roots;r++){const rootMesh=new THREE.Mesh(new THREE.CylinderGeometry(.05*scale,.28*scale,2.3*scale,6),barkMat);rootMesh.position.set(Math.cos(r*Math.PI/3)*.8*scale,.28*scale,Math.sin(r*Math.PI/3)*.8*scale);rootMesh.rotation.z=Math.cos(r*Math.PI/3)*.9;rootMesh.rotation.x=Math.sin(r*Math.PI/3)*.9;group.add(rootMesh);}
  scene.add(group);
}
function addFern(x:number,z:number,s=1){
 const glbFern = assets.instantiate('fern');
 if (glbFern) { glbFern.position.set(x, 0, z); glbFern.rotation.y = Math.random() * Math.PI * 2; glbFern.scale.multiplyScalar(s); scene.add(glbFern); return; }
 const fern=new THREE.Group(); fern.position.set(x,.04,z);
 for(let f=0;f<9;f++){const a=f*Math.PI*2/9, len=(1.1+Math.sin(f*3)*.25)*s;
  const stem=new THREE.Mesh(new THREE.CylinderGeometry(.018*s,.035*s,len,5),fernMat);stem.position.set(Math.cos(a)*len*.42,len*.34,Math.sin(a)*len*.42);stem.rotation.z=-Math.cos(a)*.65;stem.rotation.x=Math.sin(a)*.65;fern.add(stem);
  for(let k=1;k<=5;k++){const t=k/6;const leaflet=new THREE.Mesh(new THREE.ConeGeometry(.16*s*(1-t*.5),.52*s*(1-t*.45),5),grassMats[f%3]);leaflet.position.set(Math.cos(a)*len*t,.18*s+len*t*.55,Math.sin(a)*len*t);leaflet.rotation.z=-Math.cos(a)*.8;leaflet.rotation.x=Math.sin(a)*.8;fern.add(leaflet);}
 } scene.add(fern);
}
function addGroundCover(x:number,z:number){
 const patch=new THREE.Group();patch.position.set(x,0,z);
 for(let i=0;i<16;i++){const h=.25+Math.random()*.55;const blade=new THREE.Mesh(new THREE.ConeGeometry(.09,h,4),grassMats[i%3]);blade.position.set((Math.random()-.5)*1.8,h/2,(Math.random()-.5)*1.8);blade.rotation.z=(Math.random()-.5)*.35;patch.add(blade);}
 const moss=new THREE.Mesh(new THREE.SphereGeometry(.42,7,5),mossMat);moss.scale.set(1.8,.22,1.2);moss.position.y=.08;patch.add(moss);scene.add(patch);
}
function addModel(parent: THREE.Object3D, id: 'tree' | 'treeAlt' | 'palm' | 'fern' | 'monstera' | 'bamboo' | 'grass' | 'rock' | 'log' | 'stump' | 'vine' | 'liana' | 'vineSwag' | 'leopard', x: number, y: number, z: number, scale = 1, rotation = 0) {
  const object = assets.instantiate(id);
  if (!object) return null;
  object.position.set(x, y, z);
  object.rotation.y = rotation;
  object.scale.multiplyScalar(scale);
  parent.add(object);
  return object;
}

function buildForest() {
  // Keep a clear 5–6 m travel corridor. Trees form irregular banks rather than
  // a wall of props; low vegetation stays outside the running line.
  const treeRows = [
    { x: -8.5, z: 9 }, { x: 9.5, z: 7 },
    { x: -11, z: -1 }, { x: 7.5, z: -5 },
    { x: -7.5, z: -14 }, { x: 11, z: -17 },
    { x: -10, z: -26 }, { x: 8.5, z: -30 },
    { x: -8, z: -39 }, { x: 10.5, z: -43 },
    { x: -11, z: -52 }, { x: 7.5, z: -56 },
    { x: -8.5, z: -65 }, { x: 11, z: -69 },
    { x: -10.5, z: -78 }, { x: 8, z: -82 },
    { x: -8, z: -91 }, { x: 10, z: -95 }
  ];
  treeRows.forEach((point, index) => {
    const id = index % 5 === 0 ? 'palm' : index % 3 === 0 ? 'treeAlt' : 'tree';
    addModel(scene, id, point.x, 0, point.z, 0.82 + (index % 4) * 0.09, (index * 1.71) % (Math.PI * 2));
  });

  // Secondary canopy trees add depth behind the first row, not inside the trail.
  for (let i = 0; i < 10; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const z = 4 - i * 10;
    addModel(scene, i % 3 === 0 ? 'palm' : 'treeAlt', side * (15 + (i % 3)), 0, z - 3, 0.9, i * 0.83);
  }

  // Vegetation clusters are deliberately grouped at the path margins.
  for (let i = 0; i < 22; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const z = 7 - Math.floor(i / 2) * 8.2;
    const x = side * (4.4 + (i % 3) * 0.75);
    addModel(scene, i % 4 === 0 ? 'monstera' : i % 4 === 1 ? 'bamboo' : 'fern', x, 0, z, i % 4 === 1 ? 0.72 : 0.8, i * 1.23);
    if (i % 2 === 0) addModel(scene, 'grass', side * (5.5 + (i % 3) * 0.5), 0, z - 1.6, 0.9, i * 0.61);
  }

  // A few mossy rocks and stumps create natural landmarks without blocking the trail.
  addModel(scene, 'rock', -5.8, 0, -20, 0.9, 0.4);
  addModel(scene, 'rock', 6.2, 0, -46, 0.82, 1.1);
  addModel(scene, 'stump', -5.4, 0, -73, 0.9, 0.8);
}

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
const vineKnots: THREE.Mesh[] = [];
const missionCourse = new THREE.Group();
scene.add(missionCourse);
type HazardZone = { kind: 'log' | 'rock' | 'gap' | 'thorns' | 'branch-under' | 'branch-over'; x: number; z: number; width: number; depth: number };
const hazardZones: HazardZone[] = [];
const climbPoints: THREE.Vector3[] = [];
let physicsWorld: RAPIER.World | null = null;
let playerBody: RAPIER.RigidBody | null = null;
let swingAnchorBody: RAPIER.RigidBody | null = null;
let swingJoint: RAPIER.ImpulseJoint | null = null;
const courseBodies: RAPIER.RigidBody[] = [];
const PLAYER_BODY_OFFSET = 0.96;
let duckHeld = false;
const enemies: { group: THREE.Group; health: number }[] = [];
let combatTimer = 0;
let goalZ = -78;
let checkpointZ = 5;
let missionHits = 0;
let collisionCooldown = 0;
anchors.forEach(anchor => {
  const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints([anchor.clone().add(new THREE.Vector3(0, 5, 0)), anchor]), vineMat);
  scene.add(line); vines.push(line);
  const knot = new THREE.Mesh(new THREE.SphereGeometry(.17, 8, 8), material(0xc5a66b));
  knot.position.copy(anchor); scene.add(knot); vineKnots.push(knot);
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

const heroMixer = { current: null as THREE.AnimationMixer | null, actions: {} as Record<string, THREE.AnimationAction>, active: '' };
function attachHero() {
  const hero = assets.instantiate('hero');
  if (!hero) { setStatus('Placeholder hero in use. Add public/assets/models/hero.glb'); return; }
  body.visible = false;
  head.visible = false;
  hair.visible = false;
  player.add(hero);
  const mixer = new THREE.AnimationMixer(hero);
  heroMixer.current = mixer;
  for (const clip of assets.clips('hero')) heroMixer.actions[clip.name.toLowerCase()] = mixer.clipAction(clip);
  const names = Object.keys(heroMixer.actions);
  console.info('Hero clips:', names.join(', ') || 'none');
  const idleKey = names.find(name => name.includes('idle')) ?? names[0];
  if (idleKey) { heroMixer.actions[idleKey].play(); heroMixer.active = idleKey; }
}





const keys = new Set<string>();
const move = { forward: false, back: false, left: false, right: false };
const velocity = new THREE.Vector3();
let swinging = false;
let ropeLength = 0;
const anchor = new THREE.Vector3();
let activeVine = -1;
let yaw = 0;
let pitch = .15;
let pointerDown = false;
let lastPointer = new THREE.Vector2();
let lastTime = performance.now();

function setStatus(message: string) { if (statusEl) statusEl.textContent = message; }
function addCourseBox(x: number, y: number, z: number, hx: number, hy: number, hz: number) {
  if (!physicsWorld) return;
  const body = physicsWorld.createRigidBody(RAPIER.RigidBodyDesc.fixed().setTranslation(x, y, z));
  physicsWorld.createCollider(RAPIER.ColliderDesc.cuboid(hx, hy, hz).setFriction(0.85), body);
  courseBodies.push(body);
}
function clearSwingJoint() {
  if (physicsWorld && swingJoint) physicsWorld.removeImpulseJoint(swingJoint, true);
  if (physicsWorld && swingAnchorBody) physicsWorld.removeRigidBody(swingAnchorBody);
  swingJoint = null;
  swingAnchorBody = null;
}
function setHeroAnimation(state: string) {
  const mixer = heroMixer.current;
  if (!mixer || heroMixer.active === state) return;
  const aliases: Record<string, string[]> = { run: ['run', 'walk'], swing: ['swing', 'grab', 'idle'], jump: ['jump'], fall: ['fall'], punch: ['punch', 'attack'], idle: ['idle'] };
  const key = Object.keys(heroMixer.actions).find(name => (aliases[state] || [state]).some(alias => name.includes(alias)));
  if (!key) return;
  const next = heroMixer.actions[key];
  const previous = heroMixer.actions[heroMixer.active];
  next.reset().fadeIn(0.16).play();
  previous?.fadeOut(0.16);
  heroMixer.active = key;
}
function grabOrRelease() {
  if (swinging) {
    clearSwingJoint();
    if (playerBody) {
      const v = playerBody.linvel();
      playerBody.setLinvel({ x: v.x, y: v.y + 1.5, z: v.z }, true);
      velocity.set(v.x, v.y + 1.5, v.z);
    }
    swinging = false; activeVine = -1;
    setStatus('Released — momentum carried forward!');
    if (hintEl) hintEl.textContent = 'Move through the air and grab another vine';
    return;
  }
  const hand = player.position.clone().add(new THREE.Vector3(0, 1.3, 0));
  let best = -1, nearest = 8;
  anchors.forEach((a, i) => { const distance = hand.distanceTo(a); if (distance < nearest && a.y > player.position.y + 1.1) { nearest = distance; best = i; } });
  if (best < 0 || !physicsWorld || !playerBody) { setStatus('Move closer to a hanging vine to grab it'); return; }
  activeVine = best; anchor.copy(anchors[best]);
  const attachment = player.position.clone().add(new THREE.Vector3(0, 1.3, 0));
  ropeLength = Math.max(2.2, attachment.distanceTo(anchor));
  clearSwingJoint();
  swingAnchorBody = physicsWorld.createRigidBody(RAPIER.RigidBodyDesc.fixed().setTranslation(anchor.x, anchor.y, anchor.z));
  swingJoint = physicsWorld.createImpulseJoint(RAPIER.JointData.rope(ropeLength, { x: 0, y: 0, z: 0 }, { x: 0, y: 0.34, z: 0 }), swingAnchorBody, playerBody, true);
  swinging = true;
  setStatus('Vine caught — pump to build speed, then release!');
  if (hintEl) hintEl.textContent = 'Steer with movement controls; GRAB releases the vine';
}

function jump() {
  if (swinging) { grabOrRelease(); return; }
  if (player.position.y < .35) {
    if (playerBody) { const v = playerBody.linvel(); playerBody.setLinvel({ x: v.x, y: 7.4, z: v.z }, true); }
    else velocity.y = 7.4;
    setStatus('Jump!');
  }
}
function climb() {
  const point = climbPoints.find(p => p.distanceTo(player.position) < 3.8);
  if (!point || !playerBody) { setStatus('Move close to a climbable branch'); return; }
  const v = playerBody.linvel();
  playerBody.setLinvel({ x: THREE.MathUtils.clamp((point.x - player.position.x) * 2.2, -4, 4), y: Math.max(v.y, 6.2), z: v.z }, true);
  setStatus('Climbing onto the branch');
}
window.addEventListener('keydown', e => {
  keys.add(e.key.toLowerCase());
  if (e.key === ' ') jump();
  if (e.key.toLowerCase() === 'e') grabOrRelease();
});
window.addEventListener('keyup', e => keys.delete(e.key.toLowerCase()));
document.querySelector('#jump')?.addEventListener('pointerdown', e => { e.preventDefault(); jump(); });
document.querySelector('#grab')?.addEventListener('pointerdown', e => { e.preventDefault(); grabOrRelease(); });
document.querySelector('#climb')?.addEventListener('pointerdown', e => { e.preventDefault(); climb(); });
document.querySelector('#slide')?.addEventListener('pointerdown', e => { e.preventDefault(); duckHeld = true; });
for (const eventName of ['pointerup', 'pointercancel', 'lostpointercapture']) document.querySelector('#slide')?.addEventListener(eventName, () => { duckHeld = false; });
document.querySelectorAll<HTMLButtonElement>('[data-move]').forEach(button => {
  const direction = button.dataset.move as keyof typeof move;
  button.addEventListener('pointerdown', e => { e.preventDefault(); move[direction] = true; button.setPointerCapture(e.pointerId); });
  const release = () => { move[direction] = false; };
  button.addEventListener('pointerup', release);
  button.addEventListener('pointercancel', release);
  button.addEventListener('lostpointercapture', release);
});
let gestureStart = new THREE.Vector2();
renderer.domElement.addEventListener('pointerdown', e => { pointerDown=true; gestureStart.set(e.clientX,e.clientY); lastPointer.set(e.clientX,e.clientY); });
window.addEventListener('pointerup', e => {
 if(!pointerDown)return; pointerDown=false;
 const dx=e.clientX-gestureStart.x, dy=e.clientY-gestureStart.y;
 if(Math.max(Math.abs(dx),Math.abs(dy))<28)return;
 if(Math.abs(dx)>Math.abs(dy)){
   const strafe=THREE.MathUtils.clamp(dx/110,-1,1);
   if(playerBody && missionActive){const v=playerBody.linvel();playerBody.setLinvel({x:v.x+strafe*5.2,y:v.y,z:v.z},true);}
   yaw=THREE.MathUtils.clamp(yaw-strafe*.16,-.55,.55);
 } else if(dy<0){jump();}
 else {duckHeld=true; window.setTimeout(()=>duckHeld=false,650);}
});
window.addEventListener('pointermove', e => {
 if(!pointerDown)return;
 const dx=e.clientX-lastPointer.x;
 yaw=THREE.MathUtils.clamp(yaw-dx*.0018,-.65,.65);
 lastPointer.set(e.clientX,e.clientY);
});

function update(dt: number) {
  heroMixer.current?.update(dt);
  if (currentScreenId !== 'gameplay-screen' || !missionActive) {
    ground.visible = true;
    const target = player.position.clone().add(new THREE.Vector3(currentScreenId === 'home-screen' ? 2.4 : 0, 2, 0));
    const desired = target.clone().add(new THREE.Vector3(Math.sin(yaw) * 8, 4 + pitch * 5, Math.cos(yaw) * 8));
    camera.position.lerp(desired, 1 - Math.pow(.001, dt)); camera.lookAt(target); return;
  }
  ground.visible = true;
  const forward = new THREE.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw));
  const right = new THREE.Vector3(forward.z, 0, -forward.x);
  const input = new THREE.Vector3();
  input.add(forward); // mobile adventure auto-run; gestures steer the hero
  if (keys.has('s') || keys.has('arrowdown') || move.back) input.sub(forward);
  if (keys.has('a') || keys.has('arrowleft') || move.left) input.sub(right);
  if (keys.has('d') || keys.has('arrowright') || move.right) input.add(right);
  if (input.lengthSq() > 0) input.normalize();
  const crouching = duckHeld || keys.has('c');
  player.scale.y = crouching ? 0.72 : 1;
  if (physicsWorld && playerBody) {
    if (swinging && swingJoint) {
      if (input.lengthSq() > 0) playerBody.applyImpulse({ x: input.x * dt * 11, y: 0, z: input.z * dt * 11 }, true);
    } else {
      const v = playerBody.linvel();
      const damping = input.lengthSq() > 0 ? 1 : .82;
      playerBody.setLinvel({ x: input.x * 7.2 + v.x * (1 - damping), y: v.y, z: input.z * 7.2 + v.z * (1 - damping) }, true);
    }
    physicsWorld.timestep = dt; physicsWorld.step();
    const p = playerBody.translation(); player.position.set(p.x, p.y - PLAYER_BODY_OFFSET, p.z);
    const v = playerBody.linvel(); velocity.set(v.x, v.y, v.z);
    if (swinging && activeVine >= 0) { vines[activeVine].geometry.setFromPoints([anchor.clone(), player.position.clone().add(new THREE.Vector3(0, 1.3, 0))]); }
  } else {
    velocity.x = input.x * 7.2; velocity.z = input.z * 7.2; velocity.y -= 18 * dt;
    player.position.addScaledVector(velocity, dt);
    if (player.position.y < 0) { player.position.y = 0; velocity.y = 0; }
  }
  if (input.lengthSq() > .05 && !swinging) player.rotation.y = Math.atan2(input.x, input.z);
  collisionCooldown = Math.max(0, collisionCooldown - dt); combatTimer = Math.max(0, combatTimer - dt);
  if (player.position.z < -30) checkpointZ = -30;
  if (player.position.z < -60) checkpointZ = -60;
  for (const enemy of enemies) {
    const distance = enemy.group.position.distanceTo(player.position);
    if (distance < 9) { enemy.group.position.x = THREE.MathUtils.damp(enemy.group.position.x, player.position.x, 1.5, dt); enemy.group.position.z = THREE.MathUtils.damp(enemy.group.position.z, player.position.z - 1.8, 1.2, dt); }
    if (distance < 1.2 && collisionCooldown === 0) {
      missionHits++; collisionCooldown = 1.1; player.position.set(0, 0, checkpointZ);
      swinging = false; activeVine = -1; clearSwingJoint();
      if (playerBody) { playerBody.setTranslation({ x: 0, y: PLAYER_BODY_OFFSET, z: checkpointZ }, true); playerBody.setLinvel({ x: 0, y: 0, z: 0 }, true); }
      setStatus('Guard strike — return to the checkpoint');
    }
  }
  if (collisionCooldown === 0) {
    const hit = hazardZones.find(zone => {
      const dx = Math.abs(player.position.x - zone.x), dz = Math.abs(player.position.z - zone.z);
      if (zone.kind === 'gap') return dx < zone.width * .5 && dz < zone.depth * .5 && player.position.y < .85;
      if (zone.kind === 'log' || zone.kind === 'branch-over') return dx < zone.width * .5 && dz < .8 && player.position.y < 1.55;
      if (zone.kind === 'branch-under') return !crouching && dx < zone.width * .5 && dz < zone.depth * .5 && player.position.y < 2.1;
      if (zone.kind === 'rock') return dx < zone.width * .5 && dz < zone.depth * .5 && player.position.y < 1.35;
      return dx < zone.width * .5 && dz < zone.depth * .5 && player.position.y < 1.25;
    });
    if (hit) {
      missionHits++; collisionCooldown = 1.1; player.position.set(0, 0, checkpointZ);
      if (playerBody) { playerBody.setTranslation({ x: 0, y: PLAYER_BODY_OFFSET, z: checkpointZ }, true); playerBody.setLinvel({ x: 0, y: 0, z: 0 }, true); }
      velocity.set(0, 0, 0); swinging = false; activeVine = -1; clearSwingJoint();
      setStatus(hit.kind === 'branch-under' ? 'Duck beneath low branches' : 'Obstacle hit — back to the trail checkpoint');
    }
  }
  if (player.position.y < -5) {
    missionHits++; player.position.set(0, 0, checkpointZ);
    if (playerBody) { playerBody.setTranslation({ x: 0, y: PLAYER_BODY_OFFSET, z: checkpointZ }, true); playerBody.setLinvel({ x: 0, y: 0, z: 0 }, true); }
  }
  const remaining = Math.max(0, Math.ceil(Math.abs(player.position.z - goalZ)));
  const objective = document.querySelector('#game-objective');
  if (objective) objective.textContent = remaining > 0 ? 'REACH THE GOAL · ' + remaining + ' M' : 'GOAL REACHED';
  if (player.position.z <= goalZ) completeMission();
  const moving = input.lengthSq() > .05 && !swinging;
  setHeroAnimation(combatTimer > 0 ? 'punch' : swinging ? 'swing' : player.position.y > .45 ? (velocity.y > 0 ? 'jump' : 'fall') : moving ? 'run' : 'idle');
  const target = player.position.clone().add(new THREE.Vector3(0, 2, 0));
  const desired = target.clone().add(new THREE.Vector3(Math.sin(yaw) * 8, 4 + pitch * 5, Math.cos(yaw) * 8));
  camera.position.lerp(desired, 1 - Math.pow(.001, dt)); camera.lookAt(target);
}

async function initializePhysics() {
  await RAPIER.init();
  physicsWorld = new RAPIER.World({ x: 0, y: -18, z: 0 });
  physicsWorld.timestep = 1 / 60;
  const floorBody = physicsWorld.createRigidBody(RAPIER.RigidBodyDesc.fixed().setTranslation(0, -0.5, 0));
  physicsWorld.createCollider(RAPIER.ColliderDesc.cuboid(150, .5, 150), floorBody);
  playerBody = physicsWorld.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(0, PLAYER_BODY_OFFSET, 5).setLinearDamping(.18).setAngularDamping(1).setCcdEnabled(true).lockRotations());
  physicsWorld.createCollider(RAPIER.ColliderDesc.capsule(.58, .36).setFriction(.8).setRestitution(0), playerBody);
}
function animate(now: number) {
  requestAnimationFrame(animate);
  const dt = Math.min((now - lastTime) / 1000, .033); lastTime = now;
  update(dt); renderer.render(scene, camera);
}
async function boot() {
  await assets.loadAll();
  if (assets.missing.length) console.info('Using placeholders for:', assets.missing.join(', '));
  await assets.loadEnvironment(renderer, scene);
  buildForest();
  attachHero();
  await initializePhysics().catch(() => setStatus('Physics fallback active'));
  requestAnimationFrame(animate);
}
void boot();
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
let missionReward = 0;
const unlockedMissions = new Set<string>(['0-0']);
function rebuildVineRoute() {
  for (const line of vines) { scene.remove(line); line.geometry.dispose(); }
  for (const knot of vineKnots) { scene.remove(knot); knot.geometry.dispose(); }
  vines.length = 0; vineKnots.length = 0;
  const route = Array.from({ length: 7 }, (_, i) => new THREE.Vector3([0, -2.2, 2.1, -1.8, 1.7, -1.4, 0][i], 5.8 + (i % 3) * .55, -1 - i * 12));
  anchors.splice(0, anchors.length, ...route);
  anchors.forEach(anchorPoint => {
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints([anchorPoint.clone().add(new THREE.Vector3(0, 5.5, 0)), anchorPoint]), vineMat);
    scene.add(line); vines.push(line);
    const knot = new THREE.Mesh(new THREE.SphereGeometry(.18, 8, 8), material(0xc5a66b));
    knot.position.copy(anchorPoint); scene.add(knot); vineKnots.push(knot);
  });
}
function buildMissionCourse() {
  rebuildVineRoute();
  if (physicsWorld) { for (const body of courseBodies) physicsWorld.removeRigidBody(body); }
  courseBodies.length = 0;
  climbPoints.length = 0;
  clearSwingJoint();
  missionCourse.traverse(object => {
    if (object instanceof THREE.Mesh) {
      object.geometry.dispose();
      const materials = Array.isArray(object.material) ? object.material : [object.material];
      materials.forEach(item => item.dispose());
    }
  });
  missionCourse.clear();
  hazardZones.length = 0;
  enemies.length = 0;
  goalZ = -78;
  checkpointZ = 5;

  // One continuous, gently winding forest trail. It is a ground-level path,
  // not a sequence of floating rectangular platforms.
  const trailShape = new THREE.Shape();
  trailShape.moveTo(-2.55, -5);
  trailShape.lineTo(2.55, -5);
  trailShape.lineTo(2.35, 5);
  trailShape.lineTo(2.05, 15);
  trailShape.lineTo(2.55, 25);
  trailShape.lineTo(1.95, 35);
  trailShape.lineTo(2.4, 45);
  trailShape.lineTo(1.85, 55);
  trailShape.lineTo(2.35, 65);
  trailShape.lineTo(1.95, 75);
  trailShape.lineTo(2.65, 84);
  trailShape.lineTo(-2.65, 84);
  trailShape.lineTo(-2.05, 75);
  trailShape.lineTo(-2.4, 65);
  trailShape.lineTo(-1.85, 55);
  trailShape.lineTo(-2.4, 45);
  trailShape.lineTo(-1.95, 35);
  trailShape.lineTo(-2.55, 25);
  trailShape.lineTo(-2.05, 15);
  trailShape.lineTo(-2.35, 5);
  trailShape.closePath();
  const trail = new THREE.Mesh(
    new THREE.ShapeGeometry(trailShape, 12),
    new THREE.MeshStandardMaterial({ color: 0x765638, roughness: 1, side: THREE.DoubleSide })
  );
  trail.rotation.x = -Math.PI / 2;
  trail.position.set(0, 0.018, 0);
  trail.receiveShadow = true;
  missionCourse.add(trail);

  // Small edge growth makes the path readable while keeping its centre open.
  for (let i = 0; i < 18; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const z = -4 - Math.floor(i / 2) * 8.1;
    addModel(missionCourse, i % 3 === 0 ? 'monstera' : 'fern', side * (2.9 + (i % 3) * 0.25), 0, z, 0.65, i * 0.9);
  }

  const addLogHazard = (z: number, kind: 'log' | 'branch-under' | 'branch-over', y: number, x = 0) => {
    const log = addModel(missionCourse, 'log', x, y, z, 1, Math.PI / 2);
    if (log) {
      const bounds = new THREE.Box3().setFromObject(log);
      const size = bounds.getSize(new THREE.Vector3());
      if (size.z > size.x) log.rotation.y += Math.PI / 2;
    }
    hazardZones.push({ kind, x, z, width: 4.2, depth: 1.5 });
  };

  // Obstacle rhythm follows the reference layout: clear approach, one obstacle,
  // recovery space, then the next challenge. Models are real GLBs, not primitives.
  addLogHazard(-12, 'log', 0.05);
  addModel(missionCourse, 'rock', -1.35, 0, -23, 0.9, 0.3);
  hazardZones.push({ kind: 'rock', x: -1.35, z: -23, width: 1.8, depth: 1.8 });

  addLogHazard(-34, 'branch-under', 1.85);
  addLogHazard(-45, 'log', 0.05, 0.55);
  addModel(missionCourse, 'rock', 1.35, 0, -56, 0.9, 1.2);
  hazardZones.push({ kind: 'rock', x: 1.35, z: -56, width: 1.8, depth: 1.8 });

  // A shallow stream crossing is indicated by a water surface and natural logs.
  const water = new THREE.Mesh(
    new THREE.PlaneGeometry(7.2, 5.8),
    new THREE.MeshStandardMaterial({ color: 0x286b70, roughness: 0.28, metalness: 0.12, transparent: true, opacity: 0.88 })
  );
  water.rotation.x = -Math.PI / 2;
  water.position.set(0, 0.025, -67);
  missionCourse.add(water);
  addLogHazard(-67, 'log', 0.16, -0.55);
  hazardZones.push({ kind: 'gap', x: 0, z: -67, width: 3.5, depth: 4.6 });

  // Real liana models dress the swing route; the physics anchors remain the
  // interactive points used by the movement system.
  anchors.forEach((point, index) => {
    const vineModel = addModel(missionCourse, index % 2 ? 'liana' : 'vine', point.x, point.y, point.z, 1, Math.PI);
    if (vineModel) vineModel.rotation.z = Math.PI;
  });

  // Low natural log steps provide climb opportunities without box platforms.
  for (let i = 0; i < 3; i++) {
    const z = -18 - i * 20;
    const x = i % 2 ? 1.65 : -1.65;
    const climbLog = addModel(missionCourse, 'log', x, 0.35, z, 0.9, Math.PI / 2);
    if (climbLog) climbLog.rotation.z = i % 2 ? -0.22 : 0.22;
    climbPoints.push(new THREE.Vector3(x, 0.6, z));
  }

  // Use a natural landmark at the finish rather than a primitive arch.
  addModel(missionCourse, 'stump', 0, 0, goalZ, 1.35, 0.25);

  const environmentColors = [0x31533a, 0x28513a, 0x245c67, 0x55452f, 0x3d4638, 0x34533a];
  const environmentColor = environmentColors[selectedChapter];
  scene.background = new THREE.Color(environmentColor);
  scene.fog = new THREE.FogExp2(environmentColor, selectedChapter === 4 ? 0.022 : 0.009);
}
function completeMission() {
  if (!missionActive) return;
  missionActive = false;
  missionReward = Math.max(1, 3 - missionHits);
  earnedStars += missionReward;
  document.querySelectorAll('.star-total').forEach(el => el.innerHTML = '✦ <b>' + earnedStars + '</b> STARS');
  document.querySelectorAll('.game-stars').forEach(el => el.innerHTML = '✦ <b>' + earnedStars + '</b>');
  document.querySelector('#result-title')!.textContent = chapters[selectedChapter].missions[selectedMission][0].toUpperCase();
  const resultStars = document.querySelector('.result-stars');
  if (resultStars) resultStars.textContent = '✦ '.repeat(missionReward).trim();
  if (selectedMission < chapters[selectedChapter].missions.length - 1) unlockedMissions.add(selectedChapter + '-' + (selectedMission + 1));
  else if (selectedChapter < chapters.length - 1) unlockedMissions.add((selectedChapter + 1) + '-0');
  const continueButton = document.querySelector<HTMLButtonElement>('#results-continue');
  if (continueButton) continueButton.dataset.next = selectedMission < chapters[selectedChapter].missions.length - 1 ? 'missions-screen' : 'world-screen';
  showScreen('results-screen');
}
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
  buildMissionCourse();
  missionActive = true;
  missionHits = 0;
  missionReward = 0;
  player.position.set(0, 0, 5);
  velocity.set(0, 0, 0);
  if (playerBody) { playerBody.setTranslation({ x: 0, y: PLAYER_BODY_OFFSET, z: 5 }, true); playerBody.setLinvel({ x: 0, y: 0, z: 0 }, true); }
  swinging = false;
  activeVine = -1;
  showScreen('gameplay-screen');
  const objective = document.querySelector('#game-objective');
  if (objective) objective.textContent = chapters[selectedChapter].missions[selectedMission][2].toUpperCase();
  const chapterLabel = document.querySelector('.mission-label span');
  if (chapterLabel) chapterLabel.textContent = chapters[selectedChapter].title;
  setStatus('');
}
document.querySelector('#start-mission')?.addEventListener('click', beginMission);
document.querySelector('#pause-game')?.addEventListener('click', () => { if (missionActive) showScreen('pause-screen'); });
document.querySelector('#resume-game')?.addEventListener('click', () => showScreen('gameplay-screen'));
document.querySelector('#restart-game')?.addEventListener('click', beginMission);
document.querySelector('#exit-world')?.addEventListener('click', () => {
  missionActive = false; swinging = false; clearSwingJoint(); showScreen('world-screen');
});
document.querySelector('#power-action')?.addEventListener('click', () => {
  const target = enemies.find(enemy => enemy.group.position.distanceTo(player.position) < 3.2);
  if (target) {
    target.health -= 1;
    combatTimer = 0.45;
    setHeroAnimation('punch');
    if (target.health <= 0) {
      missionCourse.remove(target.group);
      enemies.splice(enemies.indexOf(target), 1);
      setStatus('Guard defeated');
    } else setStatus('Hit landed — strike again');
  } else if (swinging) {
    if (playerBody) playerBody.applyImpulse({ x: 0, y: 0.8, z: -2.8 }, true);
    setStatus('Power swing');
  } else {
    if (playerBody) { const v = playerBody.linvel(); playerBody.setLinvel({ x: v.x, y: Math.max(v.y, 8.5), z: v.z - 2.5 }, true); }
    else { velocity.y = Math.max(velocity.y, 8.5); velocity.z -= 2.5; }
    setStatus('Power leap');
  }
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
