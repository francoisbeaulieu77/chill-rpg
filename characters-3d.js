import * as THREE from 'three';

const looks = {
  lucie: { name: 'Lucie Barbeau', hairStyle: 'bun', bag: true, fur: true },
  yvon: { name: 'Yvon Gauthier', hairStyle: 'short', moustache: true, scarf: 0x647c9c,
    width: 1.11, coat: 0x695347, cuff: 0x826b5f, seam: 0x483834, hair: 0x838890, strands: 0xb0b0af,
    skin: 0xbe836a, pants: 0x3b404c, shoe: 0x3d3532 },
  dominique: { name: 'Dominique Ferland', hairStyle: 'bob', glasses: true, scarf: 0xc8a342,
    width: 0.92, height: 0.96, coat: 0x3c577f, cuff: 0x54729a, seam: 0x293959, hair: 0x22242d, strands: 0x393746,
    pants: 0x353246, shoe: 0x38313a },
  patrice: { name: 'Patrice Nolet', hairStyle: 'beanie', beard: true, bag: true,
    width: 1.17, height: 1.04, coat: 0xa18a5f, cuff: 0xb9a67b, seam: 0x6e613f, shirt: 0x656145,
    hair: 0x594235, strands: 0x704e35, pack: 0x68734a, packDark: 0x404b37, pants: 0x514c3b },
  armand: { name: 'Armand Verville', hairStyle: 'swept', tie: true,
    width: 1.05, coat: 0x3e525e, cuff: 0x5a6b78, seam: 0x253741, shirt: 0xcec9b9,
    hair: 0x8f9ba1, strands: 0xc0c9cd, pants: 0x3d4a55, shoe: 0x382e2e, skin: 0xc88c71 },
};

