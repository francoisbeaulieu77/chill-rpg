import * as THREE from 'three';
import { places } from './places-s1.js';
import { buildScenery, cityFootprints } from './scenery-s1.js';
import { createCharacterModel } from './characters-3d.js';
import { createScenario } from './scenario.js';
import { PixelPost } from './post.js';
import { createDioramaOrbit } from './orbit.js';

const canvas = document.querySelector('#stage');
const status = document.querySelector('#clue');
const clues = {
  clock: '19 h pile. Les trois disparitions ont eu lieu à cette heure.',
  drawing: 'Élodie a dessiné une grande silhouette, un sac, six enfants et une porte noire.',
  bag: 'Du sable noir s’échappe du sac. La piste mène à la porte du pensionnat.',
};
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas });
} catch (error) {
  status.textContent = 'La maquette 3D requiert WebGL 2.';
  throw error;
}
const scene = new THREE.Scene();
const backdrop = document.createElement('canvas');
backdrop.width = 512;
backdrop.height = 512;
const paint = backdrop.getContext('2d');
const sky = paint.createRadialGradient(248, 178, 26, 248, 235, 340);
sky.addColorStop(0, '#344658');
sky.addColorStop(0.57, '#222f40');
sky.addColorStop(1, '#141b26');
paint.fillStyle = sky;
paint.fillRect(0, 0, 512, 512);
scene.background = new THREE.CanvasTexture(backdrop);
scene.background.colorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
scene.add(new THREE.HemisphereLight(0xbacfff, 0x66544d, 1.53));
const moon = new THREE.DirectionalLight(0xc5dcff, 2.2);
moon.position.set(-5, 10, 4);
moon.castShadow = true;
Object.assign(moon.shadow.camera, { left: -9, right: 9, top: 8, bottom: -8, near: 0.5, far: 25 });
moon.shadow.mapSize.set(1024, 1024);
moon.shadow.normalBias = 0.035;
moon.shadow.bias = -0.00025;
scene.add(moon);
const rim = new THREE.DirectionalLight(0x8aa9d8, 0.65);
rim.position.set(5, 3, -6);
scene.add(rim);
const camera = new THREE.PerspectiveCamera(33, 1, 0.1, 70);
camera.position.set(13, 10, 18);
const post = new PixelPost(renderer, 1440);
post.uniforms.uDither.value = 0.32;

const materials = new Map();
function mesh(geometry, color, x, y, z, parent = scene) {
  if (!materials.has(color)) materials.set(color, new THREE.MeshStandardMaterial({ color, roughness: 0.88 }));
  const part = new THREE.Mesh(geometry, materials.get(color));
  part.position.set(x, y, z);
  part.castShadow = true;
  part.receiveShadow = true;
  parent.add(part);
  return part;
}
const box = (w, h, d, color, x, y, z, parent) => mesh(new THREE.BoxGeometry(w, h, d), color, x, y, z, parent);
const ball = (r, color, x, y, z, parent) => mesh(new THREE.IcosahedronGeometry(r, 0), color, x, y, z, parent);
const cone = (r, h, color, x, y, z, parent) => mesh(new THREE.ConeGeometry(r, h, 7), color, x, y, z, parent);
const ground = 0.15;
box(13, 0.78, 9.4, 0x302b2d, 0, -0.39, 0);
box(13, 0.15, 9.4, 0xa6b0ae, 0, 0.075, 0);
box(12.84, 0.14, 9.24, 0x46434a, 0, -0.82, 0);
for (let i = 0; i < 11; i++) {
  const z = 0.71 + i * 0.36;
  const offset = i % 2 ? 0.13 : -0.13;
  for (const x of [-0.58, 0, 0.58]) {
    box(0.54, 0.037, 0.31, (i + Math.round(x * 2)) % 3 ? 0x64616a : 0x7c7777, x + offset, ground, z);
  }
}
box(8, 3.4, 2.48, 0x64554c, 0, 1.85, -2.58);
for (const x of [-2.32, 2.32]) box(3.36, 3.4, 1.32, 0x64554c, x, 1.85, -0.68);
box(1.28, 1.33, 1.32, 0x64554c, 0, 2.885, -0.68);
box(1.27, 1.7, 0.045, 0x241f27, 0, 1.32, -1.31);
box(8.17, 0.38, 3.95, 0x333741, 0, 0.34, -1.92);
for (const x of [-3.94, 3.94]) {
  for (let i = 0; i < 9; i++) {
    box(0.27 + i % 2 * 0.13, 0.22, 0.13, i % 2 ? 0x867268 : 0x74655d, x, 0.62 + i * 0.33, 0.02);
  }
}
box(8.27, 0.12, 0.16, 0x81756b, 0, 3.44, 0.01);
for (const x of [-2.42, 2.42]) box(3.31, 0.075, 0.14, 0x81756b, x, 1.91, 0.02);
for (let course = 0; course < 8; course++) {
  const y = 0.65 + course * 0.36;
  if (y < 2.22) {
    for (const x of [-2.33, 2.33]) box(3.35, 0.032, 0.025, 0x473e3c, x, y, -0.01);
  } else {
    box(8.03, 0.032, 0.025, 0x473e3c, 0, y, -0.01);
  }
  box(0.025, 0.032, 3.8, 0x473e3c, 4.01, y, -1.92);
}
for (const side of [-1, 1]) {
  const roof = box(8.65, 0.22, 2.75, 0x252733, 0, 4.22, -1.92 + side * 1.16);
  roof.rotation.x = side * 0.51;
  for (let row = 0; row < 5; row++) {
    const localZ = (row - 2) * 0.48;
    box(8.58, 0.038, 0.045, 0x465060, 0, 0.121, localZ, roof);
    for (let tile = 0; tile < 12; tile++) {
      const x = -3.96 + tile * 0.69 + (row % 2 ? 0.23 : 0);
      const color = (tile + row * 3) % 5 < 2 ? 0x778997 : 0x546275;
      box(0.64, 0.042, 0.43, color, x, 0.126, localZ + 0.21, roof);
    }
  }
}
box(8.71, 0.14, 0.22, 0x6a7988, 0, 5.02, -1.92);
for (const x of [-4.01, 4.01]) {
  const gable = new THREE.Shape();
  gable.moveTo(-2.05, 0);
  gable.lineTo(2.05, 0);
  gable.lineTo(0, 1.24);
  gable.closePath();
  const panel = mesh(new THREE.ShapeGeometry(gable), 0x554944, x, 3.51, -1.92);
  panel.rotation.y = Math.sign(x) * Math.PI / 2;
}
box(0.64, 1.5, 0.66, 0x534440, -2.55, 4.48, -2.7);
box(0.79, 0.15, 0.77, 0x36333a, -2.55, 5.26, -2.7);
function windowAt(x, y, lit) {
  box(0.93, 1.05, 0.1, 0x29262b, x, y, 0.035);
  const pane = box(0.76, 0.86, 0.07, lit ? 0xd8883c : 0x252d3a, x, y, 0.095);
  if (lit) pane.material = new THREE.MeshStandardMaterial({ color: 0xf2a454, emissive: 0xbf5e22, emissiveIntensity: 0.82 });
  box(0.06, 0.91, 0.05, 0x393236, x, y, 0.15);
  box(0.81, 0.06, 0.05, 0x393236, x, y, 0.15);
  box(1.02, 0.09, 0.22, 0x9c9386, x, y - 0.53, 0.1);
  box(1.07, 0.12, 0.17, 0x918177, x, y + 0.53, 0.06);
  if (!lit && x > 2) {
    box(0.84, 0.095, 0.065, 0x554238, x, y - 0.13, 0.2).rotation.z = 0.29;
  }
}
for (const x of [-3, -1.6, 1.6, 3]) {
  windowAt(x, 1.22, x === -1.6);
  windowAt(x, 2.7, false);
}
for (let i = 0; i < 3; i++) box(1.65, 0.09, 0.36, 0x615c60, 0, 0.19 + i * 0.07, 0.76 - i * 0.18);

