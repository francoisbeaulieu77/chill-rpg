const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { build } = require('esbuild');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '..');
const hooks = String.raw`
window.mapAudit = {
  keys: Object.keys(places),
  modelsInUse: () => agents.every(agent => agent.character.model.visible && agent.character.model.children.length > 2),
  open(key) {
    const dialog = document.querySelector('#story');
    dialog.close();
    openPlace(key);
    dialog.close();
  },
  checks() {
    const origin = agents[activeAgent].root.position;
    const range = mapPlace.cell * 2.7;
    const unreachable = mapPoints.filter(point => findPath(origin, point.approach, range).distance >= range + 0.15)
      .map(point => point.name);
    const width = mapPlace.width * mapPlace.cell / 2;
    const height = mapPlace.grid.length * mapPlace.cell / 2;
    const framed = [-width, width].every(x => [-height, height].every(z => {
      const corner = new THREE.Vector3(x, -0.6, z).project(camera);
      return Math.abs(corner.x) <= 1 && Math.abs(corner.y) <= 1;
    }));
    return { unreachable, framed, count: mapPoints.length,
      spawn: agents.every(agent => canWalk(agent.root.position.x, agent.root.position.z)) };
  },
  schoolConnected() {
    const [x, z] = mapPosition(16, 8);
    return findPath(agents[activeAgent].root.position, { x, z }, 0.17).distance < 0.25;
  },
  characterScale() {
    const expected = mapPlace.actorHeight;
    return [...agents.map(agent => agent.character.model), armand].every(model => {
      const height = new THREE.Box3().setFromObject(model).getSize(new THREE.Vector3()).y;
      return Math.abs(height / expected - 1) < 0.10;
    });
  },
  cityArrows() {
    return mapPoints.every(({ target, pin }) => {
      const building = mapPlace.footprints.get(target === 'therese' ? 'triplex' : target);
      if (!building) return true;
      const direction = new THREE.Vector3(0, 1, 0).applyQuaternion(pin.quaternion);
      return direction.z < -0.99 && pin.position.z > building.z + building.depth / 2 + 0.58;
    });
  },
  wallClick() {
    const agent = agents[1];
    const oldCamera = [camera.position.clone(), camera.quaternion.clone()];
    const oldPosition = agent.root.position.clone();
    const oldWalls = mapWallBounds;
    try {
      mapScene.visible = false;
      for (const member of agents) member.root.visible = member === agent;
      camera.position.set(0, 4, 7);
      camera.lookAt(0, 0, 0);
      mapWallBounds = [new THREE.Box3(new THREE.Vector3(-2, 0, -0.1), new THREE.Vector3(2, 1.45, 0.1))];
      function selected(z) {
        agent.root.position.set(0, 0.15, z);
        agent.character.pose(0, 0, false, true);
        scene.updateMatrixWorld(true);
        camera.updateMatrixWorld(true);
        const offset = new THREE.Vector3(0, 0.63, 0);
        const point = agent.root.position.clone().add(offset).project(camera);
        const bounds = canvas.getBoundingClientRect();
        const hit = sceneHit({
          clientX: bounds.left + (point.x + 1) * bounds.width / 2,
          clientY: bounds.top + (1 - point.y) * bounds.height / 2,
        });
        for (let object = hit?.object; object; object = object.parent) if (object === agent.root) return true;
        return false;
      }
      return selected(0.26) && !selected(-0.26);
    } finally {
      mapScene.visible = true;
      for (const member of agents) member.root.visible = true;
      agent.root.position.copy(oldPosition);
      camera.position.copy(oldCamera[0]);
      camera.quaternion.copy(oldCamera[1]);
      mapWallBounds = oldWalls;
    }
  },
};
`;

async function main() {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'creancier-maps-'));
  const html = path.join(directory, 'index.html');
  const bundle = path.join(directory, 'game.bundle.js');
  let browser;
  try {
    const source = await fs.readFile(path.join(root, 'game.js'), 'utf8');
    await fs.copyFile(path.join(root, 'index.html'), html);
    await build({
      stdin: { contents: source + '\n' + hooks, resolveDir: root, sourcefile: 'game.js' },
      bundle: true, format: 'iife', loader: { '.png': 'dataurl' }, outfile: bundle,
      nodePaths: (process.env.NODE_PATH ?? '').split(path.delimiter).filter(Boolean),
    });
    browser = await chromium.launch({
      channel: process.env.GAME_TEST_BROWSER || 'msedge', args: ['--enable-unsafe-swiftshader'],
    });
    const page = await browser.newPage({ viewport: { width: 1260, height: 950 }, reducedMotion: 'reduce' });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
    await page.goto(pathToFileURL(html).href);
    assert.equal(await page.evaluate(() => mapAudit.modelsInUse()), true, 'Les Envoyés doivent être en 3D');
    const keys = await page.evaluate(() => mapAudit.keys);
    let points = 0;
    for (const key of keys) {
      await page.evaluate(key => mapAudit.open(key), key);
      const checks = await page.evaluate(() => mapAudit.checks());
      assert.equal(checks.spawn, true, key + ' : groupe sur des cases impraticables');
      assert.equal(checks.framed, true, key + ' : carte coupée');
      assert.deepEqual(checks.unreachable, [], key + ' : point inaccessible');
      if (key === 'qg') {
        assert.equal(await page.evaluate(() => mapAudit.characterScale()), true, 'Échelle des personnages au QG');
        await page.waitForFunction(() => mapAudit.wallClick(), null, { timeout: 5000 });
      } else if (key === 'ecole') {
        assert.equal(await page.evaluate(() => mapAudit.schoolConnected()), true, 'Salle de classe inaccessible');
      } else if (key === 'quebec') {
        assert.equal(await page.evaluate(() => mapAudit.cityArrows()), true, 'Flèche mal placée devant un bâtiment');
      }
      points += checks.count;
    }
    await page.setViewportSize({ width: 390, height: 844 });
    for (const key of ['qg', 'quebec', 'pensionnat', 'sept_portes']) {
      await page.evaluate(key => mapAudit.open(key), key);
      await page.waitForFunction(() => mapAudit.checks().framed, null, { timeout: 3000 });
    }
    assert.deepEqual(errors, []);
    console.log(keys.length + ' lieux, ' + points + ' interactions, cadrage mobile et clics devant/derrière un mur vérifiés.');
  } finally {
    await browser?.close();
    await fs.rm(bundle, { force: true });
    await fs.rm(html, { force: true });
    await fs.rmdir(directory);
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
