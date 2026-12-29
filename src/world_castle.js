import * as THREE from 'three'
import { texRoseWindow, texCard, texBanner, texCardBack } from './textures.js'
import { std, glowMat, addMesh, makeGlowSprite, makeSuitGeometry, makeStarGeometry } from './models.js'
import { TAU, rand, addBox, addCircle, addFloater, enableShadows, cylinderBetween } from './world_common.js'

export function buildCastle(scene, world) {
  const g = new THREE.Group()
  scene.add(g)
  world.bannerSway = []

  const stone = std('#1f1252', { roughness: 0.72, metalness: 0.12 })
  const stoneDark = std('#170c40', { roughness: 0.78, metalness: 0.1 })
  const stoneMid = std('#2b1a6d', { roughness: 0.68, metalness: 0.14 })
  const stoneLight = std('#3d2b93', { roughness: 0.6, metalness: 0.18 })
  const trim = std('#ffd067', { roughness: 0.32, metalness: 0.55, emissive: '#ffae38', emissiveIntensity: 0.3 })
  const roofPink = std('#c23290', { roughness: 0.48, metalness: 0.18, emissive: '#6f1159', emissiveIntensity: 0.3 })
  const roofBlue = std('#4d34c4', { roughness: 0.48, metalness: 0.2, emissive: '#231173', emissiveIntensity: 0.35 })
  const roofViolet = std('#7436cf', { roughness: 0.5, metalness: 0.18, emissive: '#3a147d', emissiveIntensity: 0.3 })
  const winGold = glowMat('#ffe190', 1.35)
  const winCyan = glowMat('#86f3ff', 1.3)
  const winPink = glowMat('#ff86d8', 1.3)

  // ── main keep ───────────────────────────────────────────────
  addMesh(g, new THREE.BoxGeometry(22, 24, 12), stone, 0, 12, -62)
  addMesh(g, new THREE.BoxGeometry(23.2, 0.8, 13.2), stoneLight, 0, 24.1, -62)
  addMesh(g, new THREE.BoxGeometry(22.6, 0.5, 12.6), stoneLight, 0, 12.4, -62)
  // buttress pilasters on the facade
  for (const x of [-10.3, -3.95 + 0, 10.3]) {
    if (x === 0) continue
    addMesh(g, new THREE.BoxGeometry(1.5, 24, 1.1), stoneMid, x, 12, -55.85)
    addMesh(g, new THREE.BoxGeometry(1.8, 1.0, 1.3), stoneLight, x, 24.2, -55.85)
    addMesh(g, new THREE.BoxGeometry(1.8, 0.6, 1.3), trim, x, 23.6, -55.85)
  }
  for (const x of [-9.2, -7.0, -4.6, -2.2, 2.2, 4.6, 7.0, 9.2]) {
    if (Math.abs(x) < 4.0) continue
    addMesh(g, new THREE.BoxGeometry(1.25, 1.35, 1.05), stoneMid, x, 25.1, -56.4)
  }
  for (const x of [-9.8, -5.9, 0, 5.9, 9.8]) {
    addMesh(g, new THREE.BoxGeometry(1.35, 1.5, 1.1), stoneMid, x, 25.15, -56.3)
  }
  // hip roof + central spire
  addMesh(g, new THREE.ConeGeometry(11.2, 8.5, 4), roofBlue, 0, 24.5 + 4.25, -62.2, 0, Math.PI / 4, 0)
  addMesh(g, new THREE.CylinderGeometry(2.9, 3.6, 6.5, 10), stoneMid, 0, 28.4, -62.2)
  addMesh(g, new THREE.TorusGeometry(3.15, 0.28, 8, 24), trim, 0, 31.65, -62.2, Math.PI / 2)
  addMesh(g, new THREE.ConeGeometry(4.15, 10.5, 10), roofViolet, 0, 31.8 + 5.25, -62.2)
  addMesh(g, new THREE.SphereGeometry(0.62, 10, 8), trim, 0, 42.45, -62.2)
  addMesh(g, new THREE.CylinderGeometry(0.06, 0.06, 3.2, 6), trim, 0, 44.2, -62.2)
  const topStar = addMesh(g, makeStarGeometry(1.25, 0.55, 0.35), glowMat('#ffe68a', 2.2), 0, 46.2, -62.2)
  const topGlow = makeGlowSprite('#ffd66f', 12, 0.55); topGlow.position.set(0, 46.2, -62.2); g.add(topGlow)
  world.topStar = topStar

  // ── side wings ───────────────────────────────────────────────
  for (const side of [-1, 1]) {
    const wx = side * 21
    addMesh(g, new THREE.BoxGeometry(9, 15, 9), stoneDark, wx, 7.5, -62)
    addMesh(g, new THREE.BoxGeometry(9.8, 0.7, 9.8), stoneLight, wx, 15.05, -62)
    addMesh(g, new THREE.BoxGeometry(9.4, 0.45, 9.4), trim, wx, 14.55, -62)
    for (const dx of [-3.4, 0, 3.4]) addMesh(g, new THREE.BoxGeometry(1.3, 1.3, 1.0), stoneMid, wx + dx, 16.0, -57.6)
    // small gabled roof piece
    addMesh(g, new THREE.ConeGeometry(5.6, 5.5, 4), side < 0 ? roofPink : roofBlue, wx, 18.4, -62.4, 0, Math.PI / 4, 0)
    // wing windows
    for (const dx of [-2.2, 2.2]) for (const wy of [7.4, 11.2]) {
      addMesh(g, new THREE.BoxGeometry(1.25, 2.55, 0.24), stoneLight, wx + dx, wy, -57.46)
      addMesh(g, new THREE.PlaneGeometry(0.82, 2.05), wy > 9 ? winCyan : winGold, wx + dx, wy, -57.31)
    }
  }

  // ── gate + sealed arch ───────────────────────────────────────
  const archShape = new THREE.Shape()
  archShape.moveTo(-4.05, 0)
  archShape.lineTo(-4.05, 5.6)
  archShape.absarc(0, 5.6, 4.05, Math.PI, 0, true)
  archShape.lineTo(4.05, 0)
  archShape.closePath()
  const archGeo = new THREE.ExtrudeGeometry(archShape, { depth: 0.45, bevelEnabled: false, curveSegments: 24 })
  addMesh(g, archGeo, std('#090617', { roughness: 0.85 }), 0, 0, -56.1)
  // inner portal shimmer
  const portalMat = new THREE.MeshBasicMaterial({ color: '#2a0d64', toneMapped: false })
  addMesh(g, new THREE.PlaneGeometry(6.9, 8.2), portalMat, 0, 5.35, -55.58)
  addMesh(g, new THREE.CircleGeometry(3.45, 32, 0, Math.PI), portalMat, 0, 9.45, -55.57)
  // glowing seal bars
  const sealMat = glowMat('#ff59c5', 1.8)
  for (const x of [-2.3, -1.15, 0, 1.15, 2.3]) {
    const top = Math.sqrt(Math.max(0.1, 3.45 * 3.45 - x * x)) + 9.45
    const bottom = 1.3
    addMesh(g, new THREE.BoxGeometry(0.13, top - bottom, 0.12), sealMat, x, (top + bottom) / 2, -55.5)
  }
  for (const [y, hw] of [[2.4, 3.25], [5.2, 3.25], [7.6, 3.05], [10.0, 2.35]]) {
    addMesh(g, new THREE.BoxGeometry(hw * 2, 0.13, 0.12), sealMat, 0, y, -55.49)
  }
  const gateSpade = addMesh(g, makeSuitGeometry('spade', 0.72, 0.16), glowMat('#ffe57c', 2.0), 0, 6.9, -55.34)
  // arch surround
  addMesh(g, new THREE.TorusGeometry(4.48, 0.32, 8, 30, Math.PI), trim, 0, 5.6, -55.62)
  for (const side of [-1, 1]) {
    addMesh(g, new THREE.BoxGeometry(0.64, 5.6, 0.62), trim, side * 4.48, 2.8, -55.62)
    addMesh(g, new THREE.BoxGeometry(0.94, 0.45, 0.86), stoneLight, side * 4.48, 0.22, -55.62)
    addMesh(g, new THREE.BoxGeometry(1.0, 0.5, 0.9), stoneLight, side * 4.48, 5.6, -55.62)
  }
  addMesh(g, new THREE.TorusGeometry(4.5, 0.22, 8, 32, Math.PI), stoneLight, 0, 5.6, -55.88)

  // ── rose window ───────────────────────────────────────────────
  const roseTex = texRoseWindow()
  const roseMat = new THREE.MeshStandardMaterial({ map: roseTex, emissiveMap: roseTex, emissive: '#ffffff', emissiveIntensity: 1.05, roughness: 0.3, metalness: 0.1 })
  const rose = new THREE.Mesh(new THREE.CircleGeometry(2.95, 40), roseMat)
  rose.position.set(0, 17.4, -55.84)
  g.add(rose)
  addMesh(g, new THREE.TorusGeometry(3.15, 0.3, 10, 44), trim, 0, 17.4, -55.78)
  addMesh(g, new THREE.TorusGeometry(3.62, 0.2, 8, 44), stoneLight, 0, 17.4, -55.86)
  world.roseWindow = rose
  const roseGlow = makeGlowSprite('#ff9fdf', 14, 0.4); roseGlow.position.set(0, 17.4, -55.2); g.add(roseGlow)
  // flanking lancet windows
  for (const side of [-1, 1]) {
    addMesh(g, new THREE.BoxGeometry(1.5, 3.9, 0.26), stoneLight, side * 7.7, 18.0, -55.88)
    addMesh(g, new THREE.BoxGeometry(0.94, 3.2, 0.1), winPink, side * 7.7, 18.0, -55.72)
    addMesh(g, new THREE.ConeGeometry(0.68, 0.85, 4), stoneLight, side * 7.7, 20.25, -55.9, 0, Math.PI / 4, 0)
    addMesh(g, new THREE.BoxGeometry(1.5, 2.6, 0.24), stoneLight, side * 6.9, 10.4, -55.9)
    addMesh(g, new THREE.BoxGeometry(0.92, 2.0, 0.1), winGold, side * 6.9, 10.4, -55.74)
  }

  // ── grand stairs ─────────────────────────────────────────────
  for (let i = 0; i < 5; i++) {
    const top = 0.22 * (i + 1)
    const z = -50.7 - i * 1.1
    addMesh(g, new THREE.BoxGeometry(14.9, top, 1.1), i % 2 ? stoneMid : stoneLight, 0, top / 2, z)
    addMesh(g, new THREE.BoxGeometry(15.06, 0.05, 0.1), i % 2 ? trim : glowMat('#64edff', 0.92), 0, top + 0.01, z + 0.5)
  }
  for (const side of [-1, 1]) {
    cylinderBetween(g, [side * 7.65, 0.32, -50.1], [side * 7.65, 1.2, -55.7], 0.085, glowMat('#65efff', 1.35))
    cylinderBetween(g, [side * 8.25, 0.15, -50.1], [side * 8.25, 1.0, -55.7], 0.24, stoneLight)
  }

  // ── towers ────────────────────────────────────────────────────
  function addTower(x, z, r, h, roofH, roofMat, windows, base = 0) {
    const tg = new THREE.Group()
    tg.position.set(x, 0, z)
    g.add(tg)
    addMesh(tg, new THREE.CylinderGeometry(r * 1.16, r * 1.3, 3.2, 14), stoneDark, 0, 1.6, 0)
    addMesh(tg, new THREE.CylinderGeometry(r, r * 1.08, h, 14), stoneMid, 0, h / 2, 0)
    addMesh(tg, new THREE.CylinderGeometry(r * 1.12, r * 1.04, 0.6, 14), stoneLight, 0, h - 4.8, 0)
    addMesh(tg, new THREE.TorusGeometry(r * 1.16, 0.3, 8, 24), stoneLight, 0, h, 0, Math.PI / 2)
    addMesh(tg, new THREE.TorusGeometry(r * 1.15, 0.12, 6, 24), trim, 0, h - 0.65, 0, Math.PI / 2)
    // conical roof
    addMesh(tg, new THREE.ConeGeometry(r * 1.34, roofH, 14), roofMat, 0, h + roofH / 2 - 0.15, 0)
    addMesh(tg, new THREE.TorusGeometry(r * 1.31, 0.14, 6, 24), trim, 0, h + 0.05, 0, Math.PI / 2)
    addMesh(tg, new THREE.SphereGeometry(r * 0.28, 8, 6), trim, 0, h + roofH * 0.86, 0)
    addMesh(tg, new THREE.CylinderGeometry(0.05, 0.05, roofH * 0.6, 6), trim, 0, h + roofH + roofH * 0.18, 0)
    // flag
    const flagShape = new THREE.Shape()
    flagShape.moveTo(0, 0.7); flagShape.lineTo(2.1, 0.15); flagShape.lineTo(0, -0.45); flagShape.closePath()
    const flag = new THREE.Mesh(new THREE.ShapeGeometry(flagShape), new THREE.MeshStandardMaterial({ color: roofMat === roofBlue ? '#ff6ac0' : '#ffd86a', side: THREE.DoubleSide, roughness: 0.55, emissive: roofMat === roofBlue ? '#b12685' : '#b27a18', emissiveIntensity: 0.4 }))
    flag.position.set(0.05, h + roofH + roofH * 0.36, 0)
    tg.add(flag); world.bannerSway.push({ obj: flag, phase: rand(0, 6), axis: 'y', amp: 0.28 })
    // arched windows around the tower shaft
    for (const w of windows) {
      const ang = w.a, wy = w.y, ww = w.w || 0.82, wh = w.h || 2.0
      const px = Math.sin(ang) * (r * (wy > h * 0.6 ? 0.93 : 1.01) + 0.03)
      const pz = Math.cos(ang) * (r * (wy > h * 0.6 ? 0.93 : 1.01) + 0.03)
      const frame = addMesh(tg, new THREE.BoxGeometry(ww + 0.32, wh + 0.34, 0.2), stoneLight, px, wy, pz, 0, ang, 0)
      const pane = addMesh(tg, new THREE.PlaneGeometry(ww, wh), w.mat || winGold, px + Math.sin(ang) * 0.11, wy, pz + Math.cos(ang) * 0.11, 0, ang, 0)
      addMesh(tg, new THREE.BoxGeometry(0.08, wh, 0.06), stoneDark, px + Math.sin(ang) * 0.17, wy, pz + Math.cos(ang) * 0.17, 0, ang, 0)
      // pointed hood
      addMesh(tg, new THREE.ConeGeometry(ww * 0.72, 0.72, 4), stoneLight, px + Math.sin(ang) * 0.06, wy + wh / 2 + 0.34, pz + Math.cos(ang) * 0.06, 0, ang + Math.PI / 4, 0)
    }
    return tg
  }

  // front twin towers (proud of the facade)
  for (const side of [-1, 1]) {
    addTower(side * 14.5, -56.7, 3.1, 27, 9.6, roofPink, [
      { a: 0, y: 13.4, mat: winGold }, { a: 0, y: 19.4, mat: winCyan }, { a: side * -0.62, y: 16.2, mat: winGold }, { a: side * 0.62, y: 16.2, mat: winPink },
      { a: side * -0.55, y: 22.4, mat: winGold, w: 0.7, h: 1.6 },
    ])
  }
  // rear cathedral towers
  addTower(-23.5, -63.8, 2.75, 37, 11, roofBlue, [
    { a: 0.25, y: 20.5, mat: winCyan, w: 0.75, h: 2.3 }, { a: 0.25, y: 27.2, mat: winGold, w: 0.75, h: 2.1 }, { a: 0.25, y: 32.8, mat: winPink, w: 0.65, h: 1.7 },
  ])
  addTower(23.5, -63.8, 2.75, 37, 11, roofPink, [
    { a: -0.25, y: 20.5, mat: winGold, w: 0.75, h: 2.3 }, { a: -0.25, y: 27.2, mat: winCyan, w: 0.75, h: 2.1 }, { a: -0.25, y: 32.8, mat: winGold, w: 0.65, h: 1.7 },
  ])
  // outer slim towers
  for (const side of [-1, 1]) {
    addTower(side * 31, -59.5, 2.25, 21, 8.2, side < 0 ? roofViolet : roofPink, [
      { a: 0, y: 11.2, mat: winCyan }, { a: 0, y: 16.4, mat: winGold },
    ])
  }

  // ── banners ───────────────────────────────────────────────────
  function addBanner(suit, worldX, worldY, worldZ, w, h, bg, fg) {
    const pivot = new THREE.Group()
    pivot.position.set(worldX, worldY, worldZ)
    const tex = texBanner(suit, bg, fg)
    const mat = new THREE.MeshStandardMaterial({ map: tex, transparent: true, alphaTest: 0.25, side: THREE.DoubleSide, roughness: 0.7, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 0.16 })
    const cloth = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat)
    cloth.position.set(0, -h / 2 - 0.1, 0.1)
    pivot.add(cloth)
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, w + 0.55, 8), trim)
    rod.rotation.z = Math.PI / 2; rod.position.y = 0.02
    pivot.add(rod)
    for (const s of [-1, 1]) {
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), trim)
      cap.position.set(s * (w / 2 + 0.32), 0.02, 0); pivot.add(cap)
    }
    g.add(pivot)
    world.bannerSway.push({ obj: pivot, phase: rand(0, 6), axis: 'x', amp: 0.055 })
  }
  addBanner('heart', -5.75, 10.6, -55.84, 2.0, 5.0, '#a4297f', '#ffe3a0')
  addBanner('spade', 5.75, 10.6, -55.84, 2.0, 5.0, '#3d2bb0', '#ffe3a0')
  addBanner('diamond', -21, 14.3, -57.42, 2.3, 5.4, '#5a279e', '#9ff5ff')
  addBanner('club', 21, 14.3, -57.42, 2.3, 5.4, '#9b286f', '#ffe3a0')
  addBanner('club', -24.2, 16.4, -57.25, 1.5, 3.8, '#3b2a9e', '#a6ffaf')
  addBanner('heart', 24.2, 16.4, -57.25, 1.5, 3.8, '#3b2a9e', '#ffe3a0')

  // ── giant fanned cards behind the roof ───────────────────────
  const fanDefs = [
    ['diamond', -11.2, 36.2, -64.8, -0.48, '#d4f8ff'],
    ['heart', -5.8, 39.2, -65.3, -0.24, '#ffe5f4'],
    ['spade', 0, 40.8, -65.7, 0, '#fff2dc'],
    ['club', 5.8, 39.2, -65.3, 0.24, '#e7dcff'],
    ['diamond', 11.2, 36.2, -64.8, 0.48, '#ffe2f3'],
  ]
  fanDefs.forEach(([suit, x, y, z, rz, bg], i) => {
    const tex = texCard(suit, bg)
    const face = new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide, toneMapped: false })
    const back = new THREE.MeshBasicMaterial({ map: texCardBack('#4a279e', '#ff86d6'), side: THREE.DoubleSide, toneMapped: false })
    const card = new THREE.Mesh(new THREE.PlaneGeometry(5.5, 7.8), face)
    card.position.set(x, y, z)
    card.rotation.z = rz
    g.add(card)
    const shadowCard = new THREE.Mesh(new THREE.BoxGeometry(5.65, 7.95, 0.16), back)
    shadowCard.position.copy(card.position); shadowCard.rotation.copy(card.rotation); shadowCard.position.z -= 0.12
    g.add(shadowCard)
    world.floaters.push({ obj: card, baseY: y, amp: 0.35, speed: 0.5 + i * 0.07, phase: 2.2 + i * 1.1, spin: 0, spinAxis: 'z', baseRot: rz })
  })

  // ── floating cards / crystals around the facade ──────────────
  const floatCards = [
    ['spade', -18.5, 19.2, -51.0, 0.4, '#ffe0f5', 2.1, 2.9], ['heart', 18.2, 23.5, -52.5, -0.35, '#ffe8cc', 2.3, 3.2],
    ['diamond', -11.6, 30.2, -51.0, 0.22, '#d6f8ff', 1.8, 2.5], ['club', 12.4, 30.6, -51.0, -0.25, '#e8dcff', 1.8, 2.5],
    ['heart', -25.5, 13.0, -51.5, 0.5, '#ffe4f6', 1.5, 2.1], ['spade', 26.8, 15.8, -52.5, 0.25, '#fff0dd', 1.6, 2.2],
    ['diamond', 6.4, 24.2, -50.4, -0.2, '#e2faff', 1.3, 1.8], ['heart', -6.7, 23.6, -50.6, 0.3, '#ffe4f6', 1.3, 1.8],
  ]
  floatCards.forEach(([suit, x, y, z, rz, bg, w, h], i) => {
    const tex = texCard(suit, bg)
    const mat = new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide, toneMapped: false })
    const card = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat)
    card.position.set(x, y, z)
    card.rotation.set(rand(-0.15, 0.15), rand(-0.3, 0.3), rz)
    g.add(card)
    addFloater(world, card, { amp: 0.45, speed: 0.7 + i * 0.08, phase: i * 1.7, spin: (i % 2 ? 1 : -1) * 0.35, spinAxis: 'y', baseRot: card.rotation.y })
    world.floaters[world.floaters.length - 1].cardTilt = rz
  })

  // ── flanking sentinel spades on plinths ──────────────────────
  for (const side of [-1, 1]) {
    addMesh(g, new THREE.BoxGeometry(2.1, 1.6, 2.1), stoneDark, side * 10.6, 0.8, -55.5)
    addMesh(g, new THREE.BoxGeometry(2.4, 0.3, 2.4), stoneLight, side * 10.6, 1.7, -55.5)
    const cr = new THREE.Group()
    cr.position.set(side * 10.6, 4.0, -55.5)
    addMesh(cr, makeSuitGeometry('spade', 1.05, 0.42), glowMat(side < 0 ? '#ff6bcb' : '#68efff', 1.5), 0, 0, 0)
    addMesh(cr, new THREE.TorusGeometry(1.55, 0.06, 6, 28), glowMat(side < 0 ? '#68efff' : '#ff6bcb', 1.5), 0, 0, 0, 1.15, 0.2, 0)
    const gl = makeGlowSprite(side < 0 ? '#ff6bcb' : '#68efff', 6.5, 0.4); cr.add(gl)
    g.add(cr)
    addFloater(world, cr, { amp: 0.35, speed: 1.1, phase: side, spin: 0.55, spinAxis: 'y', baseRot: 0 })
    addCircle(world, side * 10.6, -55.5, 1.5)
  }

  // ── stair lanterns ───────────────────────────────────────────
  for (const side of [-1, 1]) {
    const lx = side * 9.2, lz = -49.4
    addMesh(g, new THREE.CylinderGeometry(0.85, 1.05, 0.45, 8), stoneDark, lx, 0.225, lz)
    addMesh(g, new THREE.CylinderGeometry(0.17, 0.24, 3.8, 8), stoneMid, lx, 2.3, lz)
    addMesh(g, new THREE.TorusGeometry(0.46, 0.1, 6, 16), trim, lx, 4.25, lz, Math.PI / 2)
    addMesh(g, new THREE.OctahedronGeometry(0.5, 0), glowMat(side < 0 ? '#6bf0ff' : '#ff6fc8', 2.1), lx, 4.65, lz)
    const gl = makeGlowSprite(side < 0 ? '#6bf0ff' : '#ff6fc8', 5.4, 0.55); gl.position.set(lx, 4.65, lz); g.add(gl)
    addMesh(g, new THREE.ConeGeometry(0.5, 0.55, 4), stoneLight, lx, 5.35, lz, 0, Math.PI / 4, 0)
    addCircle(world, lx, lz, 1.15)
  }

  // castle collider: facade blocks everything, rounded towers push out further.
  addBox(world, -34, 34, -82, -55.15)
  addCircle(world, -14.5, -56.7, 3.7)
  addCircle(world, 14.5, -56.7, 3.7)

  enableShadows(g, true, false)
  // glowing panes don't need to cast shadows
  g.traverse((o) => { if (o.isMesh && o.material && o.material.isMeshBasicMaterial) o.castShadow = false })
  world.castle = g
  return g
}