const picks = [];
function groupAt(x, y, z, clue) {
  const group = new THREE.Group();
  group.position.set(x, y, z);
  group.userData.clue = clue;
  scene.add(group);
  if (clue) picks.push(group);
  return group;
}
const entrance = groupAt(0, ground, 0.15, 'door');
for (const x of [-0.73, 0.73]) box(0.18, 2.05, 0.28, 0x988477, x, 1.09, -0.05, entrance);
box(2.03, 0.18, 0.34, 0x8c7970, 0, 2.14, 0, entrance);
const hinge = new THREE.Group();
hinge.position.set(-0.61, 0.29, 0);
entrance.add(hinge);
box(1.22, 1.77, 0.13, 0x261e24, 0.61, 0.885, 0, hinge);
for (let i = 0; i < 6; i++) {
  box(0.014, 1.64, 0.013, 0x443438, 0.14 + i * 0.18, 0.88, 0.073, hinge);
}
ball(0.058, 0xde9a50, 1.07, 0.86, 0.12, hinge);
let doorOpen = false;
const clock = groupAt(0, 2.78, 0.12, 'clock');
function dial(radius, depth, color, z) {
  const disk = mesh(new THREE.CylinderGeometry(radius, radius, depth, 18), color, 0, 0, z, clock);
  disk.rotation.x = Math.PI / 2;
}
dial(0.43, 0.16, 0x302c2d, 0.02);
dial(0.34, 0.045, 0xe7c796, 0.11);
box(0.035, 0.25, 0.022, 0x201e21, 0, 0.12, 0.147, clock);
box(0.035, 0.215, 0.022, 0x201e21, -0.05, -0.08, 0.151, clock).rotation.z = -0.52;

const drawing = groupAt(-1.68, 0.15, 2.52, 'drawing');
for (const x of [-0.41, 0.41]) box(0.13, 0.67, 0.17, 0x50413a, x, 0.33, 0, drawing);
box(1.04, 0.13, 0.67, 0x685142, 0, 0.67, 0, drawing);
box(0.69, 0.023, 0.49, 0xf1d5a0, 0, 0.749, 0, drawing).rotation.y = -0.09;
box(0.1, 0.018, 0.23, 0x352834, -0.11, 0.769, -0.07, drawing);
box(0.09, 0.018, 0.11, 0x30262d, 0.15, 0.769, -0.08, drawing);
for (let i = 0; i < 6; i++) ball(0.025, 0xa0443d, -0.23 + i * 0.085, 0.77, 0.13, drawing);

const bag = groupAt(1.27, 0.15, 1.14, 'bag');
ball(0.47, 0x77604f, 0, 0.35, 0, bag).scale.set(0.94, 1.05, 0.83);
cone(0.23, 0.23, 0x8d735b, 0.04, 0.79, 0, bag).rotation.z = 0.2;
const tie = mesh(new THREE.TorusGeometry(0.135, 0.019, 5, 12), 0x3b2924, 0.04, 0.685, 0, bag);
tie.rotation.x = Math.PI / 2;
for (let i = 0; i < 17; i++) {
  ball(0.047, 0x23202b, -0.25 + Math.cos(i * 2.4) * 0.25, 0.015, 0.27 + i * 0.035, bag).scale.y = 0.25;
}

function pine(x, z, size) {
  const tree = groupAt(x, ground, z);
  tree.scale.setScalar(size);
  box(0.24, 1.4, 0.24, 0x504038, 0, 0.7, 0, tree);
  for (let i = 0; i < 4; i++) {
    const radius = 0.88 - i * 0.158;
    cone(radius, 1.27, i % 2 ? 0x324d48 : 0x273d3c, 0, 1.14 + i * 0.45, 0, tree);
    cone(radius * 0.7, 0.93, 0x83959a, 0, 1.36 + i * 0.45, 0, tree);
  }
}
const trees = [[-5.4,-3.6,1.1], [-5.6,-1.5,0.83], [-5.6,1.8,1], [5.45,-3.6,1.15], [5.6,-1.45,0.75], [5.05,2.55,0.93]];
for (const [x, z, size] of trees) pine(x, z, size);
for (const side of [-1, 1]) {
  for (let i = 0; i < 6; i++) {
    box(0.13, 0.74, 0.14, 0x554641, side * (2.18 + i * 0.61), 0.47, 3.89);
  }
  for (const y of [0.38, 0.66]) box(3.23, 0.10, 0.13, 0x706057, side * 3.71, y, 3.89);
}
for (let i = 0; i < 30; i++) {
  const x = 1.24 + (i * 1.618) % 4.86;
  const z = 0.25 + (i * 1.271) % 3.35;
  const drift = ball(0.16 + i % 5 * 0.036, i % 3 ? 0xbec9ca : 0x929faa, i % 2 ? x : -x, ground, z);
  drift.scale.set(1.45, 0.23, 1);
}

const stranger = groupAt(3.45, ground, 0.7);
const coat = cone(0.39, 1.33, 0x23232b, 0, 0.84, 0, stranger);
coat.rotation.z = Math.PI;
box(0.46, 0.67, 0.31, 0x252530, 0, 1.52, 0, stranger);
ball(0.24, 0x201d25, 0, 1.98, 0, stranger).scale.y = 1.25;
box(0.52, 0.065, 0.48, 0x191923, 0, 1.98, 0, stranger);
for (const side of [-1, 1]) {
  box(0.16, 0.39, 0.2, 0x25232c, 0.17 * side, 0.2, 0, stranger);
  box(0.15, 0.87, 0.18, 0x262630, 0.28 * side, 1.35, 0, stranger).rotation.z = side * 0.12;
}
const lanternHousing = groupAt(-0.98, 1.71, 0.32);
const flame = box(0.16, 0.24, 0.14, 0xe6a454, 0, 0, 0, lanternHousing);
flame.material = new THREE.MeshBasicMaterial({ color: 0xffc27c });
for (const y of [-0.14, 0.14]) box(0.23, 0.055, 0.21, 0x392e2b, 0, y, 0, lanternHousing);
for (const x of [-0.085, 0.085]) box(0.027, 0.25, 0.027, 0x392e2b, x, 0, 0.077, lanternHousing);
const lantern = new THREE.PointLight(0xffa358, 23, 5);
lantern.position.set(-0.98, 1.71, 0.59);
scene.add(lantern);

const adultHeight = 1.43;
const shadowGeometry = new THREE.CircleGeometry(0.30, 20);
const shadowMaterial = new THREE.MeshBasicMaterial({ color: 0x222d3a, transparent: true, opacity: 0.42, depthWrite: false });

function preserveArtwork(material) {
  // Tag artwork after the alpha test so it keeps ordinary depth occlusion.
  material.onBeforeCompile = shader => {
    shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>',
      '#include <opaque_fragment>\n gl_FragColor.a = 0.5;');
  };
  return material;
}

