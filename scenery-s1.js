import * as THREE from 'three';

const interiors = {
  qg: [0x655b52, 0x51423a, 0x837568],
  qg_epilogue: [0x655b52, 0x51423a, 0x837568],
  ecole: [0x74776b, 0x436373, 0xa59376],
  police: [0x69757a, 0x424f56, 0x808880],
  martel: [0x917663, 0x685244, 0xad9982],
  chambre_elodie: [0x8c7066, 0x684f52, 0xa18b87],
  gagnon: [0x837263, 0x525465, 0x9d8e7a],
  therese: [0x7e6a5b, 0x584237, 0xa08d74],
  archives: [0x6b6b61, 0x4c5044, 0x847862],
  pensionnat: [0x555d64, 0x494148, 0x777274],
  dortoir: [0x656468, 0x48404a, 0x817a75],
  sept_portes: [0x44434d, 0x36323c, 0x5e5562],
};
const streets = { r: 0x414956, t: 0x858f99, n: 0xa5b6be, s: 0x8c939a, f: 0x546768 };
// Façade width, front-to-back depth and wall height in scene units.
const buildings = {
  ecole: { width: 5.15, depth: 3.10, height: 2.08, color: 0x8e6e59 },
  martel: { width: 2.85, depth: 2.25, height: 1.78, color: 0xb4afa2 },
  gagnon: { width: 3.10, depth: 2.38, height: 1.58, color: 0x95715e },
  triplex: { width: 3.18, depth: 2.50, height: 2.32, color: 0x9a6958 },
  archives: { width: 3.28, depth: 2.62, height: 1.85, color: 0xa0947c },
  police: { width: 3.13, depth: 2.65, height: 1.70, color: 0x827e7c },
  eglise: { width: 3.16, depth: 3.88, height: 2.35, color: 0x9c9182 },
  caisse: { width: 3.27, depth: 2.52, height: 1.63, color: 0x8f8e80 },
};

export function cityFootprints(place) {
  const footprints = new Map();
  for (const prop of place.props) {
    const model = buildings[prop.kind];
    if (!model) continue;
    const x = (prop.cell[0] + prop.size[0] / 2 - place.width / 2) * place.cell;
    const front = (prop.cell[1] + prop.size[1] - place.grid.length / 2) * place.cell;
    footprints.set(prop.kind, { ...model, x, z: front - model.depth / 2 });
  }
  return footprints;
}

