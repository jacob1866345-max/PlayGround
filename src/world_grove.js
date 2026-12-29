import * as THREE from 'three'
import { texGlowDisc, texLollipopSwirl } from './textures.js'
import { std, glowMat, addMesh, makeGlowSprite, glowTexture, buildBuildItem } from './models.js'
import { TAU, rand, addCircle, enableShadows, cylinderBetween, addFloater } from './world_common.js'

export function buildGrove(scene, world) {
  const g = new THREE.Group()
  g.position.set(-29, 0, 1)
  scene.add(g)
  const mint = glowMat('#7cffd8', 1.4)
  const pinkGlow = glowMat('#ff79c8', 1.4)

  // ground glow + ring
  const disc = new THREE.Mesh(
    new THREE.CircleGeometry(17.5, 48),
    new THREE.MeshBasicMaterial({ map: texGlowDisc('#45efd0'), transparent: true, opacity: 0.3, blending: THREE.AdditiveBlending, depthWrite: false })
  )
  disc.rotation.x = -Math.PI / 2
  disc.position.y = 0.045
  g.add(disc)
  addMesh(g, new THREE.TorusGeometry(16.2, 0.09, 6, 72), glowMat('#8cffe2', 1.2), 0, 0.06, 0, Math.PI / 2)

  // ── candy-cane arch at the path entrance ─────────────────────
  const arch = new THREE.Group()
  arch.position.set(8.2, 0, 1) // local to grove group → world x = -20.8
  const archMat = std('#ff6fb7', { roughness: 0.35, emissive: '#ff2f96', emissiveIntensity: 0.45, metalness: 0.1 })
  const pts = [
    new THREE.Vector3(0, 0, -2.9), new THREE.Vector3(0, 2.4, -2.9), new THREE.Vector3(0, 4.8, -2.5),
    new THREE.Vector3(0, 5.8, -1.3), new THREE.Vector3(0, 6.2, 0), new THREE.Vector3(0, 5.8, 1.3),
    new THREE.Vector3(0, 4.8, 2.5), new THREE.Vector3(0, 2.4, 2.9), new THREE.Vector3(0, 0, 2.9),
  ]
  const curve = new THREE.CatmullRomCurve3(pts)
  const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 56, 0.27, 9, false), archMat)
  arch.add(tube)
  for (let i = 0; i < 16; i++) {
    const p = curve.getPointAt(i / 15)
    const col = i % 2 ? '#fff4ff' : '#8dffe3'
    const bead = new THREE.Mesh(new THREE.SphereGeometry(0.33, 10, 8), glowMat(col, 1.3))
    bead.position.copy(p)
    arch.add(bead)
  }
  const archGlow = makeGlowSprite('#ff7cc9', 9, 0.28); archGlow.position.set(0, 6.0, 0); arch.add(archGlow)
  arch.traverse((o) => { if (o.isMesh) o.castShadow = true })
  g.add(arch)
  addCircle(world, -20.8, 1 - 2.9, 0.65)
  addCircle(world, -20.8, 1 + 2.9, 0.65)

  // ── giant candy-floss tree at the heart of the grove ─────────
  const heartTree = new THREE.Group()
  heartTree.position.set(-1.2, 0, -0.4)
  addMesh(heartTree, new THREE.CylinderGeometry(0.55, 0.95, 5.0, 10), std('#5a3786', { roughness: 0.65 }), 0, 2.5, 0)
  for (let i = 0; i < 4; i++) addMesh(heartTree, new THREE.TorusGeometry(0.66 + i * 0.05, 0.09, 6, 16), i % 2 ? mint : pinkGlow, 0, 0.9 + i * 1.0, 0, Math.PI / 2)
  const puffs = [
    [0, 6.6, 0, 2.45, '#ff86ca'], [-1.8, 5.9, 0.5, 1.75, '#67e8ff'], [1.75, 6.1, -0.35, 1.7, '#b190ff'],
    [0.25, 8.2, 0.15, 1.45, '#ffb0dd'], [-0.35, 5.1, 1.6, 1.25, '#8df4d6'], [0.45, 5.7, -1.55, 1.15, '#ffd76a'],
  ]
  for (const [x, y, z, r, col] of puffs) {
    const mat = std(col, { roughness: 0.78, emissive: col, emissiveIntensity: 0.2 })
    addMesh(heartTree, new THREE.IcosahedronGeometry(r, 2), mat, x, y, z, rand(0, 3), rand(0, 3), 0)
  }
  // fairy lights woven around the crown
  for (let i = 0; i < 26; i++) {
    const a = i * 2.39996
    const rr = 2.5 + Math.sin(i * 1.7) * 0.7
    addMesh(heartTree, new THREE.SphereGeometry(0.11, 8, 6), glowMat(i % 3 === 0 ? '#fff6b0' : i % 3 === 1 ? '#9afbe4' : '#ffb4e2', 2.2), Math.cos(a) * rr, 6.3 + Math.sin(i * 2.1) * 1.5, Math.sin(a) * rr)
  }
  const treeGlow = makeGlowSprite('#ff8fd4', 15, 0.34); treeGlow.position.set(0, 6.3, 0); heartTree.add(treeGlow)
  heartTree.traverse((o) => { if (o.isMesh) o.castShadow = true })
  g.add(heartTree)
  addCircle(world, -30.2, 0.6, 1.7)

  // ── swirly lollipop trees ────────────────────────────────────
  const swirls = [
    [5.6, 8.4, '#ff69b8'], [-2.2, 10.2, '#5fe6ff'], [-9.4, 6.6, '#b07cff'],
    [-10.0, -4.0, '#ff7ac6'], [-4.5, -9.0, '#7dffd6'], [3.6, -8.4, '#ffd65c'], [6.4, -3.6, '#ff77d0'],
  ]
  for (const [x, z, col] of swirls) {
    const tg = new THREE.Group()
    tg.position.set(x, 0, z)
    tg.rotation.y = rand(-0.4, 0.4)
    const h = rand(3.3, 4.1)
    addMesh(tg, new THREE.CylinderGeometry(0.15, 0.2, h, 8), std('#fff0fb', { roughness: 0.45 }), 0, h / 2, 0)
    for (let i = 0; i < 4; i++) addMesh(tg, new THREE.TorusGeometry(0.2 + i * 0.005, 0.045, 6, 14), glowMat(col, 1.1), 0, 0.7 + i * (h / 5), 0, Math.PI / 2)
    const tex = texLollipopSwirl(col, '#fff3fc')
    const faceMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.36, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 0.22 })
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(1.24, 1.24, 0.3, 28), [std(col), faceMat, faceMat])
    disc.position.y = h + 0.7
    disc.rotation.x = Math.PI / 2
    tg.add(disc)
    const rim = new THREE.Mesh(new THREE.TorusGeometry(1.27, 0.13, 8, 32), glowMat(col, 1.25))
    rim.position.y = h + 0.7
    tg.add(rim)
    const gl = makeGlowSprite(col, 5.4, 0.3); gl.position.y = h + 0.7; tg.add(gl)
    tg.traverse((o) => { if (o.isMesh) o.castShadow = true })
    g.add(tg)
    addCircle(world, -29 + x, 1 + z, 0.72)
    addFloater(world, gl, { amp: 0.12, speed: 1.2, phase: rand(0, 6) })
  }

  // ── fluffy cotton-candy trees around the edge ────────────────
  const fluffCols = [['#ff8bd0', '#69e9ff', '#b896ff'], ['#6fe6ff', '#b58cff', '#ff9bd5'], ['#ff9ccf', '#ffe083', '#ff6fb5'], ['#93f4dc', '#ff8bd0', '#7ddcff']]
  const fluffPos = [[6.4, 12.2], [-1.2, 13.8], [-11.4, 10.6], [-12.0, -6.2], [0.8, -12.4], [7.2, -10.0]]
  fluffPos.forEach(([x, z], i) => {
    const tg = new THREE.Group()
    tg.position.set(x, 0, z)
    addMesh(tg, new THREE.CylinderGeometry(0.32, 0.58, 3.3, 8), std('#4a2c78', { roughness: 0.7 }), 0, 1.65, 0)
    const cols = fluffCols[i % fluffCols.length]
    const defs = [[0, 4.5, 0, 1.55, cols[0]], [-1.0, 4.15, 0.35, 1.15, cols[1]], [1.0, 4.3, -0.2, 1.2, cols[2]], [0.15, 5.35, 0.15, 1.05, cols[1]]]
    for (const [px, py, pz, r, col] of defs) {
      addMesh(tg, new THREE.IcosahedronGeometry(r, 2), std(col, { roughness: 0.8, emissive: col, emissiveIntensity: 0.16 }), px, py, pz, rand(0, 3), rand(0, 3), 0)
    }
    const gl = makeGlowSprite(cols[0], 7.5, 0.25); gl.position.y = 4.6; tg.add(gl)
    tg.traverse((o) => { if (o.isMesh) o.castShadow = true })
    g.add(tg)
    addCircle(world, -29 + x, 1 + z, 1.05)
  })

  // ── giant mushrooms ──────────────────────────────────────────
  const mushrooms = [[3.2, 3.6, '#ff5c98'], [-4.6, 4.2, '#8f6bff'], [2.8, -4.2, '#ff7b6b'], [-6.8, -1.8, '#49d9e8']]
  for (const [x, z, col] of mushrooms) {
    const tg = new THREE.Group()
    tg.position.set(x, 0, z)
    addMesh(tg, new THREE.CylinderGeometry(0.24, 0.4, 1.15, 10), std('#ffe8f7', { roughness: 0.55 }), 0, 0.575, 0)
    const cap = addMesh(tg, new THREE.SphereGeometry(1.02, 16, 10, 0, TAU, 0, Math.PI / 2), std(col, { roughness: 0.45, emissive: col, emissiveIntensity: 0.35 }), 0, 1.08, 0, 0, 0, 0, 1, 0.72, 1)
    const rnd = (s) => { const v = Math.sin(s * 91.7 + x * 13.1) * 43758.5453; return v - Math.floor(v) }
    for (let i = 0; i < 6; i++) {
      const a = rnd(i) * TAU, r = 0.25 + rnd(i + 9) * 0.58
      addMesh(tg, new THREE.SphereGeometry(0.11 + rnd(i + 4) * 0.05, 8, 6), std('#fff4fb', { emissive: '#ffffff', emissiveIntensity: 0.3 }), Math.cos(a) * r, 1.08 + Math.sqrt(Math.max(0.05, 1 - r * r)) * 0.72, Math.sin(a) * r, 0, 0, 0, 1, 0.45, 1)
    }
    const gl = makeGlowSprite(col, 4, 0.22); gl.position.y = 1.4; tg.add(gl)
    tg.traverse((o) => { if (o.isMesh) o.castShadow = true })
    g.add(tg)
    addCircle(world, -29 + x, 1 + z, 0.65)
  }

  // ── scattered crystals + glowing blooms ──────────────────────
  const crystalSpots = [[-7.6, 2.6, '#5fe8ff'], [4.4, -6.4, '#ff6fc8'], [-7.2, -7.6, '#b98cff'], [8.8, 1.6, '#8dffd4'], [-2.4, -6.6, '#ffd45c']]
  crystalSpots.forEach(([x, z, col], i) => {
    const cr = buildBuildItem('crystal', col)
    cr.position.set(-29 + x, 0, 1 + z)
    cr.scale.setScalar(0.85 + (i % 2) * 0.2)
    cr.rotation.y = i * 1.3
    g.add(cr)
  })
  for (let i = 0; i < 36; i++) {
    const a = rand(0, TAU), r = rand(3.5, 15)
    const x = Math.cos(a) * r, z = Math.sin(a) * r
    if (Math.abs(x - 8.2) < 1.2) continue
    const col = ['#ff9bd5', '#8ff4dd', '#ffe487', '#bda2ff'][i % 4]
    const bob = new THREE.Group()
    bob.position.set(x, 0, z)
    addMesh(bob, new THREE.CylinderGeometry(0.025, 0.03, 0.5, 5), std('#7d5ab5'), 0, 0.25, 0)
    addMesh(bob, new THREE.SphereGeometry(0.13, 8, 6), glowMat(col, 1.9), 0, 0.56, 0)
    g.add(bob)
  }

  // ── fireflies ────────────────────────────────────────────────
  const COUNT = 90
  const positions = new Float32Array(COUNT * 3)
  const seeds = []
  for (let i = 0; i < COUNT; i++) {
    seeds.push({ x: rand(-15, 15), y: rand(0.8, 8.5), z: rand(-15, 15), p: rand(0, TAU), s: rand(0.3, 0.9), r: rand(0.2, 0.8) })
    positions[i * 3] = seeds[i].x; positions[i * 3 + 1] = seeds[i].y; positions[i * 3 + 2] = seeds[i].z
  }
  const fgeo = new THREE.BufferGeometry()
  fgeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  const fmat = new THREE.PointsMaterial({ map: glowTexture(), color: '#d8ffe9', size: 0.5, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true, fog: false })
  const fireflies = new THREE.Points(fgeo, fmat)
  fireflies.frustumCulled = false
  g.add(fireflies)
  world.groveFireflies = { points: fireflies, seeds, positions, geometry: fgeo }

  enableShadows(g, true, false)
  g.traverse((o) => { if (o.isSprite || o.isPoints) o.castShadow = false })
  return g
}
