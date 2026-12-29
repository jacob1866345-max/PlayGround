import * as THREE from 'three'
import { texGlowDisc, texTentStripes, texSpadeSign, texCard } from './textures.js'
import { std, glowMat, addMesh, makeGlowSprite, makeStarGeometry, makeSuitGeometry } from './models.js'
import { TAU, rand, addCircle, addBox, addFloater, enableShadows, cylinderBetween, repeatTex } from './world_common.js'

export function buildCarnival(scene, world) {
  const g = new THREE.Group()
  scene.add(g)
  const gold = std('#ffd25e', { metalness: 0.5, roughness: 0.32, emissive: '#ffad2e', emissiveIntensity: 0.3 })
  const dark = std('#281556', { roughness: 0.65, metalness: 0.15 })
  const mid = std('#45289c', { roughness: 0.6, metalness: 0.15 })
  const light = std('#6a4ad0', { roughness: 0.55, metalness: 0.15 })

  // ground glow + boundary ring
  const disc = new THREE.Mesh(
    new THREE.CircleGeometry(18.5, 48),
    new THREE.MeshBasicMaterial({ map: texGlowDisc('#ffc94d'), transparent: true, opacity: 0.3, blending: THREE.AdditiveBlending, depthWrite: false })
  )
  disc.rotation.x = -Math.PI / 2
  disc.position.set(29, 0.046, 2)
  g.add(disc)
  const ring = addMesh(g, new THREE.TorusGeometry(17.2, 0.09, 6, 76), glowMat('#ffd35f', 1.15), 29, 0.06, 2, Math.PI / 2)

  // ── entrance arch ────────────────────────────────────────────
  const arch = new THREE.Group()
  arch.position.set(20.2, 0, 2)
  for (const z of [-3.15, 3.15]) {
    addMesh(arch, new THREE.CylinderGeometry(0.34, 0.46, 6.1, 10), std('#4b289e', { roughness: 0.5 }), 0, 3.05, z)
    addMesh(arch, new THREE.CylinderGeometry(0.52, 0.6, 0.45, 10), gold, 0, 0.225, z)
    addMesh(arch, new THREE.CylinderGeometry(0.5, 0.42, 0.3, 10), gold, 0, 4.9, z)
    for (let j = 0; j < 4; j++) addMesh(arch, new THREE.TorusGeometry(0.38 + j * 0.01, 0.06, 6, 16), glowMat(j % 2 ? '#ff6cc4' : '#6cefff', 1.2), 0, 0.9 + j * 1.05, z, Math.PI / 2)
  }
  const signTex = texSpadeSign('CARD CARNIVAL', '#421779', '#fff4fd', '#ffd35f')
  const signMat = new THREE.MeshBasicMaterial({ map: signTex, side: THREE.DoubleSide, toneMapped: false })
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(7.9, 1.98), signMat)
  sign.position.set(-0.25, 6.35, 0)
  sign.rotation.y = -Math.PI / 2
  arch.add(sign)
  addMesh(arch, new THREE.BoxGeometry(0.2, 2.12, 8.1), gold, -0.08, 6.05, 0)
  // marquee bulbs
  for (let i = 0; i < 11; i++) {
    const z = -3.75 + i * 0.75
    for (const y of [5.26, 7.44]) {
      const col = (i + (y > 6 ? 1 : 0)) % 2 ? '#ffe889' : '#ff7dd1'
      const bulb = addMesh(arch, new THREE.SphereGeometry(0.11, 8, 6), glowMat(col, 2.2), -0.3, y, z)
    }
  }
  const archGlow = makeGlowSprite('#ffd35f', 11, 0.28); archGlow.position.set(-0.4, 6.35, 0); arch.add(archGlow)
  g.add(arch)
  addCircle(world, 20.2, 2 - 3.15, 0.7)
  addCircle(world, 20.2, 2 + 3.15, 0.7)

  // ── ferris wheel ─────────────────────────────────────────────
  const fg = new THREE.Group()
  fg.position.set(40.6, 9.4, 3)
  fg.rotation.y = -Math.PI / 2
  g.add(fg)
  const wheel = new THREE.Group()
  fg.add(wheel)
  const R = 6.4
  addMesh(wheel, new THREE.TorusGeometry(R, 0.24, 8, 60), glowMat('#ffd35f', 1.5))
  addMesh(wheel, new THREE.TorusGeometry(4.1, 0.075, 6, 44), glowMat('#6fe9ff', 1.35))
  addMesh(wheel, new THREE.TorusGeometry(2.2, 0.06, 6, 32), glowMat('#ff86d6', 1.3))
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU
    cylinderBetween(wheel, [0, 0, 0], [Math.cos(a) * R, Math.sin(a) * R, 0], 0.065, std('#9a8bff', { roughness: 0.45, metalness: 0.3 }), 6)
    cylinderBetween(wheel, [Math.cos(a) * 2.2, Math.sin(a) * 2.2, 0], [Math.cos(a) * 4.1, Math.sin(a) * 4.1, 0], 0.04, std('#6b58d8'), 6)
  }
  addMesh(wheel, new THREE.CylinderGeometry(0.85, 0.85, 0.7, 18), gold, 0, 0, 0, Math.PI / 2)
  addMesh(wheel, new THREE.CylinderGeometry(0.42, 0.42, 0.95, 12), dark, 0, 0, 0, Math.PI / 2)
  const hubStar = addMesh(wheel, makeStarGeometry(0.95, 0.42, 0.26), glowMat('#fff2ac', 2.0), 0, 0, 0.6)
  const bulbCols = ['#ffe27a', '#ff7fd4', '#74efff']
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * TAU
    addMesh(wheel, new THREE.SphereGeometry(0.14, 8, 6), glowMat(bulbCols[i % 3], 2.2), Math.cos(a) * R, Math.sin(a) * R, 0.26)
  }
  const ferrisGlow = makeGlowSprite('#ffcf66', 20, 0.22); ferrisGlow.position.set(0, 0, 0.3); wheel.add(ferrisGlow)

  // A-frame supports
  const support = std('#4a2d9b', { roughness: 0.5, metalness: 0.25 })
  for (const z of [-0.95, 0.95]) {
    cylinderBetween(fg, [4.8, -9.4, z], [0, -0.3, z], 0.2, support, 8)
    cylinderBetween(fg, [-4.8, -9.4, z], [0, -0.3, z], 0.2, support, 8)
    cylinderBetween(fg, [2.35, -4.85, z], [-2.35, -4.85, z], 0.11, support, 7)
    cylinderBetween(fg, [0, -4.85, z], [0, 0, z], 0.1, support, 7)
  }
  cylinderBetween(fg, [0, 0, -1.1], [0, 0, 1.1], 0.3, support, 8)
  addMesh(fg, new THREE.BoxGeometry(10.6, 0.55, 3.1), dark, 0, -9.28, 0)
  addMesh(fg, new THREE.BoxGeometry(8.2, 0.16, 0.2), glowMat('#ffd35f', 1.1), 4.9, -8.85, 1.45)
  addMesh(fg, new THREE.BoxGeometry(8.2, 0.16, 0.2), glowMat('#ffd35f', 1.1), 4.9, -8.85, -1.45)

  // gondolas (kept upright by update)
  const gondolas = []
  const gCols = ['#ff5fa8', '#56e6ff', '#ffd65c', '#b07cff', '#ff8c5a', '#6ff2c2', '#ff6ed0', '#7a9bff']
  for (let i = 0; i < 8; i++) {
    const gg = new THREE.Group()
    const a = (i / 8) * TAU + Math.PI / 8
    const col = gCols[i]
    addMesh(gg, new THREE.CylinderGeometry(0.035, 0.035, 0.55, 6), gold, 0, -0.2, 0)
    addMesh(gg, new THREE.BoxGeometry(1.15, 0.82, 0.95), std(col, { roughness: 0.5, emissive: col, emissiveIntensity: 0.18 }), 0, -0.78, 0)
    addMesh(gg, new THREE.BoxGeometry(1.2, 0.16, 1.0), dark, 0, -0.36, 0)
    addMesh(gg, new THREE.ConeGeometry(0.8, 0.55, 4), std(i % 2 ? '#ffe17b' : '#ff7ac8', { roughness: 0.45 }), 0, -0.2, 0, 0, Math.PI / 4, 0)
    addMesh(gg, new THREE.BoxGeometry(0.62, 0.36, 0.06), std('#fff5bd', { emissive: '#ffe27a', emissiveIntensity: 0.5 }), 0, -0.72, 0.49)
    gg.position.set(Math.cos(a) * R, Math.sin(a) * R, 0)
    gg.rotation.z = -a
    fg.add(gg)
    gondolas.push({ obj: gg, angle: a })
  }
  world.ferris = { fg, wheel, gondolas, speed: 0.24, hubStar }
  addBox(world, 38.7, 42.5, -2.5, 8.5)

  // ── big top tent ─────────────────────────────────────────────
  const tentC = { x: 28.2, z: -6.4 }
  const tg = new THREE.Group()
  tg.position.set(tentC.x, 0, tentC.z)
  const stripeWallTex = repeatTex(texTentStripes('#ff58a6', '#fff0fa'), 3, 1)
  const stripeRoofTex = repeatTex(texTentStripes('#ffcf52', '#a94bd6'), 4, 1)
  const wallMat = new THREE.MeshStandardMaterial({ map: stripeWallTex, roughness: 0.62, side: THREE.DoubleSide })
  const roofMat = new THREE.MeshStandardMaterial({ map: stripeRoofTex, roughness: 0.55, side: THREE.DoubleSide, emissive: '#ffffff', emissiveMap: stripeRoofTex, emissiveIntensity: 0.08 })
  addMesh(tg, new THREE.CylinderGeometry(4.3, 4.45, 2.9, 44, 1, true), wallMat, 0, 1.45, 0)
  addMesh(tg, new THREE.CylinderGeometry(4.5, 4.6, 0.36, 44, 1, true), std('#2a145e', { roughness: 0.6 }), 0, 0.18, 0)
  addMesh(tg, new THREE.ConeGeometry(5.45, 4.7, 44, 1, true), roofMat, 0, 5.25, 0)
  addMesh(tg, new THREE.TorusGeometry(4.38, 0.17, 8, 48), gold, 0, 2.95, 0, Math.PI / 2)
  addMesh(tg, new THREE.TorusGeometry(5.42, 0.12, 8, 52), gold, 0, 2.94, 0, Math.PI / 2)
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * TAU
    addMesh(tg, new THREE.SphereGeometry(0.13, 8, 6), glowMat(i % 2 ? '#fff2a0' : '#ff8ad8', 2.0), Math.cos(a) * 4.95, 3.14, Math.sin(a) * 4.95)
  }
  addMesh(tg, new THREE.CylinderGeometry(0.07, 0.09, 2.0, 8), gold, 0, 8.4, 0)
  addMesh(tg, new THREE.SphereGeometry(0.22, 10, 8), glowMat('#ffe475', 2.0), 0, 9.45, 0)
  const flagShape = new THREE.Shape()
  flagShape.moveTo(0, 0.62); flagShape.lineTo(1.9, 0.14); flagShape.lineTo(0, -0.4); flagShape.closePath()
  const tflag = new THREE.Mesh(new THREE.ShapeGeometry(flagShape), std('#ff5cae', { side: THREE.DoubleSide, emissive: '#ff2c90', emissiveIntensity: 0.4 }))
  tflag.position.set(0.06, 9.0, 0)
  tg.add(tflag); world.bannerSway.push({ obj: tflag, phase: 1.3, axis: 'y', amp: 0.3 })
  // entrance facing +Z
  addMesh(tg, new THREE.BoxGeometry(2.15, 2.35, 0.22), std('#1a0a3a', { roughness: 0.8 }), 0, 1.2, 4.26)
  for (const s of [-1, 1]) {
    const curtain = addMesh(tg, new THREE.ConeGeometry(0.92, 2.3, 3), glowMat(s < 0 ? '#ff78c8' : '#ffd86a', 0.55), s * 0.95, 1.22, 4.42, 0, 0, s * -0.2)
    addMesh(tg, new THREE.CylinderGeometry(0.12, 0.12, 2.7, 8), gold, s * 1.3, 1.35, 4.36)
  }
  addMesh(tg, makeStarGeometry(0.55, 0.25, 0.2), glowMat('#ffe078', 2.0), 0, 3.72, 4.38)
  const tentGlow = makeGlowSprite('#ffd36a', 9, 0.25); tentGlow.position.set(0, 4.3, 4.2); tg.add(tentGlow)
  tg.traverse((o) => { if (o.isMesh) o.castShadow = true })
  g.add(tg)
  addCircle(world, tentC.x, tentC.z, 4.85)

  // ── striped game booths ──────────────────────────────────────
  function addBooth(x, z, rotY, accent, label) {
    const bg = new THREE.Group()
    bg.position.set(x, 0, z)
    bg.rotation.y = rotY
    bg.scale.setScalar(0.98)
    addMesh(bg, new THREE.BoxGeometry(3.4, 1.75, 2.0), mid, 0, 0.88, 0)
    addMesh(bg, new THREE.BoxGeometry(3.46, 0.72, 0.12), std('#23134e'), 0, 0.86, 1.02)
    addMesh(bg, new THREE.BoxGeometry(3.8, 0.22, 2.35), light, 0, 1.3, 0.14)
    addMesh(bg, new THREE.BoxGeometry(3.84, 0.09, 2.42), glowMat(accent, 1.2), 0, 1.18, 0.16)
    addMesh(bg, new THREE.BoxGeometry(3.84, 0.09, 2.42), gold, 0, 1.42, 0.16)
    for (const sx of [-1.72, 1.72]) addMesh(bg, new THREE.CylinderGeometry(0.1, 0.1, 3.0, 8), gold, sx, 2.5, -0.92)
    addMesh(bg, new THREE.BoxGeometry(4.05, 0.24, 2.55), dark, 0, 3.86, -0.08)
    addMesh(bg, new THREE.BoxGeometry(4.1, 0.12, 2.6), glowMat(accent, 0.8), 0, 4.02, -0.08)
    // striped awning
    const n = 8
    for (let i = 0; i < n; i++) {
      const strip = addMesh(bg, new THREE.BoxGeometry(0.5, 0.07, 1.7), std(i % 2 ? accent : '#fff2fb', { roughness: 0.55, emissive: i % 2 ? accent : '#ffffff', emissiveIntensity: 0.12 }), -1.75 + i * 0.5 + 0.25, 3.42, 1.13, 0.26, 0, 0)
    }
    // scalloped valance
    for (let i = 0; i < n; i++) addMesh(bg, new THREE.CylinderGeometry(0.25, 0.25, 0.07, 12, 1, false, 0, Math.PI), std(i % 2 ? accent : '#fff2fb'), -1.5 + i * 0.5, 3.27, 1.95, Math.PI / 2, 0, Math.PI)
    // hanging plush prizes
    const toyCols = ['#ff7dcb', '#64e9ff', '#ffe27b']
    for (let i = 0; i < 3; i++) {
      addMesh(bg, new THREE.CylinderGeometry(0.015, 0.015, 0.42, 5), std('#e8dcff'), -1 + i, 2.98, 0.72)
      addMesh(bg, new THREE.SphereGeometry(0.24, 10, 8), std(toyCols[i], { roughness: 0.5, emissive: toyCols[i], emissiveIntensity: 0.22 }), -1 + i, 2.6, 0.72)
      addMesh(bg, new THREE.ConeGeometry(0.11, 0.2, 4), std(toyCols[i]), -1 + i, 2.37, 0.72)
    }
    // sign
    const st = texSpadeSign(label, '#2b1468', '#fff4ff', accent)
    const sm = new THREE.MeshBasicMaterial({ map: st, side: THREE.DoubleSide, toneMapped: false })
    const sp = new THREE.Mesh(new THREE.PlaneGeometry(3.35, 0.86), sm)
    sp.position.set(0, 4.35, 0.98)
    bg.add(sp)
    addMesh(bg, new THREE.BoxGeometry(3.5, 0.98, 0.16), dark, 0, 4.33, 0.88)
    addMesh(bg, new THREE.BoxGeometry(3.56, 0.07, 0.22), gold, 0, 4.86, 0.9)
    addMesh(bg, new THREE.BoxGeometry(3.56, 0.07, 0.22), gold, 0, 3.82, 0.9)
    const gl = makeGlowSprite(accent, 5.5, 0.25); gl.position.set(0, 2.5, 1.3); bg.add(gl)
    bg.traverse((o) => { if (o.isMesh) o.castShadow = true })
    g.add(bg)
    addBox(world, x - 2.25, x + 2.25, z - 1.7, z + 1.7)
    return bg
  }
  addBooth(23.4, 10.8, Math.PI, '#ff64bd', 'LOVE TAROT')
  addBooth(34.4, 11.2, Math.PI * 0.86, '#5fe8ff', 'PRIZE BOOTH')

  // ── balloon clusters ─────────────────────────────────────────
  function addBalloons(x, z, cols) {
    const bg = new THREE.Group()
    bg.position.set(x, 0, z)
    addMesh(bg, new THREE.CylinderGeometry(0.2, 0.32, 0.42, 8), dark, 0, 0.21, 0)
    addMesh(bg, new THREE.SphereGeometry(0.17, 8, 6), gold, 0, 0.48, 0)
    cols.forEach((col, i) => {
      const a = (i / cols.length) * TAU + 0.4
      const r = i === 0 ? 0.1 : 0.95
      const bx = Math.cos(a) * r, bz = Math.sin(a) * r, by = 4.3 + (i % 2) * 0.75
      cylinderBetween(bg, [0, 0.5, 0], [bx, by - 0.55, bz], 0.018, std('#fff2ff'), 4)
      const mat = std(col, { roughness: 0.25, metalness: 0.15, emissive: col, emissiveIntensity: 0.25 })
      addMesh(bg, new THREE.SphereGeometry(0.48, 14, 12), mat, bx, by, bz, 0, 0, 0, 0.92, 1.12, 0.92)
      addMesh(bg, new THREE.ConeGeometry(0.12, 0.18, 6), mat, bx, by - 0.58, bz, Math.PI)
      addMesh(bg, new THREE.SphereGeometry(0.16, 8, 6), basicWhite(), bx - 0.16, by + 0.17, bz + 0.34, 0, 0, 0, 0.6, 1, 0.5)
    })
    const gl = makeGlowSprite(cols[0], 5.2, 0.22); gl.position.set(0, 4.6, 0); bg.add(gl)
    bg.traverse((o) => { if (o.isMesh) o.castShadow = true })
    g.add(bg)
    addFloater(world, bg, { amp: 0.12, speed: 0.9, phase: rand(0, 6) })
    world.floaters[world.floaters.length - 1].noSpin = true
    addCircle(world, x, z, 0.45)
  }
  const basicWhite = () => new THREE.MeshBasicMaterial({ color: '#ffffff' })
  addBalloons(23.2, 5.6, ['#ff67bd', '#62e8ff', '#ffd760'])
  addBalloons(35.2, 5.7, ['#b488ff', '#ff7acb', '#74efff'])
  addBalloons(29.6, 14.4, ['#ff8bd0', '#ffe076', '#9a8bff'])
  addBalloons(22.9, -2.8, ['#64e9ff', '#ff6dc9', '#b58cff'])

  // ── floating giant cards ─────────────────────────────────────
  const floatDefs = [
    ['heart', 24.4, 10.4, -2.6, 0.25, 2.5, 3.5, '#ffe2f3'],
    ['spade', 33.2, 12.2, -2.4, -0.2, 2.8, 3.9, '#fff0df'],
    ['diamond', 28.8, 14.0, 2.2, 0.1, 2.2, 3.1, '#d9f9ff'],
    ['club', 23.2, 11.6, 8.4, -0.35, 2.3, 3.2, '#e9deff'],
    ['heart', 35.8, 11.0, 8.9, 0.3, 2.2, 3.1, '#ffe4f4'],
    ['diamond', 30.6, 12.8, -0.8, -0.12, 1.9, 2.7, '#e8fbff'],
  ]
  floatDefs.forEach(([suit, x, y, z, rz, w, h, bg], i) => {
    const tex = texCard(suit, bg)
    const mat = new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide, toneMapped: false })
    const card = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat)
    card.position.set(x, y, z)
    card.rotation.set(rand(-0.2, 0.2), rand(-0.5, 0.5), rz)
    g.add(card)
    addFloater(world, card, { amp: 0.5, speed: 0.7 + i * 0.09, phase: i * 1.4, spin: (i % 2 ? 1 : -1) * 0.42, spinAxis: 'y', baseRot: card.rotation.y })
    world.floaters[world.floaters.length - 1].cardTilt = rz
  })

  // ── lamp posts around the carnival ───────────────────────────
  const lamps = [[21.6, 12.6, '#ff6cc8'], [37.3, 12.6, '#69ecff'], [38.2, -0.2, '#ffe07a'], [21.0, -8.6, '#b78cff']]
  for (const [x, z, col] of lamps) {
    addMesh(g, new THREE.CylinderGeometry(0.28, 0.42, 0.42, 8), dark, x, 0.21, z)
    addMesh(g, new THREE.CylinderGeometry(0.11, 0.15, 4.3, 8), mid, x, 2.35, z)
    addMesh(g, new THREE.TorusGeometry(0.52, 0.07, 6, 18), gold, x, 4.58, z, Math.PI / 2)
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * TAU + 0.4
      addMesh(g, new THREE.SphereGeometry(0.2, 10, 8), glowMat(k % 2 ? col : '#fff0a8', 1.9), x + Math.cos(a) * 0.46, 4.6, z + Math.sin(a) * 0.46)
    }
    const gl = makeGlowSprite(col, 4.8, 0.42); gl.position.set(x, 4.7, z); g.add(gl)
    addMesh(g, new THREE.ConeGeometry(0.42, 0.5, 8), dark, x, 5.05, z)
    addCircle(world, x, z, 0.55)
  }

  enableShadows(g, true, false)
  g.traverse((o) => { if (o.isMesh && o.material && o.material.isMeshBasicMaterial) o.castShadow = false })
  g.traverse((o) => { if (o.isSprite) o.castShadow = false })
  return g
}