export function buildScenery(group, key, place, ground) {
  const cell = place.cell;
  const outdoors = place.city || key === 'terrain';
  const [floor, wall, trim] = interiors[key] ?? [0x9aaab4, 0x685852, 0x9b8d82];
  const batches = new Map();
  const wallBounds = [];
  const unitBox = new THREE.Box3(new THREE.Vector3(-0.5, -0.5, -0.5), new THREE.Vector3(0.5, 0.5, 0.5));
  let buildingWall = false;
  const shade = (color, factor) => new THREE.Color(color).multiplyScalar(factor).getHex();
  function box(w, h, d, color, x, y, z, yaw = 0, pitch = 0, roll = 0, shadow = true) {
    if (!batches.has(color)) batches.set(color, []);
    const pose = new THREE.Object3D();
    pose.position.set(x, y, z);
    pose.scale.set(w, h, d);
    pose.rotation.set(pitch, yaw, roll, 'YXZ');
    pose.updateMatrix();
    batches.get(color).push({ matrix: pose.matrix, shadow });
    if (buildingWall) wallBounds.push(unitBox.clone().applyMatrix4(pose.matrix));
  }
  const point = (x, z) => [(x + 0.5 - place.width / 2) * cell, (z + 0.5 - place.grid.length / 2) * cell];
  const rowCount = place.grid.length;
  const width = place.width * cell;
  const depth = rowCount * cell;
  box(width + 0.09, 0.62, depth + 0.09, 0x393239, 0, ground - 0.31, 0);
  box(width - 0.06, 0.095, depth - 0.06, 0x544952, 0, ground - 0.65, 0);

  for (let row = 0; row < rowCount; row++) {
    for (let col = 0; col < place.grid[row].length; col++) {
      const tile = place.grid[row][col];
      buildingWall = false;
      if (tile === ' ') continue;
      const [x, z] = point(col, row);
      const color = place.city ? streets[tile] ?? 0xa0aeb4 : key === 'terrain'
        ? tile === ':' ? 0x77767c : tile === ',' ? 0x4b525d : floor : floor;
      const variation = [0.91, 0.97, 1, 1.055][(row * 17 + col * 11 + row * col) % 4];
      box(cell - (outdoors ? 0 : 0.017), 0.055, cell - (outdoors ? 0 : 0.017),
        shade(color, variation), x, ground - 0.023, z, 0, 0, 0, false);
      if ((key === 'pensionnat' || key === 'dortoir' || key === 'sept_portes')
          && place.walk.includes(tile) && (col * 7 + row * 19) % 11 < 3) {
        box(cell * 0.32, 0.009, 0.016, shade(floor, 0.48),
          x + cell * 0.07, ground + 0.01, z, col * 1.71 + row, 0, 0, false);
        box(cell * 0.15, 0.009, 0.009, shade(floor, 0.57),
          x + cell * 0.09, ground + 0.01, z + cell * 0.07, col + row * 1.15, 0, 0, false);
      }
      const perimeter = row === 0 || row === rowCount - 1 || col === 0 || col === place.grid[row].length - 1;
      if (outdoors || (tile !== '#' && (!perimeter || place.walk.includes(tile) || key === 'sept_portes'))) continue;
      const height = 0.92;
      buildingWall = true;
      if (tile === 'W') {
        const sideWall = col === 0 || col === place.grid[row].length - 1;
        const yaw = sideWall ? Math.PI / 2 : 0;
        const pane = (w, h, d, color, u, y) => box(w, h, d, color,
          x + (sideWall ? 0 : u), ground + y, z - (sideWall ? u : 0), yaw);
        pane(cell + 0.004, height * 0.39, cell + 0.004, shade(wall, variation), 0, height * 0.195);
        pane(cell + 0.004, 0.11, cell + 0.004, shade(wall, variation), 0, height - 0.055);
        pane(cell + 0.014, 0.062, cell + 0.028, shade(trim, variation), 0, height + 0.022);
        pane(cell + 0.020, 0.045, cell + 0.052, shade(trim, 0.85), 0, height * 0.39);
        const glassHeight = height * 0.61 - 0.11;
        const glassY = height * 0.39 + glassHeight / 2;
        pane(cell - 0.024, glassHeight, 0.04, 0x51697b, 0, glassY);
        for (const u of [-cell * 0.45, 0, cell * 0.45]) {
          pane(0.052, glassHeight + 0.028, 0.088, 0x564943, u, glassY);
        }
        pane(cell - 0.018, 0.036, 0.09, 0x564943, 0, glassY);
        continue;
      }
      box(cell + 0.004, height, cell + 0.004, shade(wall, variation), x, ground + height / 2, z);
      box(cell - 0.015, 0.071, cell - 0.015, shade(trim, variation), x, ground + height + 0.025, z);
      box(cell + 0.009, 0.065, cell + 0.009, shade(wall, 0.65), x, ground + 0.07, z);
      box(cell + 0.012, 0.045, cell + 0.012, shade(trim, 0.73), x, ground + height * 0.4, z);
      for (const side of [-1, 1]) {
        if (place.walk.includes(place.grid[row + side]?.[col] ?? ' ')) {
          box(cell * 0.75, 0.23, 0.023, shade(wall, variation * 1.23),
            x, ground + 0.23, z + side * cell * 0.5);
        }
        if (place.walk.includes(place.grid[row]?.[col + side] ?? ' ')) {
          box(0.023, 0.23, cell * 0.75, shade(wall, variation * 1.23),
            x + side * cell * 0.5, ground + 0.23, z);
        }
      }
    }
  }

  buildingWall = false;
  function structure(x, z, w, d, color, roofHeight = 0.47, h = Math.min(2.55, 0.82 + w * 0.24)) {
    box(w + 0.05, 0.17, d + 0.05, 0x606069, x, ground + 0.085, z);
    box(w, h, d, color, x, ground + h / 2 + 0.15, z);
    const pitch = Math.atan2(roofHeight, d / 2);
    for (const side of [-1, 1]) {
      const panelDepth = Math.hypot(d / 2 + 0.1, roofHeight);
      box(w + 0.18, 0.105, panelDepth, 0x596674,
        x, ground + h + 0.15 + roofHeight / 2, z + side * d / 4, 0, side * pitch);
      for (let row = 0; row < 4; row++) {
        const t = (row + 0.5) / 4;
        box(w + 0.13, 0.024, 0.045, 0x8795a0,
          x, ground + h + 0.235 + (1 - t) * roofHeight, z + side * (d / 2 * t), 0, side * pitch);
      }
    }
    box(w + 0.18, 0.11, 0.10, 0xa0abb0, x, ground + h + 0.18 + roofHeight, z);
    const end = new THREE.Shape();
    end.moveTo(-d / 2, 0);
    end.lineTo(d / 2, 0);
    end.lineTo(0, roofHeight);
    end.closePath();
    for (const side of [-1, 1]) {
      const face = new THREE.Mesh(new THREE.ShapeGeometry(end),
        new THREE.MeshStandardMaterial({ color: shade(color, 0.83) }));
      face.position.set(x + side * w / 2, ground + h + 0.15, z);
      face.rotation.y = side * Math.PI / 2;
      face.castShadow = true;
      face.raycast = () => {};
      group.add(face);
    }
    const count = Math.max(2, Math.round(w / 0.57));
    for (let i = 0; i < count; i++) {
      const px = x + ((i + 0.5) / count - 0.5) * w;
      const door = i === Math.floor(count / 2);
      const opening = Math.min(0.39, w / count * 0.8);
      const doorHeight = 0.82;
      box(opening, door ? doorHeight : h * 0.25, 0.05, 0x453c40, px,
        ground + (door ? doorHeight / 2 : h * 0.49) + 0.15, z + d / 2 + 0.024);
      if (door) {
        box(opening + 0.13, 0.15, 0.26, 0x737478, px, ground + 0.075, z + d / 2 + 0.13);
      }
      if (!door) {
        box(opening * 0.72, h * 0.20, 0.055, i % 3 === 0 ? 0xd8a261 : 0x687f90,
          px, ground + h * 0.49 + 0.15, z + d / 2 + 0.045);
        box(0.028, h * 0.22, 0.06, 0x584541,
          px, ground + h * 0.49 + 0.15, z + d / 2 + 0.071);
      }
      if (h >= 1.70) {
        box(opening * 0.84, 0.28, 0.05, 0x463e43, px, ground + h * 0.79 + 0.15, z + d / 2 + 0.024);
        box(opening * 0.61, 0.20, 0.055, i % 2 ? 0x748995 : 0xa28259,
          px, ground + h * 0.79 + 0.15, z + d / 2 + 0.045);
      }
    }
  }

  function tree(x, z, size) {
    box(size * 0.15, size * 0.72, size * 0.15, 0x524239, x, ground + size * 0.36, z);
    for (let i = 0; i < 4; i++) {
      const spread = size * (0.61 - i * 0.125);
      const y = ground + size * (0.48 + i * 0.21);
      box(spread, size * 0.22, spread, 0x334b48, x, y, z, i * 0.45);
      box(spread * 0.86, size * 0.051, spread * 0.86, 0xa0b2b9,
        x, y + size * 0.121, z, i * 0.45);
    }
  }

  if (key === 'terrain') {
    const [x, z] = point(14.5, 5.4);
    structure(x, z, 10.6, 4.2, 0x78695d, 0.94);
    for (const [col, row] of [[2, 2], [2, 5], [2, 9], [2, 12], [27, 2], [27, 6], [27, 10], [26, 14]]) {
      const [tx, tz] = point(col, row);
      tree(tx, tz, 1.55);
    }
  }

  for (const prop of place.props ?? []) {
    const { kind, size, angle } = prop;
    const [x, z] = point(prop.cell[0] + (size[0] - 1) / 2, prop.cell[1] + (size[1] - 1) / 2);
    const w = Math.max(0.17, size[0] * cell * 0.88);
    const d = Math.max(0.16, size[1] * cell * 0.83);
    const yaw = -THREE.MathUtils.degToRad(angle);
    const part = (a, h, b, color, ox = 0, y = 0, oz = 0) => box(a, h, b, color,
      x + ox * Math.cos(yaw) + oz * Math.sin(yaw), ground + y + h / 2,
      z - ox * Math.sin(yaw) + oz * Math.cos(yaw), yaw);
    const building = place.footprints?.get(kind);
    if (kind === 'npc' || kind === 'npc_child') {
      const ochre = Math.round((x + z) * 97) % 2 === 0;
      const coat = ochre ? 0x765848 : 0x4c5b70;
      const scale = place.actorHeight / 0.855 * (kind === 'npc_child' ? 0.76 : 1);
      const body = (a, h, b, color, dx = 0, y = 0, dz = 0) =>
        part(a * scale, h * scale, b * scale, color, dx * scale, y * scale, dz * scale);
      for (const side of [-1, 1]) {
        body(0.11, 0.30, 0.16, 0x34343f, side * 0.08);
        body(0.10, 0.31, 0.12, coat, side * 0.19, 0.35);
      }
      body(0.31, 0.36, 0.21, coat, 0, 0.29);
      body(0.18, 0.19, 0.17, 0xbaa38d, 0, 0.63, 0.022);
      body(0.20, 0.055, 0.18, 0x675655, 0, 0.80, 0.009);
    } else if (building) {
      structure(building.x, building.z, building.width, building.depth, building.color,
        building.depth * 0.26, building.height);
    } else if (/epinette|^arbre$|cedre|sapin|ficus|plante/.test(kind)) {
      if (outdoors) tree(x, z, Math.max(0.54, Math.min(w * 1.55, 2.1)));
      else {
        part(0.22, 0.23, 0.22, 0x93684d);
        part(0.31, 0.46, 0.31, 0x506046, 0, 0.23);
      }
    } else if (/voiture|auto_police|fourgonnette/.test(kind)) {
      const long = Math.max(w, d);
      const narrow = Math.min(w, d);
      const color = /bleue|police/.test(kind) ? 0x597d9c : /bordeaux/.test(kind) ? 0x875651 : 0x7e8b87;
      part(w, 0.20, d, color, 0, 0.09);
      part(w * (w === long ? 0.60 : 0.87), 0.19, d * (d === long ? 0.60 : 0.87), 0x566b77, 0, 0.29);
      part(w * 0.49, 0.07, d * 0.62, color, 0, 0.47);
      for (const dx of [-w * 0.34, w * 0.34]) for (const dz of [-d * 0.34, d * 0.34]) {
        part(Math.min(0.17, narrow * 0.33), 0.18, 0.18, 0x2d333b, dx, 0, dz);
      }
    } else if (/lampadaire|lampe_pied/.test(kind)) {
      part(0.16, 0.07, 0.16, 0x474449);
      part(0.055, 0.86, 0.055, 0x5e5654);
      part(0.20, 0.17, 0.20, 0xe6bf78, 0, 0.86);
      part(0.24, 0.055, 0.24, 0x51464a, 0, 1.03);
    } else if (/escalier/.test(kind)) {
      for (let i = 0; i < 6; i++) {
        part(w, 0.10 + i * 0.12, d / 6, 0x796257, 0, 0, d * (0.415 - i / 6));
        for (const side of [-1, 1]) part(0.055, 0.38, 0.055, 0x534249,
          side * w * 0.47, 0.10 + i * 0.12, d * (0.415 - i / 6));
      }
    } else if (/^lit_|^septieme_lit/.test(kind)) {
      const blanket = /mauve/.test(kind) ? 0x967187 : /bleu/.test(kind) ? 0x547790 : 0x8f8179;
      part(w, 0.17, d, 0x55403b, 0, 0.14);
      part(w * 0.94, 0.13, d * 0.92, blanket, 0, 0.30);
      part(w * 0.65, 0.052, d * 0.22, 0xc1b5a1, 0, 0.43, -d * 0.29);
      part(w, 0.51, 0.09, 0x654d44, 0, 0.08, -d * 0.47);
    } else if (/^porte_|portillon|^trappe/.test(kind)) {
      const hatch = kind.startsWith('trappe');
      part(w, hatch ? 0.055 : 0.94, hatch ? d : 0.16, 0x584241);
      part(w * 0.79, hatch ? 0.025 : 0.74, hatch ? d * 0.81 : 0.17, 0x342d34, 0, hatch ? 0.052 : 0.08);
      part(0.055, 0.052, 0.06, 0xd6a75b, w * 0.25, hatch ? 0.074 : 0.46, hatch ? 0 : 0.10);
    } else if (/armoire|bibliotheque|etager|classeur|casiers|distributeur|buffet|commode/.test(kind)) {
      const color = /bleus/.test(kind) ? 0x527890 : /classeur|casiers/.test(kind) ? 0x697577 : 0x775851;
      const h = /commode|classeur/.test(kind) ? 0.59 : 0.96;
      part(w, h, d, color);
      if (kind === 'classeur_contenant') {
        part(0.17, 0.22, 0.17, 0xb8a46f, 0.06, h);
        part(0.19, 0.035, 0.19, 0xcbb987, 0.06, h + 0.22);
      }
      for (let row = 0; row < 3; row++) {
        part(w * 0.92, 0.026, 0.038, 0xb19677, 0, (row + 1) * h / 4, d / 2);
      }
    } else if (/table|bureau|etabli|comptoir|meuble|chevet|poste_gardien/.test(kind)) {
      const h = /basse|chevet/.test(kind) ? 0.31 : 0.57;
      part(w, 0.095, d, 0x93735b, 0, h);
      if (kind === 'table_conference') {
        part(0.46, 0.042, 0.34, 0xd5a45e, 0, h + 0.095, 0.08);
        part(0.31, 0.018, 0.23, 0xf0d8a7, 0.025, h + 0.137, 0.09);
        part(0.12, 0.006, 0.035, 0x604951, 0.025, h + 0.155, 0.055);
      }
      part(w * 0.93, 0.035, d * 0.94, 0x604a44, 0, h - 0.035);
      for (const dx of [-w * 0.40, w * 0.40]) for (const dz of [-d * 0.39, d * 0.39]) {
        part(0.065, h, 0.069, 0x5b4441, dx, 0, dz);
      }
      if (/bureau|etabli|lecture/.test(kind)) {
        part(w * 0.36, 0.037, d * 0.42, 0xbdb29a, 0.08, h + 0.095);
        part(w * 0.15, 0.054, d * 0.21, 0x79634e, -w * 0.27, h + 0.095);
      }
    } else if (/sofa|chaise|fauteuil|banc|berceuse/.test(kind)) {
      part(w, 0.21, d, /sofa/.test(kind) ? 0x866052 : 0x73594e, 0, 0.17);
      if (!kind.includes('banc')) part(w, 0.39, d * 0.24, 0x6a4c48, 0, 0.32, -d * 0.35);
    } else if (/fresque|horloge|cadre|crucifix|sacre_coeur|mur_noms|tableau|avis/.test(kind)) {
      part(Math.min(w, 0.77), Math.min(0.61, w), 0.08, 0x634947, 0, 0.60);
      part(Math.min(w * 0.80, 0.62), Math.min(0.46, w * 0.78), 0.09, 0xb8a283, 0, 0.65, 0.035);
    } else if (/tapis|sable|suie|craie/.test(kind)) {
      part(w, 0.027, d, /craie/.test(kind) ? 0xad9c93 : 0x53464b);
    } else {
      const height = /chaudiere|radiateur|foyer|cuisiniere/.test(kind) ? 0.72 : Math.min(0.38, w * 0.57);
      part(w * 0.82, height, d * 0.82, /chaudiere|bruleur|radiateur/.test(kind) ? 0x6c6869 : 0x81736b);
      part(w * 0.68, 0.055, d * 0.67, 0xa29383, 0, height);
    }
  }

  for (const [color, parts] of batches) {
    const geometry = new THREE.BoxGeometry();
    const material = new THREE.MeshStandardMaterial({ color, roughness: 0.88 });
    const mesh = new THREE.InstancedMesh(geometry, material, parts.length);
    parts.forEach(({ matrix }, i) => mesh.setMatrixAt(i, matrix));
    mesh.receiveShadow = true;
    mesh.castShadow = parts.some(part => part.shadow);
    mesh.raycast = () => {};
    group.add(mesh);
  }
  return wallBounds;
}