export function createCharacterModel(id) {
  const look = looks[id];
  const model = new THREE.Group();
  model.name = look.name;
  model.scale.set(look.width ?? 1, look.height ?? 1, look.width ?? 1);
  const palette = new Map();
  const cube = new THREE.BoxGeometry(1, 1, 1);
  const sphere = new THREE.SphereGeometry(1, 10, 7);
  const colors = {
    coat: 0x4a7857, seam: 0x31513f, cuff: 0x5c8468, fur: 0xa8a9a0,
    shirt: 0x7b8790, pants: 0x313a43, shoe: 0x513c32, sole: 0x292728,
    hair: 0x462d27, strands: 0x674137, skin: 0xc88c72, shade: 0xa36557,
    pack: 0xbf4f47, packDark: 0x783833, zipper: 0xb8a087,
    ...look,
  };
  function joint(parent, x, y, z) {
    const part = new THREE.Group();
    part.position.set(x, y, z);
    parent.add(part);
    return part;
  }
  function piece(parent, geometry, width, height, depth, color, x, y, z) {
    if (!palette.has(color)) palette.set(color, new THREE.MeshStandardMaterial({ color, roughness: 0.95, flatShading: true }));
    const mesh = new THREE.Mesh(geometry, palette.get(color));
    mesh.scale.set(width, height, depth);
    mesh.position.set(x, y, z);
    mesh.castShadow = mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }
  const box = (parent, w, h, d, color, x, y, z) => piece(parent, cube, w, h, d, color, x, y, z);
  const oval = (parent, w, h, d, color, x, y, z) => piece(parent, sphere, w / 2, h / 2, d / 2, color, x, y, z);
  const torso = joint(model, 0, 0.69, 0);
  const coatShape = new THREE.LatheGeometry([
    new THREE.Vector2(0, -0.10), new THREE.Vector2(0.175, -0.10),
    new THREE.Vector2(0.183, -0.06), new THREE.Vector2(0.153, 0.11),
    new THREE.Vector2(0.183, 0.31), new THREE.Vector2(0.15, 0.40),
    new THREE.Vector2(0.079, 0.43), new THREE.Vector2(0, 0.43),
  ], 10);
  piece(torso, coatShape, 1, 1, 0.71, colors.coat, 0, 0, 0);
  box(torso, 0.098, look.tie ? 0.23 : 0.37, 0.018, colors.shirt, 0, look.tie ? 0.25 : 0.18, 0.124);
  box(torso, look.tie ? 0.029 : 0.013, look.tie ? 0.20 : 0.35, 0.015,
    look.tie ? 0x574449 : 0xc5bcb0, 0, look.tie ? 0.247 : 0.18, 0.138);
  for (const side of [-1, 1]) {
    box(torso, 0.095, 0.104, 0.034, colors.seam, side * 0.115, 0.044, 0.111);
    box(torso, 0.103, 0.031, 0.044, colors.cuff, side * 0.115, 0.093, 0.110);
    if (look.fur) oval(torso, 0.092, 0.16, 0.104, colors.fur, side * 0.121, 0.381, 0.048).rotation.z = -side * 0.33;
    if (look.bag) box(torso, 0.033, 0.24, 0.022, colors.packDark, side * 0.121, 0.279, 0.121).rotation.z = -side * 0.13;
  }
  if (look.scarf) {
    oval(torso, 0.25, 0.103, 0.25, look.scarf, 0, 0.402, 0.015);
    box(torso, 0.091, 0.21, 0.034, look.scarf, 0.043, 0.297, 0.147);
  }
  if (look.bag) {
    oval(torso, 0.259, 0.16, 0.17, colors.seam, 0, 0.403, -0.035);
    const pack = joint(torso, 0, 0.209, -0.129);
    oval(pack, 0.274, 0.371, 0.168, colors.packDark, 0, 0, -0.021);
    oval(pack, 0.252, 0.342, 0.149, colors.pack, 0, -0.004, -0.041);
    box(pack, 0.173, 0.143, 0.060, colors.packDark, 0, -0.077, -0.103);
    box(pack, 0.155, 0.103, 0.064, colors.pack, 0, -0.085, -0.109);
    box(pack, 0.157, 0.014, 0.027, colors.zipper, 0, -0.026, -0.142);
    box(pack, 0.085, 0.023, 0.031, colors.packDark, 0, 0.174, -0.038);
    if (id === 'patrice') oval(pack, 0.27, 0.10, 0.111, 0x857d55, 0, 0.18, -0.06);
  }

  const head = joint(torso, 0, 0.429, 0.026);
  oval(head, 0.101, 0.093, 0.107, colors.skin, 0, -0.010, 0);
  oval(head, 0.218, 0.237, 0.204, colors.skin, 0, 0.126, 0.007);
  oval(head, 0.173, 0.131, 0.170, colors.skin, 0, 0.069, 0.034);
  if (look.hairStyle === 'beanie') {
    oval(head, 0.25, 0.16, 0.228, 0x38383b, 0, 0.212, 0.002);
    oval(head, 0.254, 0.064, 0.231, 0x514b49, 0, 0.177, 0.002);
  } else {
    oval(head, 0.237, 0.171, 0.220, colors.hair, 0, 0.190, -0.016);
    oval(head, 0.210, look.hairStyle === 'bob' ? 0.249 : 0.190, 0.137, colors.hair, 0, 0.127, -0.075);
    if (look.hairStyle === 'bun') oval(head, 0.128, 0.133, 0.122, colors.hair, 0.009, 0.252, -0.111);
    if (look.hairStyle === 'swept') {
      oval(head, 0.154, 0.055, 0.137, colors.strands, -0.026, 0.251, 0.031).rotation.z = -0.23;
    }
  }
  for (const side of [-1, 1]) {
    oval(head, 0.035, 0.065, 0.037, colors.shade, side * 0.101, 0.110, 0.018);
    if (look.hairStyle !== 'beanie') {
      oval(head, 0.049, look.hairStyle === 'bob' ? 0.19 : 0.109, 0.047, colors.strands,
        side * 0.092, look.hairStyle === 'bob' ? 0.117 : 0.173, 0.052).rotation.z = side * 0.17;
    }
    box(head, 0.043, 0.014, 0.012, colors.hair, side * 0.044, 0.150, 0.104).rotation.z = side * 0.10;
    box(head, 0.036, 0.016, 0.013, 0xe2c7ae, side * 0.045, 0.130, 0.107);
    box(head, 0.017, 0.017, 0.014, 0x29302d, side * 0.044, 0.129, 0.114);
    if (look.glasses) {
      for (const level of [0.112, 0.150]) box(head, 0.058, 0.008, 0.01, 0x3d2d2a, side * 0.043, level, 0.127);
      for (const rim of [0.017, 0.071]) box(head, 0.008, 0.040, 0.01, 0x3d2d2a, side * rim, 0.131, 0.127);
    }
  }
  oval(head, 0.033, 0.048, 0.036, colors.skin, 0, 0.106, 0.113);
  if (look.beard) oval(head, 0.165, 0.077, 0.081, colors.hair, 0, 0.050, 0.076);
  if (look.moustache || look.beard) box(head, 0.084, 0.017, 0.014, colors.strands, 0, 0.080, 0.114);
  box(head, 0.043, 0.010, 0.010, 0x875247, 0, 0.067, 0.113);

  const arms = [];
  const legs = [];
  for (const side of [-1, 1]) {
    const shoulder = joint(torso, side * 0.171, 0.322, 0);
    shoulder.rotation.z = side * 0.11;
    oval(shoulder, 0.137, 0.247, 0.140, colors.coat, side * 0.019, -0.092, 0);
    const elbow = joint(shoulder, side * 0.015, -0.183, 0);
    oval(elbow, 0.112, 0.170, 0.115, colors.coat, 0, -0.053, 0.023);
    box(elbow, 0.102, 0.037, 0.104, colors.cuff, 0, -0.125, 0.030);
    oval(elbow, 0.080, 0.094, 0.079, colors.skin, 0, -0.169, 0.040);
    arms.push({ shoulder, elbow });

    const hip = joint(model, side * 0.097, 0.626, 0);
    oval(hip, 0.150, 0.350, 0.149, colors.pants, 0, -0.122, 0);
    const knee = joint(hip, 0, -0.270, 0);
    oval(knee, 0.122, 0.258, 0.119, colors.pants, 0, -0.093, 0);
    const ankle = joint(knee, 0, -0.229, 0);
    oval(ankle, 0.129, 0.158, 0.137, colors.shoe, 0, -0.011, 0.012);
    box(ankle, 0.132, 0.106, 0.209, colors.shoe, 0, -0.055, 0.052);
    box(ankle, 0.139, 0.021, 0.220, colors.sole, 0, -0.116, 0.053);
    for (const z of [0.089, 0.116]) box(ankle, 0.063, 0.011, 0.012, colors.zipper, 0, -0.001, z);
    legs.push({ hip, knee, ankle });
  }

  function pose(heading, stride, walking, reduced) {
    const swing = walking && !reduced ? Math.sin(stride * 0.68) : 0;
    const opposite = [swing, -swing];
    model.rotation.y = heading;
    torso.position.y = 0.69 + Math.abs(swing) * 0.018;
    torso.rotation.y = swing * 0.050;
    for (let i = 0; i < 2; i++) {
      const value = opposite[i];
      const { hip, knee, ankle } = legs[i];
      const { shoulder, elbow } = arms[i];
      hip.rotation.x = value * 0.37;
      knee.rotation.x = Math.max(0, -value) * 0.37;
      ankle.rotation.x = -hip.rotation.x - knee.rotation.x;
      shoulder.rotation.x = -value * 0.34;
      elbow.rotation.x = -0.11 - Math.max(0, value) * 0.16;
    }
  }
  return { model, pose };
}