function makeAgent(x, z, name) {
  const root = groupAt(x, ground + 0.021, z);
  const character = createCharacterModel(name);
  root.add(character.model);
  const shadow = new THREE.Mesh(shadowGeometry, shadowMaterial);
  shadow.rotation.x = -Math.PI / 2;
  shadow.scale.y = 0.70;
  shadow.raycast = () => {};
  root.add(shadow);
  return { root, character, heading: 0.48, stride: 0 };
}

const agents = [
  makeAgent(-0.62, 3.48, 'lucie'),
  makeAgent(0.53, 3.52, 'yvon'),
  makeAgent(-2.28, 3.31, 'dominique'),
  makeAgent(2.12, 3.25, 'patrice'),
];
const armandModel = createCharacterModel('armand');
const marker = new THREE.Mesh(new THREE.RingGeometry(0.31, 0.38, 24),
  new THREE.MeshBasicMaterial({ color: 0xf3c375 }));
marker.rotation.x = -Math.PI / 2;
scene.add(marker);
const agentButtons = [...document.querySelectorAll('[data-agent]')];
let activeAgent = 0;
let destination = null;
const formations = {
  file: [],
  box: [[0, 1], [-1, 0], [-1, 1]],
  diamond: [[-0.88, -0.88], [-0.88, 0.88], [-1.76, 0]],
};
let formation = 'file';
const trail = [];
const formationButtons = [...document.querySelectorAll('[data-formation]')];
function resetTrail() {
  trail.length = 0;
  for (const agent of agents) {
    agent.followPath = [];
    agent.repath = 0;
  }
}
for (const button of formationButtons) button.addEventListener('click', () => {
  formation = button.dataset.formation;
  for (const option of formationButtons) option.setAttribute('aria-pressed', String(option === button));
  for (const agent of agents) {
    agent.followPath = [];
    agent.repath = 0;
  }
});
function selectAgent(index) {
  if (index !== activeAgent) {
    destination = null;
    resetTrail();
  }
  activeAgent = index;
  for (const [i, button] of agentButtons.entries()) button.setAttribute('aria-pressed', String(i === index));
}
for (const [i, button] of agentButtons.entries()) button.addEventListener('click', () => selectAgent(i));

const obstacles = [
  [-4.42, 4.42, -4.14, 0.32],
  [-1.10, 1.10, 0.32, 1.11],
  [-2.4, -0.96, 1.95, 3.08],
  [0.66, 1.88, 0.58, 1.78],
  [2.93, 3.97, 0.18, 1.22],
  [-5.62, -1.9, 3.59, 4.15],
  [1.9, 5.62, 3.59, 4.15],
];
function canWalk(x, z) {
  if (mapPlace) return mapWalkable(x, z);
  if (inside) {
    return Math.abs(x) < 4.58 && z > -2.78 && z < 2.83
      && !hallObstacles.some(([left, right, back, front]) => x > left && x < right && z > back && z < front);
  }
  return Math.abs(x) < 6.18 && Math.abs(z) < 4.37
    && !obstacles.some(([left, right, back, front]) => x > left && x < right && z > back && z < front)
    && !trees.some(([tx, tz, size]) => Math.hypot(x - tx, z - tz) < 0.22 + size * 0.65);
}
function findPath({ x, z }, target, range, limit = Infinity) {
  const step = mapPlace?.city ? 0.29 : 0.25;
  const start = { i: 0, j: 0, x, z, previous: null };
  const queue = [start];
  const visited = new Set(['0,0']);
  const offsets = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]];
  let best = start;
  let bestDistance = Infinity;
  for (let k = 0; k < queue.length && k < limit; k++) {
    const node = queue[k];
    const distance = Math.hypot(node.x - target.x, node.z - target.z);
    if (distance < bestDistance) {
      best = node;
      bestDistance = distance;
    }
    if (distance < range) {
      best = node;
      break;
    }
    for (const [di, dj] of offsets) {
      const i = node.i + di;
      const j = node.j + dj;
      const key = `${i},${j}`;
      if (visited.has(key)) continue;
      const nextX = x + i * step;
      const nextZ = z + j * step;
      if (!canWalk(nextX, nextZ)
        || !canWalk((node.x + nextX) / 2, (node.z + nextZ) / 2)) continue;
      if (di && dj && (!canWalk(nextX, node.z) || !canWalk(node.x, nextZ))) continue;
      visited.add(key);
      queue.push({ i, j, x: nextX, z: nextZ, previous: node });
    }
  }
  const path = [];
  for (let node = best; node.previous; node = node.previous) path.push(node);
  return { path, distance: Math.hypot(best.x - target.x, best.z - target.z) };
}

function walkTo(target, clue = null) {
  const interactionRange = mapPlace ? mapPlace.cell * 2.7 : 1.45;
  const { path, distance } = findPath(agents[activeAgent].root.position, target, clue ? interactionRange : 0.17);
  if (clue && distance >= interactionRange + 0.15) {
    destination = null;
    status.textContent = 'Cet indice est hors de portée.';
    return;
  }
  destination = { path, clue };
  held.clear();
}

const moves = { w: [0, 1], z: [0, 1], s: [0, -1], a: [-1, 0], q: [-1, 0], d: [1, 0] };
const held = new Set();
window.addEventListener('keydown', event => {
  if (story.blocked()) return;
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  const key = event.key.toLowerCase();
  if (Object.hasOwn(moves, key)) {
    destination = null;
    held.add(key);
  }
  if (/^[1-4]$/.test(key)) selectAgent(Number(key) - 1);
  if (key === 'e' && !event.repeat) {
    const position = agents[activeAgent].root.position;
    if (mapPlace) {
      let nearest = -1;
      let range = mapPlace.cell * 2.7;
      for (const [index, point] of mapPoints.entries()) {
        const distance = Math.hypot(position.x - point.approach.x, position.z - point.approach.z);
        if (distance < range && story.allowed(point.conditions)) {
          range = distance;
          nearest = index;
        }
      }
      if (nearest >= 0) examine('map:' + nearest);
      else status.textContent = 'Approche-toi d’un passage ou d’un indice.';
      return;
    }
    const nearest = picks.filter(pick => pick.parent === (inside ? hall : courtyard))
      .map(pick => ({ pick, distance: Math.hypot(position.x - pick.position.x, position.z - pick.position.z) }))
      .sort((a, b) => a.distance - b.distance)[0];
    if (nearest.distance < 1.6) examine(nearest.pick.userData.clue);
    else status.textContent = 'Approche-toi d’un indice pour l’examiner.';
  }
});
window.addEventListener('keyup', event => held.delete(event.key.toLowerCase()));
window.addEventListener('blur', () => held.clear());

