import * as THREE from 'three'
import { texGlowDisc, texNeonGrid, texArcadeScreen, texSpadeSign, texNote } from './textures.js'
import { std, glowMat, addMesh, makeGlowSprite, makeStarGeometry, makeSuitGeometry, buildBuildItem } from './models.js'
import { TAU, rand, addCircle, addBox, addFloater, enableShadows, repeatTex } from './world_common.js'

export function buildArcade(scene, world) {
  const g = new THREE.Group()
  scene.add(g)
  const dark = std('#1a1048', { roughness: 0.55, metalness: 0.25 })
  const mid = std('#2e1c7a', { roughness: 0.5, metalness: 0.25 })
  const light = std('#4833a8', { roughness: 0.45, metalness: 0.3 })

  // ambient glow pool
  const pool = new THREE.Mesh(
    new THREE.CircleGeometry(20, 48),
    new THREE.MeshBasicMaterial({ map: texGlowDisc('#ff47b8'), transparent: true, opacity: 0.28, blending: THREE.AdditiveBlending, depthWrite: false })
  )
  pool.rotation.x = -Math.PI / 2
  pool.position.set(0, 0.05, 34)
  g.add(pool)

  // neon grid platform
  const gridTex = repeatTex(texNeonGrid(), 2.2, 1.45)
  const platform = new THREE.Mesh(
    new THREE.PlaneGeometry(27, 17),
    new THREE.MeshStandardMaterial({ map: gridTex, roughness: 0.42, metalness: 0.35, color: '#bcb6ff', emissive: '#4a2cff', emissiveIntensity: 0.24 })
  )
  platform.rotation.x = -Math.PI / 2
  platform.position.set(0, 0.04, 34)
  platform.receiveShadow = true
  g.add(platform)
  // glowing border rails
  const borderDefs = [
    [-13.55, 34, 0.16, 17.3, '#ff4fc3'], [13.55, 34, 0.16, 17.3, '#53efff'],
    [0, 25.45, 27.25, 0.16, '#53efff'], [0, 42.55, 27.25, 0.16, '#ff4fc3'],
  ]
  for (const [x, z, w, d, col] of borderDefs) addMesh(g, new THREE.BoxGeometry(w, 0.1, d), glowMat(col, 1.5), x, 0.09, z)

  // ── neon entrance arch ───────────────────────────────────────
  const archZ = 22.9
  const archMat = glowMat('#ff53c7', 1.8)
  const archR = 5.4, archBase = 2.8
  addMesh(g, new THREE.TorusGeometry(archR, 0.22, 10, 48, Math.PI), archMat, 0, archBase, archZ)
  addMesh(g, new THREE.TorusGeometry(archR - 0.42, 0.06, 8, 40, Math.PI), glowMat('#62f1ff', 1.5), 0, archBase, archZ + 0.04)
  for (let i = 0; i <= 12; i++) {
    const a = (i / 12) * Math.PI
    const col = i % 2 ? '#ffe77f' : '#7df3ff'
    addMesh(g, new THREE.SphereGeometry(0.13, 8, 6), glowMat(col, 2.3), Math.cos(a) * archR, archBase + Math.sin(a) * archR, archZ + 0.02)
  }
  for (const side of [-1, 1]) {
    addMesh(g, new THREE.CylinderGeometry(0.26, 0.34, archBase + 0.1, 12), mid, side * archR, archBase / 2, archZ)
    addMesh(g, new THREE.CylinderGeometry(0.56, 0.72, 0.55, 8), dark, side * archR, 0.275, archZ)
    for (let k = 0; k < 3; k++) addMesh(g, new THREE.TorusGeometry(0.3, 0.07, 6, 16), glowMat(k % 2 ? '#62f1ff' : '#ff6bd2', 1.6), side * archR, 0.7 + k * 0.65, archZ, Math.PI / 2)
    const gl = makeGlowSprite(side < 0 ? '#ff5fce' : '#66f0ff', 5.5, 0.42); gl.position.set(side * archR, 2.8, archZ + 0.2); g.add(gl)
    addCircle(world, side * archR, archZ, 0.8)
  }
  const archSignTex = texSpadeSign('NEON ARCADE', '#140a45', '#9bf8ff', '#ff5ecb')
  const archSign = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 1.75), new THREE.MeshBasicMaterial({ map: archSignTex, side: THREE.DoubleSide, toneMapped: false }))
  archSign.position.set(0, 6.05, archZ - 0.12)
  archSign.rotation.y = Math.PI
  g.add(archSign)
  addMesh(g, new THREE.BoxGeometry(7.4, 1.95, 0.16), dark, 0, 6.05, archZ + 0.0)
  const archDiamond = addMesh(g, new THREE.OctahedronGeometry(0.46, 0), glowMat('#ffe57b', 2.1), 0, 7.85, archZ)
  addFloater(world, archDiamond, { amp: 0.1, speed: 2, phase: 0, spin: 0, spinAxis: 'z', baseRot: 0.78 })
  world.floaters[world.floaters.length - 1].noSpin = true
  const archGlow = makeGlowSprite('#ff6ad5', 14, 0.26); archGlow.position.set(0, 5.8, archZ + 0.4); g.add(archGlow)

  // ── light-up dance floor ─────────────────────────────────────
  const palette = ['#ff4fa3', '#45e8ff', '#ffd64a', '#9c6bff']
  const tiles = []
  const floorCx = 0, floorCz = 30.9
  for (let j = 0; j < 4; j++) {
    for (let i = 0; i < 4; i++) {
      const colHex = palette[(i + j * 2 + (i * j) % 3) % 4]
      const base = new THREE.Color(colHex)
      const mat = new THREE.MeshStandardMaterial({ color: base.clone().multiplyScalar(0.28), emissive: base.clone(), emissiveIntensity: 0.55, roughness: 0.28, metalness: 0.32 })
      const x = floorCx - 3.525 + i * 2.35
      const z = floorCz - 3.525 + j * 2.35
      const tile = addMesh(g, new THREE.BoxGeometry(2.14, 0.14, 2.14), mat, x, 0.12, z)
      // inset top plate for a two-tone look
      const insetMat = new THREE.MeshStandardMaterial({ color: base.clone().multiplyScalar(0.18), emissive: base.clone(), emissiveIntensity: 0.35, roughness: 0.4, metalness: 0.2 })
      addMesh(g, new THREE.BoxGeometry(1.7, 0.03, 1.7), insetMat, x, 0.2, z)
      tiles.push({ mesh: tile, inset: insetMat, mat, x, z, base: 0.55, insetBase: 0.35, hit: 0, col: base.clone(), phase: (i + j) * 0.7 })
    }
  }
  // border around dance floor
  addMesh(g, new THREE.BoxGeometry(9.8, 0.12, 0.2), glowMat('#ff5ac9', 1.5), 0, 0.12, floorCz - 4.82)
  addMesh(g, new THREE.BoxGeometry(9.8, 0.12, 0.2), glowMat('#ff5ac9', 1.5), 0, 0.12, floorCz + 4.82)
  addMesh(g, new THREE.BoxGeometry(0.2, 0.12, 9.8), glowMat('#5cefff', 1.5), -4.82, 0.12, floorCz)
  addMesh(g, new THREE.BoxGeometry(0.2, 0.12, 9.8), glowMat('#5cefff', 1.5), 4.82, 0.12, floorCz)
  world.danceTiles = tiles

  // ── arcade cabinets ──────────────────────────────────────────
  function addCabinet(x, kind, accent, label) {
    const z = 41.55
    const cg = new THREE.Group()
    cg.position.set(x, 0, z)
    cg.rotation.y = Math.PI
    cg.scale.setScalar(1.2)
    addMesh(cg, new THREE.BoxGeometry(2.1, 2.95, 1.2), dark, 0, 1.475, 0)
    addMesh(cg, new THREE.BoxGeometry(2.3, 0.5, 1.32), mid, 0, 0.25, 0)
    addMesh(cg, new THREE.BoxGeometry(1.55, 1.3, 0.07), std('#120b33', { roughness: 0.4 }), 0, 0.92, 0.62)
    for (const side of [-1, 1]) {
      addMesh(cg, new THREE.BoxGeometry(0.09, 2.75, 1.26), glowMat(accent, 1.25), side * 1.09, 1.6, 0.02)
      addMesh(cg, new THREE.BoxGeometry(0.07, 1.25, 0.85), light, side * 1.07, 2.0, 0.2)
    }
    // screen
    addMesh(cg, new THREE.BoxGeometry(1.8, 1.22, 0.14), std('#0d0828', { roughness: 0.4 }), 0, 2.25, 0.6)
    const tex = texArcadeScreen(kind)
    const screenMat = new THREE.MeshStandardMaterial({ map: tex, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 1.4, roughness: 0.2 })
    addMesh(cg, new THREE.PlaneGeometry(1.56, 0.98), screenMat, 0, 2.25, 0.68)
    // marquee
    addMesh(cg, new THREE.BoxGeometry(2.14, 0.44, 0.3), glowMat(accent, 0.9), 0, 3.36, 0.5)
    const lt = texSpadeSign(label, '#1b0e4f', '#fff2ff', accent)
    const lm = new THREE.MeshBasicMaterial({ map: lt, toneMapped: false })
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(1.95, 0.38), lm)
    sign.position.set(0, 3.36, 0.66)
    cg.add(sign)
    // control deck
    addMesh(cg, new THREE.BoxGeometry(1.95, 0.25, 0.68), std('#24155e'), 0, 1.5, 0.95, 0.22)
    addMesh(cg, new THREE.BoxGeometry(0.05, 0.3, 0.05), std('#e9e2ff'), -0.52, 1.77, 1.04)
    addMesh(cg, new THREE.SphereGeometry(0.13, 10, 8), glowMat('#ff5b8f', 1.3), -0.52, 1.94, 1.06)
    for (let b = 0; b < 3; b++) addMesh(cg, new THREE.CylinderGeometry(0.09, 0.09, 0.07, 10), glowMat(b === 0 ? '#ffe06b' : b === 1 ? '#5eefff' : '#ff78d0', 1.3), 0.05 + b * 0.32, 1.67, 1.1, 0.25, 0, 0)
    // coin slot glow
    addMesh(cg, new THREE.BoxGeometry(0.34, 0.13, 0.08), glowMat('#ffe27a', 1.4), -0.52, 1.0, 0.67)
    addMesh(cg, new THREE.BoxGeometry(0.16, 0.3, 0.06), std('#09061c'), -0.52, 0.78, 0.68)
    const cglow = makeGlowSprite(accent, 4.8, 0.24); cglow.position.set(0, 2.35, 0.9); cg.add(cglow)
    cg.traverse((o) => { if (o.isMesh) { o.castShadow = true } })
    cg.traverse((o) => { if (o.isSprite) o.castShadow = false })
    g.add(cg)
    addBox(world, x - 1.55, x + 1.55, z - 1.0, z + 1.2)
  }
  addCabinet(-8.8, 0, '#ff5fc6', 'HEART BEAT')
  addCabinet(0, 1, '#5de9ff', 'SPADE RUN')
  addCabinet(8.8, 2, '#ffd65c', 'STAR DASH')

  // ── giant boombox ────────────────────────────────────────────
  const boomer = buildBuildItem('boombox', '#ff4fa3')
  boomer.scale.setScalar(2.0)
  boomer.position.set(10.3, 0, 36.2)
  boomer.rotation.y = -0.55
  g.add(boomer)
  world.boombox = boomer
  world.danceEq = boomer.userData.eq || []
  addCircle(world, 10.3, 36.2, 2.35)
  // glow ring under the boombox
  const boomRing = new THREE.Mesh(new THREE.RingGeometry(2.2, 2.45, 40), new THREE.MeshBasicMaterial({ color: '#ff6ccf', transparent: true, opacity: 0.65, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false }))
  boomRing.rotation.x = -Math.PI / 2
  boomRing.position.set(10.3, 0.07, 36.2)
  g.add(boomRing)

  // ── big glowing heart & star signs ───────────────────────────
  const heartX = -12.2, starX = 12.2, signZ = 41.9
  for (const [x, col] of [[heartX, '#5be9ff'], [starX, '#ff6ccf']]) {
    addMesh(g, new THREE.CylinderGeometry(0.15, 0.24, 5.6, 8), mid, x, 2.8, signZ)
    addMesh(g, new THREE.CylinderGeometry(0.42, 0.55, 0.42, 8), dark, x, 0.21, signZ)
    addMesh(g, new THREE.TorusGeometry(0.34, 0.07, 6, 16), glowMat(col, 1.5), x, 5.3, signZ, Math.PI / 2)
    addCircle(world, x, signZ, 0.65)
  }
  const bigHeart = addMesh(g, makeSuitGeometry('heart', 1.22, 0.34), glowMat('#ff56b4', 1.85), heartX, 6.9, signZ - 0.1, 0, Math.PI, 0)
  const bigStar = addMesh(g, makeStarGeometry(1.35, 0.6, 0.34), glowMat('#ffe45f', 1.85), starX, 7.2, signZ - 0.1, 0, Math.PI, 0.2)
  const hglow = makeGlowSprite('#ff5dc0', 8, 0.46); hglow.position.set(heartX, 6.9, signZ); g.add(hglow)
  const sglow = makeGlowSprite('#ffe36a', 8, 0.46); sglow.position.set(starX, 7.2, signZ); g.add(sglow)
  addFloater(world, bigHeart, { amp: 0.14, speed: 1.6, phase: 0.5, spin: 0, spinAxis: 'z', baseRot: 0 })
  world.floaters[world.floaters.length - 1].noSpin = true
  addFloater(world, bigStar, { amp: 0.14, speed: 1.4, phase: 2.1, spin: 0, spinAxis: 'z', baseRot: 0.2 })
  world.floaters[world.floaters.length - 1].noSpin = true

  // ── corner neon pylons at the front ──────────────────────────
  for (const [x, col] of [[-11.0, '#5be9ff'], [11.0, '#ff6ccf']]) {
    const z = 26.4
    addMesh(g, new THREE.CylinderGeometry(0.45, 0.62, 0.45, 8), dark, x, 0.225, z)
    addMesh(g, new THREE.CylinderGeometry(0.16, 0.2, 3.8, 8), mid, x, 2.2, z)
    addMesh(g, new THREE.OctahedronGeometry(0.55, 0), glowMat(col, 2.0), x, 4.65, z)
    addMesh(g, new THREE.ConeGeometry(0.48, 0.5, 4), dark, x, 5.4, z, 0, Math.PI / 4, 0)
    const gl = makeGlowSprite(col, 5.5, 0.45); gl.position.set(x, 4.65, z); g.add(gl)
    addCircle(world, x, z, 0.65)
  }

  // ── floating gems above the dance floor ──────────────────────
  const gemCols = ['#ff68cf', '#62ecff', '#ffe37b', '#b087ff', '#74ffcf', '#ff8f6b']
  const gemDefs = [[-6.2, 6.4, 28.0], [6.4, 7.4, 28.6], [-7.4, 8.2, 35.4], [7.0, 6.8, 36.4], [0.4, 9.0, 32.6], [-3.0, 5.6, 39.4], [3.6, 5.9, 39.0]]
  gemDefs.forEach(([x, y, z], i) => {
    const gem = new THREE.Group()
    gem.position.set(x, y, z)
    const col = gemCols[i % gemCols.length]
    addMesh(gem, new THREE.OctahedronGeometry(0.52, 0), glowMat(col, 1.9), 0, 0, 0, 0, 0, 0, 1, 1.35, 1)
    addMesh(gem, new THREE.TorusGeometry(0.85, 0.04, 6, 24), glowMat(col, 1.4), 0, 0, 0, Math.PI / 2, 0, 0)
    const gl = makeGlowSprite(col, 3.2, 0.35); gem.add(gl)
    g.add(gem)
    addFloater(world, gem, { amp: 0.35, speed: 1.1 + i * 0.1, phase: i * 1.3, spin: 0.8, spinAxis: 'y' })
  })

  // ── rising music notes around the boombox ────────────────────
  const noteTex = texNote('#ffffff')
  const noteCols = ['#a3f8ff', '#ff8ddb', '#fff09a', '#c3a6ff']
  world.notes = []
  for (let i = 0; i < 9; i++) {
    const mat = new THREE.SpriteMaterial({ map: noteTex, color: noteCols[i % 4], transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })
    const s = new THREE.Sprite(mat)
    const x0 = 10.3 + rand(-2.6, 2.6), z0 = 36.2 + rand(-2.2, 2.2)
    s.position.set(x0, 3.0, z0)
    s.scale.set(1.15, 1.15, 1)
    g.add(s)
    world.notes.push({ sprite: s, mat, phase: i / 9, x0, z0, wob: rand(0.5, 1.2), wobS: rand(0.7, 1.6) })
  }

  enableShadows(g, true, false)
  g.traverse((o) => { if (o.isSprite || o.isPoints) o.castShadow = false })
  return g
}