function moveFollower(agent, goal, dt) {
  const position = agent.root.position;
  const distance = Math.hypot(goal.x - position.x, goal.z - position.z);
  if (distance < 0.13) return false;
  const steps = Math.ceil(distance / 0.12);
  let direct = true;
  for (let i = 1; i <= steps; i++) {
    if (!canWalk(THREE.MathUtils.lerp(position.x, goal.x, i / steps),
      THREE.MathUtils.lerp(position.z, goal.z, i / steps))) {
      direct = false;
      break;
    }
  }
  if (direct) {
    agent.followPath = [];
  } else {
    agent.repath -= dt;
    if (agent.repath <= 0) {
      agent.followPath = findPath(position, goal, 0.21, 1500).path;
      agent.repath = 0.32;
    }
    goal = agent.followPath.at(-1);
    if (!goal) return false;
  }
  const dx = goal.x - position.x;
  const dz = goal.z - position.z;
  const remaining = Math.hypot(dx, dz);
  if (remaining < 0.0001) {
    agent.followPath.pop();
    return false;
  }
  const step = Math.min(remaining, dt * (distance > 0.75 ? 3.45 : 2.75));
  agent.heading = Math.atan2(dx, dz);
  position.x += dx * step / remaining;
  position.z += dz * step / remaining;
  agent.stride += step * 10;
  if (!direct && step === remaining) agent.followPath.pop();
  return step > 0;
}

function followLeader(leader, dt) {
  const { x, z } = leader.root.position;
  const last = trail.at(-1);
  if (!last || Math.hypot(last.x - x, last.z - z) > 0.095) trail.push({ x, z });
  if (trail.length > 110) trail.shift();
  const walking = new Set();
  if (story.blocked()) return walking;
  const gap = mapPlace?.city ? 0.53 : 0.66;
  const facingX = Math.sin(leader.heading);
  const facingZ = Math.cos(leader.heading);
  const followers = agents.filter(agent => agent !== leader);
  for (const [i, agent] of followers.entries()) {
    let goal;
    const offset = formations[formation][i];
    if (offset) {
      const [forward, right] = offset;
      const sx = x + gap * (forward * facingX + right * facingZ);
      const sz = z + gap * (forward * facingZ - right * facingX);
      if (canWalk(sx, sz)) goal = { x: sx, z: sz };
    }
    if (!goal) {
      let distance = Math.hypot(last?.x - x, last?.z - z) || 0;
      for (let k = trail.length - 1; k > 0; k--) {
        distance += Math.hypot(trail[k].x - trail[k - 1].x, trail[k].z - trail[k - 1].z);
        if (distance >= gap * (i + 1)) {
          goal = trail[k - 1];
          break;
        }
      }
    }
    if (goal && moveFollower(agent, goal, dt)) walking.add(agent);
  }
  return walking;
}

function updateAgents(dt, reduceMotion) {
  const selected = agents[activeAgent];
  const position = selected.root.position;
  const horizontal = Number(held.has('d')) - Number(held.has('a') || held.has('q'));
  const vertical = Number(held.has('w') || held.has('z')) - Number(held.has('s'));
  let walking = false;
  if (horizontal || vertical) {
    const forward = camera.getWorldDirection(new THREE.Vector3());
    forward.y = 0;
    forward.normalize();
    const right = new THREE.Vector3(-forward.z, 0, forward.x);
    const motion = forward.multiplyScalar(vertical).addScaledVector(right, horizontal).normalize();
    selected.heading = Math.atan2(motion.x, motion.z);
    motion.multiplyScalar(dt * 2.55);
    const oldX = position.x;
    const oldZ = position.z;
    if (canWalk(oldX + motion.x, oldZ)) position.x += motion.x;
    if (canWalk(position.x, oldZ + motion.z)) position.z += motion.z;
    const distance = Math.hypot(position.x - oldX, position.z - oldZ);
    walking = distance > 0.0001;
    selected.stride += distance * 10;
  } else if (destination) {
    const next = destination.path.at(-1);
    if (next) {
      const dx = next.x - position.x;
      const dz = next.z - position.z;
      const remaining = Math.hypot(dx, dz);
      const distance = Math.min(remaining, dt * 2.55);
      if (remaining > 0) {
        selected.heading = Math.atan2(dx, dz);
        position.x += dx * distance / remaining;
        position.z += dz * distance / remaining;
      }
      walking = distance > 0;
      selected.stride += distance * 10;
      if (distance === remaining) destination.path.pop();
    }
    if (!destination.path.length) {
      if (destination.clue) examine(destination.clue);
      destination = null;
    }
  }
  const following = followLeader(selected, dt);
  for (const agent of agents) {
    agent.character.pose(agent.heading, agent.stride, agent === selected ? walking : following.has(agent), reduceMotion);
  }
  marker.position.set(position.x, ground + 0.024, position.z);
  marker.scale.setScalar(selected.root.scale.x);
}

const count = 130;
const snow = new Float32Array(count * 3);
const snowGeometry = new THREE.BufferGeometry();
snowGeometry.setAttribute('position', new THREE.BufferAttribute(snow, 3));
const flakes = new THREE.Points(snowGeometry, new THREE.PointsMaterial({ color: 0xbdc9d5, size: 0.049 }));
flakes.frustumCulled = false;
scene.add(flakes);

const courtyard = new THREE.Group();
for (const object of [...scene.children]) {
  if (object === marker || agents.some(agent => agent.root === object)) continue;
  if (!object.isLight || object === lantern) courtyard.add(object);
}
scene.add(courtyard);

const hall = new THREE.Group();
hall.visible = false;
scene.add(hall);
const hallBox = (w, h, d, color, x, y, z) => box(w, h, d, color, x, y, z, hall);
hallBox(10, 0.70, 6.4, 0x30282e, 0, -0.31, 0);
hallBox(9.91, 0.12, 6.31, 0x56535a, 0, 0.09, 0);
const tileColors = [0x777984, 0x626671, 0x82818a, 0x6c727d];
for (let row = 0; row < 10; row++) {
  for (let col = 0; col < 16; col++) {
    hallBox(0.588, 0.028, 0.598, tileColors[(col * 7 + row * 13 + (row * col) % 3) % 4],
      (col - 7.5) * 0.61, 0.15, (row - 4.5) * 0.62);
  }
}
hallBox(10, 2.9, 0.26, 0x77716b, 0, 1.6, -3.04);
hallBox(0.26, 2.9, 6.4, 0x696765, -4.87, 1.6, 0);
hallBox(10, 0.73, 0.09, 0x423334, 0, 0.53, -2.87);
hallBox(0.09, 0.73, 6.4, 0x473739, -4.69, 0.53, 0);
for (let i = 0; i < 15; i++) {
  hallBox(0.03, 0.69, 0.025, 0x6c5150, (i - 7) * 0.64, 0.55, -2.813);
}
hallBox(10.06, 0.095, 0.18, 0x51474b, 0, 3.10, -3.03);
hallBox(0.17, 0.095, 6.46, 0x51474b, -4.87, 3.10, 0);

const hallDoor = groupAt(1.82, ground, -2.81, 'exit');
hall.add(hallDoor);
box(1.44, 2.21, 0.17, 0x3b2a2b, 0, 1.11, 0, hallDoor);
for (const x of [-0.32, 0.32]) {
  box(0.59, 1.97, 0.12, 0x6f5244, x, 1.02, 0.12, hallDoor);
  for (const y of [0.51, 1.47]) box(0.46, 0.68, 0.035, 0x4d3937, x, y, 0.19, hallDoor);
  ball(0.05, 0xdba962, x * 0.27, 1.05, 0.23, hallDoor);
}
const stairs = groupAt(-2.64, ground, -1.66, 'stairs');
hall.add(stairs);
for (let i = 0; i < 7; i++) {
  const height = 0.14 + i * 0.165;
  box(1.66, height, 0.27, 0x594644, 0, height / 2, 0.77 - i * 0.26, stairs);
  box(1.73, 0.043, 0.28, 0x82685b, 0, height, 0.77 - i * 0.26, stairs);
}
for (const x of [-0.88, 0.88]) {
  for (let i = 0; i < 4; i++) box(0.075, 0.74, 0.075, 0x493639, x, 0.49 + i * 0.33, 0.78 - i * 0.52, stairs);
  box(0.12, 0.11, 2.02, 0x715449, x, 1.32, -0.04, stairs).rotation.x = 0.55;
}
const fresco = groupAt(-4.59, ground, 0.56, 'fresco');
hall.add(fresco);
box(0.12, 1.39, 1.25, 0x493738, 0, 1.61, 0, fresco);
box(0.07, 1.22, 1.07, 0xa69879, 0.08, 1.61, 0, fresco);
box(0.023, 0.64, 0.27, 0x322a32, 0.125, 1.60, 0.01, fresco);
ball(0.15, 0x322a32, 0.132, 1.97, 0.01, fresco).scale.x = 0.18;
for (let i = 0; i < 5; i++) {
  const ember = cone(0.11, 0.31 + i % 2 * 0.12, i % 2 ? 0xbb6742 : 0x966043,
    0.126, 1.2, (i - 2) * 0.17, fresco);
  ember.scale.x = 0.14;
}
for (const x of [-0.88, 3.12]) {
  hallBox(0.15, 0.38, 0.16, 0x503b3a, x, 1.84, -2.77);
  const bulb = hallBox(0.12, 0.19, 0.15, 0xe3bb7a, x, 1.98, -2.69);
  bulb.material = new THREE.MeshBasicMaterial({ color: 0xffcf94 });
  const light = new THREE.PointLight(0xffb477, 13, 5.7);
  light.position.set(x, 1.99, -2.47);
  hall.add(light);
}
hallBox(1.85, 0.12, 0.47, 0x72594d, 3.18, 0.59, -2.47);
for (const x of [2.44, 3.92]) hallBox(0.11, 0.46, 0.31, 0x493c3a, x, 0.37, -2.47);
const hallObstacles = [[-3.76, -1.52, -2.80, -0.60], [2.02, 4.31, -2.80, -1.99]];
let inside = false;
let entering = null;
let outsidePositions;

const ray = new THREE.Raycaster();
const cursorWallHit = new THREE.Vector3();
const spritePixels = new WeakMap();
function hitsVisibleArt(hit) {
  const texture = hit.object.material.map;
  if (!texture || !hit.uv) return true;
  const source = texture.image;
  if (!source?.width) return false;
  if (!spritePixels.has(texture)) {
    const copy = document.createElement('canvas');
    copy.width = source.width;
    copy.height = source.height;
    const context = copy.getContext('2d', { willReadFrequently: true });
    context.drawImage(source, 0, 0);
    spritePixels.set(texture, context.getImageData(0, 0, copy.width, copy.height));
  }
  const { width, height, data } = spritePixels.get(texture);
  texture.updateMatrix();
  const uv = texture.transformUv(hit.uv.clone());
  const x = Math.min(width - 1, Math.floor(uv.x * width));
  const y = Math.min(height - 1, Math.floor(uv.y * height));
  return data[(y * width + x) * 4 + 3] >= 128;
}
const buttons = [...document.querySelectorAll('[data-clue]')];
const doorButton = document.querySelector('#inspect-door');
const discovered = new Set();
const locationName = document.querySelector('#location-name');
const mapActions = document.querySelector('#map-actions');
const sceneShortcuts = document.querySelector('#scene-shortcuts');
const mapScene = new THREE.Group();
scene.add(mapScene);
let mapPlace = null;
let mapPoints = [];
let mapWallBounds = [];
let armand = null;
const targetLabel = document.querySelector('#target-label');
const glyphTextures = new Map();
let hoveredPoint = -1;
let returnToDiorama = null;
let currentLocation = 'qg';
const story = createScenario({
  travel: openPlace,
  location: () => currentLocation,
  status,
  selectAgent,
  setThreat: highlightThreat,
  combatEffect: action => {
    if (mapThreat && (action === 'fire' || action === 'strike')) {
      threatHit = 0.48;
      threatLight.intensity = action === 'fire' ? 32 : 0;
    }
  },
});

const districtLinks = [
  ['ecole', 14, 29], ['martel', 46, 27], ['gagnon', 78, 27],
  ['therese', 105, 29], ['archives', 46, 55], ['police', 107, 55],
  ['qg', 57, 40], ['terrain', 45, 3],
];
const mapExits = {
  terrain: ['quebec', 'courtyard'],
};
const placeNames = { courtyard: 'Cour de Saint-Côme', diorama: 'Vestibule en 3D' };

function highlightThreat(active) {
  if (active) {
    const x = currentLocation === 'sept_portes' ? 0.08 : -1.6;
    const z = currentLocation === 'sept_portes' ? -0.9 : -0.7;
    mapThreat = new THREE.Group();
    mapThreat.position.set(x, ground, z);
    cone(0.38, 1.37, 0x30252e, 0, 0.79, 0, mapThreat).rotation.z = Math.PI;
    box(0.49, 0.46, 0.28, 0x2b2732, 0, 1.37, 0, mapThreat);
    ball(0.21, 0x292332, 0, 1.76, 0, mapThreat);
    box(0.54, 0.058, 0.41, 0x221c27, 0, 1.75, 0, mapThreat);
    for (const side of [-1, 1]) {
      box(0.13, 0.77, 0.16, 0x352933, side * 0.33, 1.16, 0, mapThreat).rotation.z = side * 0.32;
      ball(0.031, 0xdc9a58, side * 0.092, 1.76, 0.175, mapThreat);
    }
    threatLight = new THREE.PointLight(0xff7e35, 0, 4);
    threatLight.position.set(0, 0.9, 0.46);
    mapThreat.add(threatLight);
    mapScene.add(mapThreat);
  } else if (mapThreat) {
    for (const part of mapThreat.children) part.geometry?.dispose();
    mapThreat.removeFromParent();
    mapThreat = null;
    threatHit = 0;
  }
}
let mapThreat = null;
let threatLight;
let threatHit = 0;

function mapPosition(col, row) {
  const { cell, width, grid } = mapPlace;
  return [(col + 0.5 - width / 2) * cell, (row + 0.5 - grid.length / 2) * cell];
}

function interactionGlyph(passage) {
  if (!glyphTextures.has(passage)) {
    const surface = document.createElement('canvas');
    surface.width = surface.height = 32;
    const draw = surface.getContext('2d');
    draw.translate(16, 16);
    draw.lineJoin = 'round';
    draw.beginPath();
    if (passage) {
      draw.moveTo(-6, -1);
      draw.lineTo(0, -8);
      draw.lineTo(6, -1);
      draw.lineTo(2, -1);
      draw.lineTo(2, 7);
      draw.lineTo(-2, 7);
      draw.lineTo(-2, -1);
      draw.closePath();
    } else {
      draw.moveTo(0, -7);
      draw.lineTo(6, 0);
      draw.lineTo(0, 7);
      draw.lineTo(-6, 0);
      draw.closePath();
    }
    draw.strokeStyle = passage ? '#241e1c' : '#514333';
    draw.lineWidth = passage ? 2.5 : 4;
    draw.stroke();
    if (passage) {
      draw.fillStyle = '#a5d8e9';
      draw.fill();
    } else {
      draw.strokeStyle = '#e4c58c';
      draw.lineWidth = 2;
      draw.stroke();
    }
    const texture = new THREE.CanvasTexture(surface);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.magFilter = THREE.NearestFilter;
    glyphTextures.set(passage, texture);
  }
  return glyphTextures.get(passage);
}

const courtyardDoorGlyph = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 0.66),
  preserveArtwork(new THREE.MeshBasicMaterial({ map: interactionGlyph(true), alphaTest: 0.4 })));
courtyardDoorGlyph.position.set(0, 0.065, 1.04);
courtyardDoorGlyph.rotation.x = -Math.PI / 2;
courtyardDoorGlyph.userData.interactionName = 'Entrer dans le pensionnat';
entrance.add(courtyardDoorGlyph);
const courtyardExit = groupAt(0, ground, 4.20, 'terrain-exit');
courtyard.add(courtyardExit);
const courtyardExitGlyph = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 0.66),
  preserveArtwork(new THREE.MeshBasicMaterial({ map: interactionGlyph(true), alphaTest: 0.4 })));
courtyardExitGlyph.position.y = 0.06;
courtyardExitGlyph.rotation.y = Math.PI;
courtyardExitGlyph.rotateX(-Math.PI / 2);
courtyardExitGlyph.userData.interactionName = 'Revenir au terrain du pensionnat';
courtyardExit.add(courtyardExitGlyph);

function passageAngle(point, anchor, approach, building) {
  if (building || mapPlace.city) return 0;
  const [column, row] = point.cell;
  if (row >= mapPlace.grid.length - 1) return Math.PI;
  if (row === 0) return 0;
  if (column === 0) return Math.PI / 2;
  if (column >= mapPlace.grid[row].length - 1) return -Math.PI / 2;
  const dx = anchor.x - approach.x;
  const dz = anchor.z - approach.z;
  return Math.hypot(dx, dz) > 0.12 ? Math.atan2(-dx, -dz) : 0;
}

function interactionAnchor(point, x, z, passage) {
  if (passage) return { x, z, height: 0.72 };
  const preferred = { qg_dossier: 'table_conference', qg_contenant: 'classeur_contenant', qg_casiers: 'casiers_gris' };
  let best;
  let distance = preferred[point.dialogue] ? Infinity : mapPlace.cell * 1.12;
  for (const prop of mapPlace.props ?? []) {
    if (preferred[point.dialogue] ? prop.kind !== preferred[point.dialogue]
      : /npc|tapis|bottes|decombres|plante|boites_empilees/.test(prop.kind)) continue;
    const [cx, cz] = mapPosition(prop.cell[0] + (prop.size[0] - 1) / 2, prop.cell[1] + (prop.size[1] - 1) / 2);
    const gap = Math.hypot(cx - x, cz - z);
    if (gap >= distance) continue;
    const height = /classeur_contenant|armoire|etager|casiers/.test(prop.kind) ? 1.04
      : /horloge|cadre|fresque/.test(prop.kind) ? 0.98
      : /table|bureau|etabli|comptoir|classeur/.test(prop.kind) ? 0.83 : 0.59;
    best = { x: cx, z: cz + (prop.kind === 'table_conference' ? 0.09 : 0), height };
    distance = gap;
  }
  return best ?? { x, z, height: 0.39 };
}

function mapWalkable(x, z) {
  const { cell, width, grid, walk } = mapPlace;
  const row = Math.floor(z / cell + grid.length / 2);
  const col = Math.floor(x / cell + width / 2);
  const tile = grid[row]?.[col];
  return tile !== undefined && walk.includes(tile)
    && !mapPlace.buildingBounds?.some(b => Math.abs(x - b.x) < b.width / 2 + 0.07
      && Math.abs(z - b.z) < b.depth / 2 + 0.07);
}

function reachableTiles(start) {
  const candidates = new Map();
  for (let row = 0; row < mapPlace.grid.length; row++) {
    for (let col = 0; col < mapPlace.grid[row].length; col++) {
      const [x, z] = mapPosition(col, row);
      if (mapWalkable(x, z)) candidates.set(row * mapPlace.width + col, { row, col, x, z });
    }
  }
  const [homeX, homeZ] = mapPosition(...start);
  const distance = cell => Math.hypot(cell.x - homeX, cell.z - homeZ);
  let first = null;
  for (const cell of candidates.values()) if (!first || distance(cell) < distance(first)) first = cell;
  const id = (row, col) => row * mapPlace.width + col;
  const queue = [first];
  candidates.delete(id(first.row, first.col));
  for (let i = 0; i < queue.length; i++) {
    const { row, col } = queue[i];
    for (const [dy, dx] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) {
      const nextCol = col + dx;
      if (nextCol < 0 || nextCol >= mapPlace.width) continue;
      const key = id(row + dy, nextCol);
      const neighbor = candidates.get(key);
      if (neighbor) {
        candidates.delete(key);
        queue.push(neighbor);
      }
    }
  }
  return queue.sort((a, b) => distance(a) - distance(b));
}

function localButton(label, action) {
  const button = document.createElement('button');
  button.textContent = label;
  button.addEventListener('click', () => {
    sceneShortcuts.open = false;
    action();
  });
  mapActions.append(button);
}

function clearMap() {
  highlightThreat(false);
  for (const child of [...mapScene.children]) {
    child.geometry?.dispose();
    child.material?.dispose();
    if (child.isInstancedMesh) child.dispose();
    child.removeFromParent();
  }
  mapPoints = [];
  mapWallBounds = [];
  hoveredPoint = -1;
  targetLabel.hidden = true;
  armand = null;
  mapActions.replaceChildren();
}

function openPlace(key) {
  if (key === 'courtyard' || key === 'diorama') {
    if (mapPlace) {
      clearMap();
      mapPlace = null;
      agents.forEach((agent, i) => {
        agent.root.position.copy(returnToDiorama[i]);
        agent.root.scale.setScalar(1);
      });
      outsidePositions = returnToDiorama;
    }
    changeRoom(key === 'diorama');
    currentLocation = key;
    locationName.textContent = placeNames[key];
    story.enterPlace(key);
    return;
  }
  const place = places[key];
  if (!place) return;
  if (!mapPlace) returnToDiorama = inside ? outsidePositions : agents.map(agent => agent.root.position.clone());
  clearMap();
  entering = null;
  destination = null;
  held.clear();
  resetTrail();
  courtyard.visible = false;
  hall.visible = false;
  currentLocation = key;
  locationName.textContent = place.name;
  doorButton.hidden = true;
  for (const button of buttons) button.hidden = true;
  const width = Math.max(...place.grid.map(row => row.length));
  const actorScale = place.city ? 0.48 : 0.67;
  mapPlace = { ...place, width, cell: place.city ? 0.29 : 0.60, actorHeight: adultHeight * actorScale };
  if (place.city) {
    mapPlace.footprints = cityFootprints(mapPlace);
    mapPlace.buildingBounds = [...mapPlace.footprints.values()];
  }
  const w = width * mapPlace.cell;
  const d = place.grid.length * mapPlace.cell;
  mapWallBounds = buildScenery(mapScene, key, mapPlace, ground);
  if (!place.city && key !== 'terrain') {
    for (const [x, z] of [[-w * 0.22, -d * 0.21], [w * 0.24, d * 0.16]]) {
      const light = new THREE.PointLight(0xffc5a0, 12, 7);
      light.position.set(x, 2.12, z);
      mapScene.add(light);
    }
  }
  const surface = new THREE.Mesh(new THREE.PlaneGeometry(w, d),
    new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, side: THREE.DoubleSide }));
  surface.position.y = ground + 0.006;
  surface.rotation.x = -Math.PI / 2;
  mapScene.add(surface);

  const spawn = reachableTiles(place.start);
  agents.forEach((agent, i) => {
    const { x, z } = spawn[i];
    agent.root.position.set(x, ground + 0.021, z);
    agent.root.scale.setScalar(actorScale);
    agent.heading = 0.33;
  });

  const points = place.city ? districtLinks.map(([target, x, z]) => ({
    cell: [x, z], target, name: places[target].name,
  })) : place.points.map(point => ({ ...point }));
  if (key === 'terrain') {
    points.push({ cell: [14, 11], target: 'courtyard', name: 'Cour de Saint-Côme' });
    points.push({ cell: [13, place.grid.length - 1], target: 'quebec', name: 'Retourner à Charlesbourg' });
  }
  const usedTiles = new Set();
  for (const point of points) {
    if (key === 'pensionnat' && point.name === "La porte d'entrée") point.target = 'courtyard';
    if (!point.target && /sortie|porte du poste|porte de l’appartement|vers la fourgonnette/i.test(point.name)
        && key !== 'sept_portes') point.target = 'quebec';
    let [sourceX, sourceZ] = mapPosition(...point.cell);
    if (point.doubleDoor) {
      const [[left, row], [right]] = point.doubleDoor;
      [sourceX, sourceZ] = mapPosition((left + right) / 2, row);
    }
    const building = mapPlace.footprints?.get(point.target === 'therese' ? 'triplex' : point.target);
    if (building) {
      sourceX = building.x;
      sourceZ = building.z + building.depth / 2 + 0.62;
    }
    let tile = null;
    let nearest = Infinity;
    for (const candidate of spawn) {
      const distance = Math.hypot(candidate.x - sourceX, candidate.z - sourceZ);
      if (distance < nearest && !usedTiles.has(candidate)) {
        nearest = distance;
        tile = candidate;
      }
    }
    usedTiles.add(tile);
    const { x, z } = tile;
    const passage = Boolean(point.target || point.passage);
    const glyphSize = place.city ? 0.85 : passage ? 0.62 : 0.49;
    const pin = point.npc
      ? new THREE.Mesh(new THREE.RingGeometry(0.13, 0.22, 16), new THREE.MeshBasicMaterial({ color: 0xffc77d }))
      : new THREE.Mesh(new THREE.PlaneGeometry(glyphSize, glyphSize),
        preserveArtwork(new THREE.MeshBasicMaterial({ map: interactionGlyph(passage), alphaTest: 0.4 })));
    if (point.npc) {
      pin.rotation.x = -Math.PI / 2;
      pin.position.set(sourceX, ground + 0.024, sourceZ);
    } else {
      const anchor = interactionAnchor(point, sourceX, sourceZ, passage);
      pin.position.set(anchor.x, ground + anchor.height, anchor.z);
      if (passage) {
        pin.position.y = ground + 0.065;
        pin.rotation.set(0, passageAngle(point, anchor, { x, z }, building), 0);
        pin.rotateX(-Math.PI / 2);
      }
      const clickArea = new THREE.Mesh(new THREE.BoxGeometry(0.46, passage ? 0.95 : 0.43, 0.43),
        new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }));
      clickArea.position.set(anchor.x, ground + anchor.height - 0.17, anchor.z);
      clickArea.userData.mapPoint = mapPoints.length;
      mapScene.add(clickArea);
    }
    pin.userData.mapPoint = mapPoints.length;
    mapScene.add(pin);
    mapPoints.push({ ...point, pin, passage, approach: new THREE.Vector3(x, ground, z) });
    if (point.npc === 'armand') {
      armand = armandModel.model;
      const [armaX, armaZ] = mapPosition(...point.cell);
      armand.position.set(armaX, ground + 0.021, armaZ);
      armand.scale.setScalar(actorScale);
      armandModel.pose(-0.65, 0, false, true);
      armand.traverse(node => {
        if (node.isMesh) node.userData.mapPoint = mapPoints.length - 1;
      });
      mapScene.add(armand);
    }
  }
  const links = place.city ? districtLinks.map(([target]) => target) : mapExits[key] ?? [];
  for (const target of links) {
    localButton(placeNames[target] ?? places[target].name, () => {
      if (place.city) story.useDoor(target);
      else openPlace(target);
    });
  }
  for (const [index, point] of mapPoints.entries()) {
    if (!place.city && !links.includes(point.target)) localButton(point.name, () => {
      if (story.allowed(point.conditions)) walkTo(point.approach, 'map:' + index);
      else status.textContent = 'Cette piste n’est pas accessible pour le moment.';
    });
  }
  status.textContent = '';
  resetView();
  story.enterPlace(key, place.intro);
}

function changeRoom(enter) {
  inside = enter;
  destination = null;
  held.clear();
  resetTrail();
  courtyard.visible = !enter;
  hall.visible = enter;
  if (enter) outsidePositions = agents.map(agent => agent.root.position.clone());
  const arrival = [[1.65, -1.40], [0.59, -1.67], [2.43, -1.19], [0.72, -0.58]];
  agents.forEach((agent, i) => {
    if (enter) agent.root.position.set(arrival[i][0], ground + 0.021, arrival[i][1]);
    else if (outsidePositions) agent.root.position.copy(outsidePositions[i]);
    agent.heading = 0.48;
  });
  if (!enter) doorOpen = false;
  doorButton.textContent = enter ? 'Sortir du pensionnat' : 'Porte du pensionnat';
  doorButton.hidden = false;
  for (const button of buttons) button.hidden = enter;
  mapActions.replaceChildren();
  if (enter) localButton('Explorer tout le rez-de-chaussée', () => openPlace('pensionnat'));
  else localButton('Revenir au terrain du pensionnat', () => openPlace('terrain'));
  status.textContent = enter ? 'Vestibule Saint-Côme. Une fresque et un grand escalier se dessinent dans la pénombre.' : 'Te voilà de retour devant le pensionnat.';
  resetView();
}
function examine(key) {
  if (key.startsWith('map:')) {
    const point = mapPoints[Number(key.slice(4))];
    if (!story.allowed(point.conditions)) {
      status.textContent = 'Cette piste n’est pas accessible pour le moment.';
      return;
    }
    if (mapPlace.city) story.useDoor(point.target);
    else if (point.dialogue) story.dialogue(point.dialogue);
    else if (point.target) openPlace(point.target);
    else status.textContent = point.text;
    return;
  }
  if (key === 'door') {
    if (entering !== null) return;
    doorOpen = true;
    entering = 0.55;
    status.textContent = 'La porte grince. Les Envoyés entrent dans le pensionnat.';
    return;
  }
  if (key === 'exit') {
    changeRoom(false);
    return;
  }
  if (key === 'terrain-exit') {
    openPlace('terrain');
    return;
  }
  if (key === 'fresco' || key === 'stairs') {
    if (key === 'stairs') openPlace('dortoir');
    else status.textContent = 'La fresque montre une silhouette sombre, un sac et des flammes.';
    return;
  }
  discovered.add(key);
  for (const button of buttons) button.setAttribute('aria-pressed', String(discovered.has(button.dataset.clue)));
  status.textContent = clues[key] + (discovered.size === 3 ? ' Les trois indices sont réunis.' : '');
}
for (const button of buttons) button.addEventListener('click', () => examine(button.dataset.clue));
function sceneHit(event) {
  const bounds = canvas.getBoundingClientRect();
  ray.setFromCamera(new THREE.Vector2((event.clientX - bounds.left) / bounds.width * 2 - 1,
    1 - (event.clientY - bounds.top) / bounds.height * 2), camera);
  const hits = ray.intersectObjects([mapPlace ? mapScene : inside ? hall : courtyard, ...agents.map(agent => agent.root)], true);
  let wallDistance = Infinity;
  for (const wall of mapWallBounds) {
    const point = ray.ray.intersectBox(wall, cursorWallHit);
    if (point) wallDistance = Math.min(wallDistance, point.distanceTo(ray.ray.origin));
  }
  function usable(hit) {
    const point = mapPoints[hit.object.userData.mapPoint];
    if (!hit.object.isMesh || hit.distance > wallDistance + 0.018 || (point && !story.allowed(point.conditions))) return false;
    for (let node = hit.object; node; node = node.parent) if (!node.visible) return false;
    return hitsVisibleArt(hit);
  }
  return hits.find(usable);
}

canvas.addEventListener('pointermove', event => {
  const hit = event.buttons || story.blocked() ? null : sceneHit(event);
  hoveredPoint = hit?.object.userData.mapPoint ?? -1;
  const point = mapPoints[hoveredPoint];
  const label = point?.name ?? hit?.object.userData.interactionName;
  targetLabel.hidden = !label;
  canvas.style.cursor = label ? 'pointer' : '';
  if (label) {
    const bounds = canvas.getBoundingClientRect();
    targetLabel.textContent = label;
    targetLabel.style.left = Math.max(4, Math.min(event.clientX - bounds.left + 14,
      bounds.width - targetLabel.offsetWidth - 5)) + 'px';
    targetLabel.style.top = Math.max(4, event.clientY - bounds.top - targetLabel.offsetHeight - 8) + 'px';
  }
});
canvas.addEventListener('pointerleave', () => {
  hoveredPoint = -1;
  targetLabel.hidden = true;
  canvas.style.cursor = '';
});
const orbit = createDioramaOrbit(camera, canvas, {
  target: new THREE.Vector3(0, 1.35, 0), minDistance: 9, maxDistance: 38, maxPolarAngle: 1.42,
  onSelect(event) {
    const hit = sceneHit(event);
    if (!hit) return;
    let object = hit.object;
    if (object.userData.mapPoint !== undefined) {
      const index = object.userData.mapPoint;
      targetLabel.hidden = true;
      walkTo(mapPoints[index].approach, 'map:' + index);
      return;
    }
    while (object && object !== scene) {
      if (picks.includes(object)) {
        walkTo(object.position, object.userData.clue);
        return;
      }
      const index = agents.findIndex(agent => agent.root === object);
      if (index !== -1) {
        selectAgent(index);
        return;
      }
      object = object.parent;
    }
    if (hit.point.y <= ground + 0.14) {
      const pin = mapPoints.findIndex(({ approach, npc, conditions }) => npc && story.allowed(conditions)
        && Math.hypot(hit.point.x - approach.x, hit.point.z - approach.z) < 0.22);
      if (pin >= 0) walkTo(mapPoints[pin].approach, 'map:' + pin);
      else if (!mapPlace || mapWalkable(hit.point.x, hit.point.z)) walkTo(hit.point);
    }
  },
});
let viewAtDefault = true;
function resetView() {
  orbit.controls.maxDistance = mapPlace?.city ? 78 : 38;
  orbit.reset();
  if (mapPlace) {
    const span = Math.max(mapPlace.width * mapPlace.cell, mapPlace.grid.length * mapPlace.cell)
      * (mapPlace.city ? 1.12 : 1);
    camera.position.set(span * 0.47, span * 1.08, span * 0.99);
    orbit.controls.target.set(0, 0, 0);
    orbit.controls.update();
    const halfW = mapPlace.width * mapPlace.cell / 2;
    const halfD = mapPlace.grid.length * mapPlace.cell / 2;
    const corners = [];
    for (const x of [-halfW, halfW]) for (const z of [-halfD, halfD]) for (const y of [-0.6, 1.05]) {
      corners.push(new THREE.Vector3(x, y, z));
    }
    for (let step = 0; step < 10; step++) {
      camera.updateMatrixWorld();
      if (corners.every(corner => {
        const p = corner.clone().project(camera);
        return Math.abs(p.x) < 0.94 && Math.abs(p.y) < 0.93;
      })) break;
      if (camera.position.length() >= orbit.controls.maxDistance - 0.1) break;
      camera.position.multiplyScalar(1.07);
      orbit.controls.update();
    }
  }
  viewAtDefault = true;
}
orbit.controls.addEventListener('change', () => { viewAtDefault = false; });
document.querySelector('#reset').addEventListener('click', resetView);
doorButton.addEventListener('click', () => {
  const door = inside ? hallDoor : entrance;
  walkTo(door.position, door.userData.clue);
});

function resize() {
  const { clientWidth: width, clientHeight: height } = canvas;
  camera.aspect = width / height;
  camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(33 / 2))
    * Math.max(1, 1.37 / camera.aspect)));
  camera.updateProjectionMatrix();
  post.setSize(width, height);
  if (viewAtDefault && mapPlace) resetView();
}
new ResizeObserver(resize).observe(canvas);
resize();
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let previousFrame;
renderer.setAnimationLoop(milliseconds => {
  const dt = Math.min(0.05, (milliseconds - (previousFrame ?? milliseconds)) / 1000);
  previousFrame = milliseconds;
  updateAgents(dt, reduced.matches);
  for (const [index, point] of mapPoints.entries()) {
    point.pin.visible = story.allowed(point.conditions);
    if (!point.npc) {
      if (!point.passage) point.pin.quaternion.copy(camera.quaternion);
      point.pin.scale.setScalar(index === hoveredPoint && !story.blocked() ? 1.24 : 1);
    }
  }
  const doorAngle = doorOpen ? 1.51 : 0;
  hinge.rotation.y = reduced.matches ? doorAngle : THREE.MathUtils.damp(hinge.rotation.y, doorAngle, 6, dt);
  if (entering !== null) {
    entering -= dt;
    if (entering <= 0) {
      entering = null;
      openPlace('pensionnat');
    }
  }
  const time = reduced.matches ? 0 : milliseconds / 1000;
  if (mapThreat) {
    threatHit = Math.max(0, threatHit - dt);
    mapThreat.rotation.x = reduced.matches ? 0 : -Math.sin(Math.PI * threatHit / 0.48) * 0.25;
    threatLight.intensity *= Math.exp(-dt * 7);
  }
  for (let i = 0; i < count; i++) {
    snow[3 * i] = ((i * 3.19) % 12.6) - 6.3 + Math.sin(i + time * 0.75) * 0.25;
    snow[3 * i + 1] = 5.9 - ((i * 0.367 + time * 0.61) % 5.9);
    snow[3 * i + 2] = ((i * 1.81) % 9.1) - 4.55;
  }
  snowGeometry.attributes.position.needsUpdate = true;
  stranger.rotation.y = Math.sin(time * 0.58) * 0.13;
  lantern.intensity = 23 + Math.sin(time * 8) * 1.3;
  post.render(scene, camera);
});
openPlace('qg');
