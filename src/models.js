import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import {
  texCard, texRadial, texArcadeScreen, texTentStripes, texLollipopSwirl, texSpadeSign,
  drawSuit,
} from './textures.js'

// ───────────────────────── shared helpers ─────────────────────────

export const std = (color, opts = {}) => new THREE.MeshStandardMaterial({
  color, roughness: 0.62, metalness: 0.06, flatShading: true, ...opts,
})
export const glowMat = (color, intensity = 1.4, opts = {}) => new THREE.MeshStandardMaterial({
  color, emissive: color, emissiveIntensity: intensity, roughness: 0.35, metalness: 0.1, flatShading: true, ...opts,
})
export const basicMat = (color, opts = {}) => new THREE.MeshBasicMaterial({ color, ...opts })

export function addMesh(parent, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
  const m = new THREE.Mesh(geo, mat)
  m.position.set(x, y, z)
  m.rotation.set(rx, ry, rz)
  m.scale.set(sx, sy, sz)
  parent.add(m)
  return m
}

export function setShadows(root, cast = true, receive = false) {
  root.traverse((o) => {
    if (o.isMesh) { o.castShadow = cast; o.receiveShadow = receive }
  })
  return root
}

const _glowCache = new Map()
export function glowTexture() {
  if (!_glowCache.has('soft')) _glowCache.set('soft', texRadial('rgba(255,255,255,1)', 'rgba(255,255,255,0.55)', 'rgba(255,255,255,0)'))
  return _glowCache.get('soft')
}

export function makeGlowSprite(color = '#7df4ff', size = 3, opacity = 0.8) {
  const mat = new THREE.SpriteMaterial({
    map: glowTexture(), color, transparent: true, opacity,
    blending: THREE.AdditiveBlending, depthWrite: false, fog: false,
  })
  const s = new THREE.Sprite(mat)
  s.scale.set(size, size, 1)
  return s
}

// ───────────────────────── extruded suit geometry ─────────────────────────

const extrudeOpts = (depth) => ({
  depth, bevelEnabled: true, bevelThickness: Math.min(0.045, depth * 0.28),
  bevelSize: 0.045, bevelSegments: 2, curveSegments: 16,
})

function heartShape(s) {
  const sh = new THREE.Shape()
  sh.moveTo(0, -s * 0.9)
  sh.bezierCurveTo(-s * 0.35, -s * 0.55, -s * 1.05, -s * 0.1, -s * 1.05, s * 0.35)
  sh.bezierCurveTo(-s * 1.05, s * 0.95, -s * 0.25, s * 1.05, 0, s * 0.45)
  sh.bezierCurveTo(s * 0.25, s * 1.05, s * 1.05, s * 0.95, s * 1.05, s * 0.35)
  sh.bezierCurveTo(s * 1.05, -s * 0.1, s * 0.35, -s * 0.55, 0, -s * 0.9)
  return sh
}

function diamondShape(s) {
  const sh = new THREE.Shape()
  sh.moveTo(0, s * 1.02)
  sh.quadraticCurveTo(s * 0.55, s * 0.3, s * 0.72, 0)
  sh.quadraticCurveTo(s * 0.55, -s * 0.3, 0, -s * 1.02)
  sh.quadraticCurveTo(-s * 0.55, -s * 0.3, -s * 0.72, 0)
  sh.quadraticCurveTo(-s * 0.55, s * 0.3, 0, s * 1.02)
  return sh
}

function extrudeSuitPart(shape, s, depth) {
  const g = new THREE.ExtrudeGeometry(shape, extrudeOpts(depth * s))
  g.translate(0, 0, -depth * s * 0.5)
  return g
}

/** Upright, centred, extruded playing-card suit. scale ≈ 1. */
export function makeSuitGeometry(suit, s = 1, depth = 0.25) {
  if (suit === 'heart') {
    const g = extrudeSuitPart(heartShape(s), 1, depth)
    g.computeVertexNormals()
    return g
  }
  if (suit === 'diamond') {
    const g = extrudeSuitPart(diamondShape(s), 1, depth)
    g.computeVertexNormals()
    return g
  }
  if (suit === 'spade') {
    const heart = extrudeSuitPart(heartShape(s), 1, depth)
    heart.rotateZ(Math.PI)
    const stem = new THREE.Shape()
    stem.moveTo(-s * 0.14, -s * 0.25)
    stem.quadraticCurveTo(-s * 0.1, -s * 0.95, -s * 0.42, -s * 1.3)
    stem.lineTo(s * 0.42, -s * 1.3)
    stem.quadraticCurveTo(s * 0.1, -s * 0.95, s * 0.14, -s * 0.25)
    const stemG = extrudeSuitPart(stem, 1, depth)
    const merged = mergeGeometries([heart, stemG], false)
    merged.translate(0, s * 0.19, 0)
    merged.computeVertexNormals()
    return merged
  }
  // club: three lobes + stem
  const geos = []
  const lobe = (cx, cy, r) => {
    const sh = new THREE.Shape()
    sh.absarc(cx, cy, r, 0, Math.PI * 2, false)
    return extrudeSuitPart(sh, 1, depth)
  }
  geos.push(lobe(0, s * 0.42, s * 0.42))
  geos.push(lobe(-s * 0.46, s * 0.02, s * 0.4))
  geos.push(lobe(s * 0.46, s * 0.02, s * 0.4))
  const stem = new THREE.Shape()
  stem.moveTo(-s * 0.13, s * 0.05)
  stem.quadraticCurveTo(-s * 0.08, s * -0.55, -s * 0.42, s * -1.02)
  stem.lineTo(s * 0.42, s * -1.02)
  stem.quadraticCurveTo(s * 0.08, s * -0.55, s * 0.13, s * 0.05)
  geos.push(extrudeSuitPart(stem, 1, depth))
  const merged = mergeGeometries(geos, false)
  merged.translate(0, s * 0.1, 0)
  merged.computeVertexNormals()
  return merged
}

export function makeStarGeometry(outer = 1, inner = 0.45, depth = 0.28, points = 5) {
  const sh = new THREE.Shape()
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outer : inner
    const a = Math.PI / 2 + (i * Math.PI) / points
    const x = Math.cos(a) * r, y = Math.sin(a) * r
    if (i === 0) sh.moveTo(x, y); else sh.lineTo(x, y)
  }
  sh.closePath()
  const g = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 2 })
  g.translate(0, 0, -depth / 2)
  g.computeVertexNormals()
  return g
}

// ───────────────────────── heroes ─────────────────────────

export const HERO_ORDER = ['kris', 'susie', 'ralsei']
export const HERO_INFO = {
  kris: { name: 'KRIS', title: 'The Human', color: '#4d9bff', accent: '#ff5cae', maxHp: 120, speed: 8.8, damage: 24, weapon: 'sword', suit: 'heart' },
  susie: { name: 'SUSIE', title: 'The Brawler', color: '#b56be8', accent: '#ffd447', maxHp: 150, speed: 7.7, damage: 38, weapon: 'axe', suit: 'spade' },
  ralsei: { name: 'RALSEI', title: 'The Mage', color: '#4fce8b', accent: '#ff77b7', maxHp: 100, speed: 8.1, damage: 20, weapon: 'orb', suit: 'heart' },
}

function makeHeroRig() {
  const group = new THREE.Group()
  const visual = new THREE.Group()
  group.add(visual)
  return { group, visual, parts: {} }
}

export function buildHero(id) {
  if (id === 'susie') return buildSusie()
  if (id === 'ralsei') return buildRalsei()
  return buildKris()
}

function buildKris() {
  const rig = makeHeroRig()
  const v = rig.visual
  const p = rig.parts
  const skin = std('#5db6ff', { roughness: 0.55 })
  const skinDark = std('#4389e0')
  const hair = std('#14204c', { roughness: 0.75 })
  const armor = std('#2d6fe0', { roughness: 0.4, metalness: 0.4 })
  const armorLight = glowMat('#a9dcff', 0.35, { roughness: 0.3, metalness: 0.5 })
  const navy = std('#1b2457')
  const boot = std('#14122f', { roughness: 0.5 })
  const capeMat = std('#e63f9f', { roughness: 0.7, side: THREE.DoubleSide })
  const gold = std('#ffd45c', { roughness: 0.35, metalness: 0.5 })

  // legs
  for (const side of [-1, 1]) {
    const leg = new THREE.Group()
    leg.position.set(side * 0.27, 1.02, 0)
    addMesh(leg, new THREE.BoxGeometry(0.36, 0.76, 0.42), navy, 0, -0.36, 0)
    addMesh(leg, new THREE.BoxGeometry(0.4, 0.24, 0.58), boot, 0, -0.8, 0.09)
    addMesh(leg, new THREE.BoxGeometry(0.42, 0.07, 0.16), glowMat('#57e6ff', 0.9), 0, -0.9, 0.34)
    addMesh(leg, new THREE.BoxGeometry(0.32, 0.08, 0.34), armorLight, 0, -0.58, 0.04)
    v.add(leg)
    if (side < 0) p.legL = leg; else p.legR = leg
  }

  // torso
  const body = new THREE.Group()
  body.position.set(0, 1.5, 0)
  addMesh(body, new THREE.BoxGeometry(0.98, 0.9, 0.6), armor, 0, 0, 0)
  addMesh(body, new THREE.BoxGeometry(0.68, 0.52, 0.14), armorLight, 0, 0.1, 0.31)
  addMesh(body, new THREE.BoxGeometry(0.32, 0.1, 0.06), glowMat('#ffe27a', 1.2), 0, 0.2, 0.39)
  addMesh(body, new THREE.BoxGeometry(1.04, 0.14, 0.66), std('#17245b'), 0, -0.42, 0)
  addMesh(body, new THREE.BoxGeometry(0.2, 0.18, 0.1), gold, 0, -0.42, 0.33)
  v.add(body)
  p.body = body

  // cape
  const cape = new THREE.Group()
  cape.position.set(0, 1.94, -0.31)
  addMesh(cape, new THREE.BoxGeometry(1.0, 1.3, 0.07), capeMat, 0, -0.62, -0.12, 0.14)
  addMesh(cape, new THREE.BoxGeometry(1.02, 0.12, 0.08), std('#ff86c8', { roughness: 0.6 }), 0, -1.25, -0.21, 0.14)
  addMesh(cape, new THREE.BoxGeometry(0.22, 0.9, 0.04), std('#b82a86'), -0.3, -0.6, -0.17, 0.14)
  addMesh(cape, new THREE.BoxGeometry(0.22, 0.9, 0.04), std('#b82a86'), 0.3, -0.6, -0.17, 0.14)
  v.add(cape)
  p.cape = cape

  // arms
  for (const side of [-1, 1]) {
    const arm = new THREE.Group()
    arm.position.set(side * 0.64, 1.88, 0)
    arm.rotation.z = side * 0.09
    addMesh(arm, new THREE.SphereGeometry(0.27, 10, 8), armor, 0, 0, 0, 0, 0, 0, 1, 0.9, 1)
    addMesh(arm, new THREE.BoxGeometry(0.26, 0.72, 0.3), armor, 0, -0.37, 0)
    addMesh(arm, new THREE.BoxGeometry(0.28, 0.16, 0.34), armorLight, 0, -0.6, 0)
    addMesh(arm, new THREE.SphereGeometry(0.19, 10, 8), skin, 0, -0.8, 0.02)
    v.add(arm)
    if (side < 0) p.armL = arm; else p.armR = arm
  }

  // head
  const head = new THREE.Group()
  head.position.set(0, 2.62, 0)
  addMesh(head, new THREE.SphereGeometry(0.54, 18, 14), skin, 0, 0, 0, 0, 0, 0, 0.98, 0.98, 0.94)
  // hair cap + back + bangs
  addMesh(head, new THREE.SphereGeometry(0.58, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.62), hair, 0, 0.1, -0.04, 0.08, 0, 0, 1.02, 0.98, 1.0)
  addMesh(head, new THREE.SphereGeometry(0.5, 14, 10), hair, 0, -0.08, -0.26, 0, 0, 0, 1.08, 0.93, 0.72)
  addMesh(head, new THREE.BoxGeometry(0.82, 0.24, 0.2), hair, -0.04, 0.34, 0.38, -0.28, 0, -0.18)
  addMesh(head, new THREE.BoxGeometry(0.32, 0.4, 0.2), hair, -0.4, 0.14, 0.32, -0.1, 0.15, 0.2)
  addMesh(head, new THREE.BoxGeometry(0.3, 0.36, 0.2), hair, 0.42, 0.16, 0.3, -0.1, -0.15, -0.22)
  addMesh(head, new THREE.BoxGeometry(0.2, 0.2, 0.22), hair, 0.16, 0.3, 0.48, -0.2, 0, 0.35)
  // eyes
  for (const side of [-1, 1]) {
    addMesh(head, new THREE.SphereGeometry(0.085, 10, 8), std('#0d1230'), side * 0.2, 0.0, 0.475, 0, 0, 0, 0.8, 1.35, 0.45)
    addMesh(head, new THREE.SphereGeometry(0.03, 8, 6), basicMat('#ffffff'), side * 0.2 - 0.025, 0.045, 0.515)
    // blush
    addMesh(head, new THREE.CircleGeometry(0.085, 10), basicMat('#ff7cb7', { transparent: true, opacity: 0.55 }), side * 0.34, -0.16, 0.44, 0, side * 0.35, 0, 1, 0.55, 1)
  }
  addMesh(head, new THREE.BoxGeometry(0.11, 0.03, 0.03), std('#1d3d85'), 0, -0.23, 0.5)
  // scarf
  addMesh(head, new THREE.TorusGeometry(0.4, 0.13, 8, 18), capeMat, 0, -0.5, 0, Math.PI / 2)
  v.add(head)
  p.head = head

  // sword in right hand
  const weapon = new THREE.Group()
  weapon.position.set(0.02, -0.82, 0.08)
  addMesh(weapon, new THREE.CylinderGeometry(0.06, 0.06, 0.46, 8), std('#30235c'), 0, 0, 0)
  addMesh(weapon, new THREE.SphereGeometry(0.09, 8, 6), gold, 0, -0.28, 0)
  addMesh(weapon, new THREE.BoxGeometry(0.54, 0.12, 0.2), gold, 0, 0.26, 0)
  addMesh(weapon, new THREE.BoxGeometry(0.15, 1.62, 0.28), glowMat('#dff5ff', 0.45, { metalness: 0.55, roughness: 0.22 }), 0, 1.12, 0)
  addMesh(weapon, new THREE.BoxGeometry(0.035, 1.55, 0.3), glowMat('#ff7cc9', 1.5), 0, 1.12, 0)
  addMesh(weapon, new THREE.ConeGeometry(0.105, 0.3, 4), glowMat('#dff5ff', 0.45, { metalness: 0.55, roughness: 0.22 }), 0, 2.07, 0, 0, Math.PI / 4, 0)
  // hand wraps around weapon
  p.armR.add(weapon)
  p.weapon = weapon
  p.armR.rotation.x = -0.12

  setShadows(rig.group)
  rig.height = 3.5
  rig.id = 'kris'
  return rig
}

function buildSusie() {
  const rig = makeHeroRig()
  const v = rig.visual
  v.scale.setScalar(1.1)
  const p = rig.parts
  const skin = std('#a354d8', { roughness: 0.6 })
  const skinLight = std('#be76ec', { roughness: 0.55 })
  const hair = std('#33174f', { roughness: 0.78 })
  const hairHi = std('#a13a91', { roughness: 0.7 })
  const jacket = std('#291947', { roughness: 0.55 })
  const jacketEdge = std('#47306f', { roughness: 0.5 })
  const pants = std('#1d152f')
  const boot = std('#100d20', { roughness: 0.45 })
  const gold = std('#ffd24a', { metalness: 0.55, roughness: 0.35 })

  for (const side of [-1, 1]) {
    const leg = new THREE.Group()
    leg.position.set(side * 0.3, 1.14, 0)
    addMesh(leg, new THREE.BoxGeometry(0.4, 0.82, 0.44), pants, 0, -0.38, 0)
    addMesh(leg, new THREE.BoxGeometry(0.46, 0.3, 0.66), boot, 0, -0.86, 0.1)
    addMesh(leg, new THREE.BoxGeometry(0.48, 0.1, 0.22), gold, 0, -0.74, 0.36)
    addMesh(leg, new THREE.BoxGeometry(0.36, 0.08, 0.42), std('#7a3cc0'), 0, -0.56, 0.03)
    v.add(leg)
    if (side < 0) p.legL = leg; else p.legR = leg
  }

  const body = new THREE.Group()
  body.position.set(0, 1.68, 0)
  addMesh(body, new THREE.BoxGeometry(1.08, 0.98, 0.64), jacket, 0, 0, 0)
  addMesh(body, new THREE.BoxGeometry(0.5, 0.56, 0.09), std('#f06d72', { roughness: 0.6 }), 0, 0.12, 0.32)
  addMesh(body, new THREE.BoxGeometry(1.12, 0.15, 0.7), boot, 0, -0.45, 0)
  addMesh(body, new THREE.BoxGeometry(0.24, 0.2, 0.12), gold, 0, -0.45, 0.37)
  // gold studs on jacket lapels
  for (const side of [-1, 1]) {
    for (let i = 0; i < 2; i++) addMesh(body, new THREE.SphereGeometry(0.055, 8, 6), gold, side * 0.36, 0.14 - i * 0.26, 0.34)
    addMesh(body, new THREE.BoxGeometry(0.16, 0.66, 0.07), jacketEdge, side * 0.42, 0.1, 0.34, 0, 0, side * 0.16)
  }
  // spiked shoulder pads
  for (const side of [-1, 1]) {
    const pad = addMesh(body, new THREE.ConeGeometry(0.25, 0.42, 4), std('#3d256b', { metalness: 0.3 }), side * 0.67, 0.5, 0, 0, 0, -side * 0.55)
    pad.rotation.y = Math.PI / 4
  }
  v.add(body)
  p.body = body

  for (const side of [-1, 1]) {
    const arm = new THREE.Group()
    arm.position.set(side * 0.72, 2.04, 0)
    arm.rotation.z = side * 0.12
    addMesh(arm, new THREE.SphereGeometry(0.3, 10, 8), jacket, 0, 0, 0)
    addMesh(arm, new THREE.BoxGeometry(0.31, 0.82, 0.34), jacket, 0, -0.42, 0)
    addMesh(arm, new THREE.BoxGeometry(0.34, 0.14, 0.38), gold, 0, -0.76, 0)
    addMesh(arm, new THREE.BoxGeometry(0.31, 0.16, 0.36), jacketEdge, 0, -0.58, 0)
    addMesh(arm, new THREE.SphereGeometry(0.22, 10, 8), skin, 0, -0.9, 0.02, 0, 0, 0, 0.95, 1.1, 1)
    v.add(arm)
    if (side < 0) p.armL = arm; else p.armR = arm
  }

  const head = new THREE.Group()
  head.position.set(0, 2.9, 0)
  addMesh(head, new THREE.SphereGeometry(0.57, 18, 14), skin, 0, 0, 0, 0, 0, 0, 1, 0.98, 0.97)
  // snout
  addMesh(head, new THREE.SphereGeometry(0.4, 14, 10), skinLight, 0, -0.2, 0.42, 0, 0, 0, 1.12, 0.74, 0.9)
  // nostrils
  addMesh(head, new THREE.SphereGeometry(0.035, 6, 5), std('#57258c'), -0.11, -0.15, 0.78)
  addMesh(head, new THREE.SphereGeometry(0.035, 6, 5), std('#57258c'), 0.11, -0.15, 0.78)
  // teeth
  addMesh(head, new THREE.ConeGeometry(0.055, 0.16, 4), std('#fff8ee', { roughness: 0.4 }), -0.3, -0.33, 0.6, 0.1, 0, 0.1)
  addMesh(head, new THREE.ConeGeometry(0.055, 0.16, 4), std('#fff8ee', { roughness: 0.4 }), 0.3, -0.33, 0.6, 0.1, 0, -0.1)
  // eyes
  for (const side of [-1, 1]) {
    addMesh(head, new THREE.SphereGeometry(0.115, 10, 8), std('#ffe45e'), side * 0.25, 0.08, 0.46, 0, side * 0.25, 0, 0.72, 1.12, 0.42)
    addMesh(head, new THREE.SphereGeometry(0.04, 8, 6), std('#1a0b2e'), side * 0.25, 0.08, 0.53, 0, 0, 0, 0.55, 1.5, 0.4)
    addMesh(head, new THREE.BoxGeometry(0.3, 0.065, 0.1), hair, side * 0.26, 0.26, 0.45, 0, 0, -side * 0.28)
  }
  // big messy hair
  addMesh(head, new THREE.SphereGeometry(0.63, 14, 10), hair, 0, 0.18, -0.08, 0.1, 0, 0, 1.04, 0.9, 1.02)
  addMesh(head, new THREE.BoxGeometry(0.86, 0.3, 0.24), hair, -0.05, 0.48, 0.3, -0.32, 0, -0.22)
  addMesh(head, new THREE.BoxGeometry(0.34, 0.44, 0.24), hair, -0.46, 0.25, 0.28, -0.15, 0.2, 0.24)
  addMesh(head, new THREE.BoxGeometry(0.3, 0.44, 0.24), hair, 0.5, 0.28, 0.22, -0.15, -0.2, -0.3)
  addMesh(head, new THREE.ConeGeometry(0.18, 0.42, 5), hair, -0.3, 0.72, 0.02, 0, 0, 0.42)
  addMesh(head, new THREE.ConeGeometry(0.18, 0.42, 5), hair, 0.28, 0.72, 0.04, 0, 0, -0.35)
  // long ponytail down the back
  const pony = new THREE.Group()
  pony.position.set(0, 0.35, -0.5)
  addMesh(pony, new THREE.SphereGeometry(0.4, 10, 8), hair, 0, -0.1, -0.12, 0.25, 0, 0, 1, 1.3, 0.76)
  addMesh(pony, new THREE.SphereGeometry(0.38, 10, 8), hair, 0, -0.66, -0.28, 0.32, 0, 0, 0.95, 1.45, 0.74)
  addMesh(pony, new THREE.SphereGeometry(0.34, 10, 8), hair, 0.06, -1.25, -0.38, 0.2, 0, 0.1, 0.86, 1.45, 0.7)
  addMesh(pony, new THREE.SphereGeometry(0.2, 8, 6), hair, 0.1, -1.75, -0.4, 0.08, 0, 0.15, 0.75, 1.3, 0.6)
  addMesh(pony, new THREE.BoxGeometry(0.16, 1.4, 0.14), hairHi, 0.22, -0.8, -0.48, 0.28, 0, 0.06)
  head.add(pony)
  p.pony = pony
  v.add(head)
  p.head = head

  // axe
  const weapon = new THREE.Group()
  weapon.position.set(0.02, -0.92, 0.06)
  addMesh(weapon, new THREE.CylinderGeometry(0.075, 0.085, 2.25, 8), std('#3d2a63', { roughness: 0.5 }), 0, 0.68, 0)
  addMesh(weapon, new THREE.CylinderGeometry(0.11, 0.11, 0.22, 8), gold, 0, 1.15, 0)
  addMesh(weapon, new THREE.CylinderGeometry(0.105, 0.105, 0.14, 8), gold, 0, 0.05, 0)
  const bladeShape = new THREE.Shape()
  bladeShape.moveTo(0, 0.34); bladeShape.quadraticCurveTo(0.85, 0.66, 1.05, 0.18)
  bladeShape.quadraticCurveTo(1.2, 0, 1.05, -0.18); bladeShape.quadraticCurveTo(0.85, -0.66, 0, -0.34)
  bladeShape.lineTo(0.16, 0)
  bladeShape.closePath()
  const bladeG = new THREE.ExtrudeGeometry(bladeShape, { depth: 0.17, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 2 })
  bladeG.translate(0.18, 1.86, -0.085)
  addMesh(weapon, bladeG, glowMat('#d7dcf6', 0.18, { metalness: 0.6, roughness: 0.28 }))
  addMesh(weapon, new THREE.BoxGeometry(0.07, 1.2, 0.2), glowMat('#ff5fb4', 1.5), 1.2, 1.86, 0)
  addMesh(weapon, new THREE.ConeGeometry(0.1, 0.3, 5), gold, 0, 1.95, 0, 0, 0, 0)
  p.armR.add(weapon)
  p.weapon = weapon
  p.armR.rotation.x = -0.1

  setShadows(rig.group)
  rig.height = 4.05
  rig.id = 'susie'
  return rig
}

function buildRalsei() {
  const rig = makeHeroRig()
  const v = rig.visual
  v.scale.setScalar(0.98)
  const p = rig.parts
  const fur = std('#221c38', { roughness: 0.8 })
  const furLight = std('#342c54', { roughness: 0.78 })
  const robe = std('#2e9e67', { roughness: 0.68 })
  const robeDark = std('#1d7a50', { roughness: 0.7 })
  const pink = std('#ff78b5', { roughness: 0.6 })
  const pinkLight = std('#ffa4cf', { roughness: 0.55 })
  const gold = std('#ffd767', { metalness: 0.45, roughness: 0.38 })
  const dark = std('#0e0b1a')

  for (const side of [-1, 1]) {
    const foot = new THREE.Group()
    foot.position.set(side * 0.32, 0.22, 0)
    addMesh(foot, new THREE.SphereGeometry(0.27, 10, 8), fur, 0, 0, 0.08, 0, 0, 0, 0.95, 0.7, 1.3)
    v.add(foot)
    if (side < 0) p.legL = foot; else p.legR = foot
  }

  const body = new THREE.Group()
  body.position.set(0, 0, 0)
  // flared wizard robe
  addMesh(body, new THREE.CylinderGeometry(0.4, 0.92, 1.8, 18, 1, false), robe, 0, 1.02, 0)
  addMesh(body, new THREE.CylinderGeometry(0.95, 0.98, 0.18, 18), robeDark, 0, 0.18, 0)
  addMesh(body, new THREE.TorusGeometry(0.815, 0.055, 6, 20), gold, 0, 0.36, 0, Math.PI / 2)
  const heartG = makeSuitGeometry('heart', 0.24, 0.14)
  addMesh(body, heartG, glowMat('#ff6fb2', 1.0), 0, 1.42, 0.59, -0.1, 0, 0, 1, 1, 1)
  addMesh(body, new THREE.CylinderGeometry(0.42, 0.45, 0.14, 16), std('#11182f'), 0, 1.93, 0)
  v.add(body)
  p.body = body

  for (const side of [-1, 1]) {
    const arm = new THREE.Group()
    arm.position.set(side * 0.52, 1.68, 0.05)
    arm.rotation.z = side * 0.26
    addMesh(arm, new THREE.CylinderGeometry(0.2, 0.3, 0.9, 10), robe, 0, -0.4, 0)
    addMesh(arm, new THREE.CylinderGeometry(0.31, 0.31, 0.12, 10), gold, 0, -0.83, 0)
    addMesh(arm, new THREE.SphereGeometry(0.19, 10, 8), fur, 0, -0.95, 0.02, 0, 0, 0, 0.95, 0.9, 1.08)
    v.add(arm)
    if (side < 0) p.armL = arm; else p.armR = arm
  }

  // pink scarf
  addMesh(v, new THREE.TorusGeometry(0.43, 0.18, 10, 20), pink, 0, 2.02, 0.02, Math.PI / 2)
  const scarfTail = addMesh(v, new THREE.BoxGeometry(0.3, 0.9, 0.12), pink, -0.44, 1.55, -0.34, 0.22, 0, 0.2)
  p.scarfTail = scarfTail
  addMesh(v, new THREE.BoxGeometry(0.3, 0.12, 0.14), pinkLight, -0.44, 1.08, -0.45, 0.22, 0, 0.2)

  const head = new THREE.Group()
  head.position.set(0, 2.58, 0)
  addMesh(head, new THREE.SphereGeometry(0.54, 18, 14), fur, 0, 0, 0, 0, 0, 0, 1.03, 0.94, 0.96)
  // fluffy cheek tufts
  for (const side of [-1, 1]) {
    addMesh(head, new THREE.ConeGeometry(0.19, 0.46, 5), fur, side * 0.52, -0.14, 0.02, 0, 0, side * -1.2)
    addMesh(head, new THREE.ConeGeometry(0.16, 0.38, 5), furLight, side * 0.5, 0.12, 0.02, 0, 0, side * -1.05)
    // ears
    addMesh(head, new THREE.ConeGeometry(0.18, 0.5, 5), fur, side * 0.42, 0.38, -0.1, -0.15, 0, side * -0.55)
    addMesh(head, new THREE.ConeGeometry(0.1, 0.32, 5), pinkLight, side * 0.43, 0.4, -0.02, -0.15, 0, side * -0.55)
  }
  // snout
  addMesh(head, new THREE.SphereGeometry(0.24, 12, 9), furLight, 0, -0.14, 0.42, 0, 0, 0, 1.05, 0.74, 0.85)
  addMesh(head, new THREE.SphereGeometry(0.075, 8, 6), dark, 0, -0.08, 0.62, 0, 0, 0, 1.15, 0.8, 0.7)
  // eyes + glasses-like shine
  for (const side of [-1, 1]) {
    addMesh(head, new THREE.SphereGeometry(0.115, 10, 8), std('#f9fbff'), side * 0.22, 0.06, 0.445, 0, side * 0.22, 0, 0.75, 1.15, 0.4)
    addMesh(head, new THREE.SphereGeometry(0.05, 8, 6), std('#172a2a'), side * 0.22, 0.04, 0.5, 0, 0, 0, 0.65, 1.25, 0.4)
    addMesh(head, new THREE.SphereGeometry(0.02, 6, 5), basicMat('#ffffff'), side * 0.205, 0.085, 0.535)
    addMesh(head, new THREE.TorusGeometry(0.135, 0.018, 6, 16), gold, side * 0.22, 0.06, 0.5)
    // blush
    addMesh(head, new THREE.CircleGeometry(0.07, 10), basicMat('#ff86bd', { transparent: true, opacity: 0.55 }), side * 0.36, -0.13, 0.41, 0, side * 0.4, 0, 1, 0.5, 1)
  }
  // horns
  for (const side of [-1, 1]) {
    const horn = new THREE.Group()
    horn.position.set(side * 0.26, 0.42, 0.04)
    horn.rotation.z = side * -0.34
    addMesh(horn, new THREE.CylinderGeometry(0.035, 0.115, 0.34, 8), pink, 0, 0.14, 0)
    addMesh(horn, new THREE.CylinderGeometry(0.025, 0.06, 0.28, 8), pinkLight, side * 0.03, 0.4, 0.02, 0, 0, side * -0.25)
    head.add(horn)
  }
  // little tuft
  addMesh(head, new THREE.ConeGeometry(0.13, 0.34, 5), fur, 0, 0.58, -0.02, 0, 0, 0.18)
  v.add(head)
  p.head = head

  // magic orb / star in left hand
  const weapon = new THREE.Group()
  weapon.position.set(0.0, -1.12, 0.18)
  const orbMat = glowMat('#ffe27a', 2.0)
  addMesh(weapon, new THREE.SphereGeometry(0.19, 14, 10), orbMat)
  const star = addMesh(weapon, makeStarGeometry(0.3, 0.13, 0.1), glowMat('#fff3b0', 2.2), 0, 0, 0.04)
  star.rotation.z = 0.2
  const glow = makeGlowSprite('#ffd76a', 1.6, 0.8)
  weapon.add(glow)
  const orbit = addMesh(weapon, new THREE.TorusGeometry(0.36, 0.025, 6, 24), glowMat('#ff9fd4', 1.5), 0, 0, 0, 1.1, 0.2, 0)
  p.weapon = weapon
  p.orb = orbMat
  p.armL.add(weapon)
  p.armL.rotation.x = -0.45
  p.armL.rotation.z = -0.15

  setShadows(rig.group)
  // sprites should not cast
  rig.group.traverse((o) => { if (o.isSprite) o.castShadow = false })
  rig.height = 3.45
  rig.id = 'ralsei'
  return rig
}

/**
 * Procedural hero animation. opts: { speed, grounded, vy, attack (0..1 or null), cast, hurt, cheer }
 */
export function animateHero(rig, t, opts = {}) {
  const p = rig.parts
  if (!p) return
  const speed = opts.speed || 0
  const move = Math.min(1, speed / 5.5)
  const grounded = opts.grounded !== false
  const stride = t * (8 + move * 5)
  const swing = Math.sin(stride) * 0.72 * move
  const idle = Math.sin(t * 2.2 + (rig.id === 'susie' ? 1.4 : 0))

  // visual bounce + lean
  rig.visual.position.y = grounded ? Math.abs(Math.sin(stride)) * 0.07 * move + idle * 0.015 : 0
  rig.visual.rotation.x = move * 0.09 + (grounded ? 0 : 0.06)
  rig.visual.rotation.z = Math.sin(stride) * 0.035 * move

  if (p.legL) p.legL.rotation.x = grounded ? swing : -0.5
  if (p.legR) p.legR.rotation.x = grounded ? -swing : 0.35

  const baseL = -0.12 * idle
  const baseR = -0.12 * idle
  let armLx = baseL - swing * 0.75
  let armRx = baseR + swing * 0.75
  let armLz = rig.id === 'ralsei' ? -0.2 : -0.09
  let armRz = 0.09
  let torsY = Math.sin(stride) * 0.09 * move

  if (!grounded) {
    armLx = -1.15; armRx = -0.95
    armLz = -0.45; armRz = 0.45
    torsY = 0
  }

  if (p.orb) {
    p.orb.emissiveIntensity = 1.4 + Math.sin(t * 5) * 0.45
    if (p.weapon) {
      p.weapon.rotation.y = t * 1.4
      p.weapon.rotation.z = Math.sin(t * 2.6) * 0.25
      p.weapon.children.forEach((c) => { if (c.isMesh && c.geometry.type === 'TorusGeometry') c.rotation.z = t * 0.9 })
    }
    if (p.scarfTail) p.scarfTail.rotation.x = 0.22 + Math.sin(t * 2.8) * 0.12 + move * 0.3
  }
  if (p.cape) p.cape.rotation.x = 0.08 + Math.sin(t * 2.6) * 0.05 + move * 0.34
  if (p.pony) p.pony.rotation.x = 0.06 + Math.sin(t * 2.4) * 0.06 + move * 0.22
  if (p.head) { p.head.rotation.y = Math.sin(t * 0.9 + 1) * 0.07; p.head.rotation.x = idle * 0.02 }

  if (opts.attack !== null && opts.attack !== undefined) {
    const k = THREE.MathUtils.clamp(opts.attack, 0, 1)
    const e = 1 - Math.pow(1 - k, 2.2)
    if (rig.id === 'ralsei') {
      armLx = -1.35 - Math.sin(k * Math.PI) * 0.55
      armLz = -0.05
      torsY = -0.2 + k * 0.4
    } else {
      armRx = -2.65 + e * 3.25
      armRz = 0.25 - e * 0.45
      torsY = -0.45 + e * 0.95
      if (rig.id === 'susie' && opts.attack > 0.86) armRx += 0.25
    }
  }

  if (opts.cheer) {
    const c = Math.sin(t * 9)
    armLx = -2.75 + c * 0.18
    armRx = -2.75 - c * 0.18
    armLz = -0.35; armRz = 0.35
  }

  p.armL.rotation.x = armLx
  p.armR.rotation.x = armRx
  p.armL.rotation.z = armLz
  p.armR.rotation.z = armRz
  if (p.body) p.body.rotation.y = torsY * 0.45
  if (p.head) p.head.rotation.y += torsY * 0.4
}

// ───────────────────────── NPCs ─────────────────────────

export function buildLancer() {
  const group = new THREE.Group()
  const v = new THREE.Group()
  group.add(v)
  v.scale.setScalar(1.02)
  const blue = std('#2f83ee', { roughness: 0.55 })
  const blueLight = std('#6ec0ff', { roughness: 0.5 })
  const hood = std('#1a2c7a', { roughness: 0.62 })
  const white = std('#fff8ff', { roughness: 0.45 })
  const dark = std('#111433')
  const gold = std('#ffd55c', { metalness: 0.4, roughness: 0.35 })

  // feet
  for (const side of [-1, 1]) {
    addMesh(v, new THREE.CylinderGeometry(0.22, 0.25, 0.36, 8), dark, side * 0.3, 0.18, 0.05)
    addMesh(v, new THREE.SphereGeometry(0.24, 10, 8), blue, side * 0.3, 0.34, 0.08, 0, 0, 0, 1, 0.8, 1.25)
  }
  // round body
  addMesh(v, new THREE.SphereGeometry(0.76, 18, 14), blue, 0, 1.08, 0, 0, 0, 0, 1.06, 0.94, 0.86)
  addMesh(v, new THREE.SphereGeometry(0.47, 14, 10), blueLight, 0, 1.02, 0.38, 0, 0, 0, 1, 1.05, 0.62)
  addMesh(v, makeSuitGeometry('spade', 0.3, 0.1), white, 0, 1.08, 0.72)
  for (const side of [-1, 1]) {
    addMesh(v, new THREE.BoxGeometry(0.14, 0.09, 0.06), gold, side * 0.24, 0.66, 0.61)
    // stubby arms
    addMesh(v, new THREE.SphereGeometry(0.24, 10, 8), blue, side * 0.84, 1.16, 0.1, 0, 0, side * -0.5, 1, 0.9, 1.2)
    addMesh(v, new THREE.SphereGeometry(0.19, 8, 6), white, side * 1.02, 1.02, 0.26)
  }
  // hood spade behind head
  addMesh(v, makeSuitGeometry('spade', 0.92, 0.28), hood, 0, 2.16, -0.25, -0.06, 0, 0)
  addMesh(v, makeSuitGeometry('spade', 0.28, 0.08), blueLight, 0, 2.5, 0.0)
  // head
  addMesh(v, new THREE.SphereGeometry(0.67, 18, 14), blueLight, 0, 2.08, 0.08, 0, 0, 0, 1, 0.95, 0.9)
  // big eyes
  for (const side of [-1, 1]) {
    addMesh(v, new THREE.SphereGeometry(0.14, 10, 8), white, side * 0.24, 2.18, 0.62, 0, 0, 0, 0.82, 1.15, 0.45)
    addMesh(v, new THREE.SphereGeometry(0.06, 8, 6), dark, side * 0.22, 2.16, 0.7, 0, 0, 0, 0.85, 1.15, 0.45)
    addMesh(v, new THREE.SphereGeometry(0.022, 6, 5), basicMat('#ffffff'), side * 0.22 - 0.02, 2.2, 0.735)
    addMesh(v, new THREE.CircleGeometry(0.09, 10), basicMat('#ff7aa8', { transparent: true, opacity: 0.55 }), side * 0.42, 1.98, 0.53, 0, side * 0.55, 0, 1, 0.5, 1)
  }
  // giant grin
  addMesh(v, new THREE.BoxGeometry(0.58, 0.12, 0.08), white, 0, 1.86, 0.68, 0.06)
  for (const x of [-0.17, 0, 0.17]) addMesh(v, new THREE.BoxGeometry(0.025, 0.13, 0.09), dark, x, 1.86, 0.69, 0.06)
  // tiny white spade sceptre
  const scepter = new THREE.Group()
  scepter.position.set(1.1, 0.78, 0.4)
  scepter.rotation.z = -0.25
  addMesh(scepter, new THREE.CylinderGeometry(0.045, 0.045, 1.2, 6), white, 0, 0.3, 0)
  addMesh(scepter, makeSuitGeometry('spade', 0.22, 0.08), white, 0, 1.0, 0)
  v.add(scepter)
  setShadows(group)
  return { group, visual: v, name: 'Lancer', kind: 'lancer', height: 3.2, parts: {} }
}

export function buildRouxls() {
  const group = new THREE.Group()
  const v = new THREE.Group()
  group.add(v)
  v.scale.setScalar(1.06)
  const skin = std('#77aaff', { roughness: 0.55 })
  const coat = std('#1c3390', { roughness: 0.5 })
  const coatLight = std('#3558c9', { roughness: 0.45 })
  const trim = std('#ffd866', { metalness: 0.5, roughness: 0.35 })
  const hair = std('#ece6ff', { roughness: 0.5 })
  const dark = std('#191638')
  const white = std('#fff7ff')

  for (const side of [-1, 1]) {
    addMesh(v, new THREE.BoxGeometry(0.28, 1.15, 0.32), dark, side * 0.24, 0.58, 0)
    addMesh(v, new THREE.BoxGeometry(0.32, 0.2, 0.56), std('#22194d'), side * 0.24, 0.1, 0.1)
    addMesh(v, new THREE.BoxGeometry(0.3, 0.07, 0.35), trim, side * 0.24, 1.08, 0)
  }
  addMesh(v, new THREE.BoxGeometry(0.92, 1.15, 0.5), coat, 0, 1.62, 0, 0, 0, 0, 0.9, 1, 1)
  addMesh(v, new THREE.BoxGeometry(0.34, 0.92, 0.06), coatLight, 0.22, 1.68, 0.27, 0, 0, -0.08)
  addMesh(v, makeSuitGeometry('diamond', 0.14, 0.07), trim, -0.2, 1.9, 0.28)
  for (const y of [1.6, 1.38]) addMesh(v, new THREE.SphereGeometry(0.055, 8, 6), trim, -0.21, y, 0.29)
  // high collar
  addMesh(v, new THREE.CylinderGeometry(0.4, 0.3, 0.32, 10, 1, true), coat, 0, 2.25, 0, 0, 0, 0, 1, 1, 0.9)
  addMesh(v, new THREE.TorusGeometry(0.37, 0.06, 6, 16), trim, 0, 2.38, 0, Math.PI / 2)

  for (const side of [-1, 1]) {
    const arm = new THREE.Group()
    arm.position.set(side * 0.53, 2.05, 0)
    arm.rotation.z = side * 0.12
    addMesh(arm, new THREE.SphereGeometry(0.24, 10, 8), coatLight, 0, 0, 0, 0, 0, 0, 1.15, 0.8, 1)
    addMesh(arm, new THREE.BoxGeometry(0.25, 0.9, 0.28), coat, 0, -0.45, 0)
    addMesh(arm, new THREE.BoxGeometry(0.26, 0.13, 0.3), trim, 0, -0.82, 0)
    addMesh(arm, new THREE.SphereGeometry(0.17, 10, 8), skin, 0, -0.95, 0.02)
    v.add(arm)
    if (side > 0) {
      const cube = addMesh(arm, new THREE.BoxGeometry(0.5, 0.5, 0.5), glowMat('#ff6fba', 0.6, { roughness: 0.3 }), 0, -1.25, 0.25, 0.5, 0.6, 0)
      cube.userData.puzzle = true
    }
  }

  const head = new THREE.Group()
  head.position.set(0, 2.84, 0)
  addMesh(head, new THREE.SphereGeometry(0.46, 16, 12), skin, 0, 0, 0, 0, 0, 0, 0.94, 1.08, 0.92)
  // long swept-back silver hair
  addMesh(head, new THREE.SphereGeometry(0.5, 14, 10), hair, 0, 0.26, -0.12, 0.02, 0, 0, 1.02, 0.84, 1.04)
  addMesh(head, new THREE.ConeGeometry(0.3, 1.15, 8), hair, 0, 0.05, -0.58, 1.75, 0, 0)
  addMesh(head, new THREE.ConeGeometry(0.2, 0.7, 6), hair, -0.3, 0.3, -0.4, 1.2, 0, 0.5)
  addMesh(head, new THREE.ConeGeometry(0.2, 0.7, 6), hair, 0.3, 0.3, -0.4, 1.2, 0, -0.5)
  // sharp sidelock
  addMesh(head, new THREE.ConeGeometry(0.14, 0.62, 5), hair, 0.4, -0.02, 0.2, 3.0, 0, -0.2)
  for (const side of [-1, 1]) {
    addMesh(head, new THREE.SphereGeometry(0.1, 10, 8), white, side * 0.18, 0.03, 0.4, 0, side * 0.2, 0, 0.9, 0.76, 0.45)
    addMesh(head, new THREE.SphereGeometry(0.045, 8, 6), std('#202b68'), side * 0.17, 0.03, 0.45, 0, 0, 0, 0.9, 0.8, 0.45)
    addMesh(head, new THREE.BoxGeometry(0.28, 0.055, 0.08), hair, side * 0.19, 0.2, 0.41, 0, 0, -side * 0.22)
  }
  addMesh(head, new THREE.BoxGeometry(0.24, 0.05, 0.05), std('#2a316c'), 0, -0.23, 0.4, 0, 0, -0.18)
  v.add(head)
  setShadows(group)
  return { group, visual: v, name: 'Rouxls Kaard', kind: 'rouxls', height: 3.8, parts: { head } }
}

export function buildHathy() {
  const group = new THREE.Group()
  const v = new THREE.Group()
  group.add(v)
  v.scale.setScalar(1.05)
  const pink = glowMat('#ff5e97', 0.32, { roughness: 0.42 })
  const pinkLight = std('#ff9bc4', { roughness: 0.5 })
  const white = std('#fff8ff')
  const dark = std('#2a0d35')
  const gold = std('#ffd760', { metalness: 0.5, roughness: 0.35 })
  const body = new THREE.Group()
  body.position.set(0, 1.75, 0)
  addMesh(body, makeSuitGeometry('heart', 0.78, 0.42), pink, 0, 0, 0, -0.08, 0, 0)
  // face on the heart's front
  for (const side of [-1, 1]) {
    addMesh(body, new THREE.SphereGeometry(0.11, 10, 8), white, side * 0.22, 0.14, 0.3, 0, 0, 0, 0.85, 1.15, 0.45)
    addMesh(body, new THREE.SphereGeometry(0.05, 8, 6), dark, side * 0.21, 0.13, 0.35, 0, 0, 0, 0.85, 1.2, 0.4)
    addMesh(body, new THREE.CircleGeometry(0.075, 10), basicMat('#ffd0e2', { transparent: true, opacity: 0.7 }), side * 0.36, -0.02, 0.3, 0, side * 0.35, 0, 1, 0.55, 1)
  }
  // smile
  addMesh(body, new THREE.TorusGeometry(0.11, 0.025, 6, 12, Math.PI), dark, 0, -0.02, 0.33, 0, 0, Math.PI)
  // bow
  addMesh(body, new THREE.ConeGeometry(0.19, 0.36, 4), gold, -0.22, 0.72, 0.12, 0, 0, Math.PI / 2 + 0.25)
  addMesh(body, new THREE.ConeGeometry(0.19, 0.36, 4), gold, 0.22, 0.72, 0.12, 0, 0, -Math.PI / 2 - 0.25)
  addMesh(body, new THREE.SphereGeometry(0.11, 8, 6), white, 0, 0.7, 0.14)
  // little arms
  for (const side of [-1, 1]) addMesh(body, new THREE.SphereGeometry(0.16, 8, 6), pinkLight, side * 0.86, -0.05, 0.05, 0, 0, 0, 0.8, 1.2, 0.8)
  // ribbon tails
  addMesh(v, new THREE.ConeGeometry(0.2, 1.0, 6), pinkLight, -0.26, 0.62, -0.08, Math.PI + 0.3, 0, 0.25)
  addMesh(v, new THREE.ConeGeometry(0.2, 0.85, 6), pinkLight, 0.27, 0.7, -0.08, Math.PI - 0.2, 0, -0.25)
  v.add(body)
  setShadows(group)
  return { group, visual: v, name: 'Hathy', kind: 'hathy', height: 2.9, parts: { body } }
}

// ───────────────────────── shadow enemies ─────────────────────────

export const ENEMY_TYPES = {
  spade: { name: 'Spade Scout', hp: 64, speed: 2.7, damage: 9, color: '#ff62c8', suit: 'spade', barHeight: 3.35, radius: 0.9 },
  diamond: { name: 'Diamond Drifter', hp: 78, speed: 3.2, damage: 10, color: '#55e8ff', suit: 'diamond', barHeight: 3.5, radius: 0.9 },
  heart: { name: 'Heart Hopper', hp: 76, speed: 2.8, damage: 11, color: '#ff5f85', suit: 'heart', barHeight: 3.15, radius: 0.95 },
  club: { name: 'Club Crusher', hp: 112, speed: 2.1, damage: 15, color: '#9cff68', suit: 'club', barHeight: 3.8, radius: 1.2 },
  knight: { name: 'Shadow Knight', hp: 280, speed: 2.6, damage: 18, color: '#ff66d4', suit: 'spade', barHeight: 5.7, radius: 1.5, boss: true },
}

function shadowAura(color, radius = 1.25) {
  const g = new THREE.Group()
  const ring = addMesh(g, new THREE.TorusGeometry(radius, 0.055, 6, 32), glowMat(color, 1.7), 0, 0, 0, Math.PI / 2)
  const ring2 = addMesh(g, new THREE.TorusGeometry(radius * 0.72, 0.035, 6, 24), glowMat(color, 1.4), 0, 0.12, 0, Math.PI / 2)
  const glow = makeGlowSprite(color, radius * 4.5, 0.26)
  g.add(glow)
  g.userData.ring = ring
  g.userData.ring2 = ring2
  return g
}

export function buildEnemy(type) {
  const def = ENEMY_TYPES[type] || ENEMY_TYPES.spade
  const group = new THREE.Group()
  const visual = new THREE.Group()
  group.add(visual)
  const parts = {}
  const shadow = std('#1b1238', { roughness: 0.78, emissive: '#2a105c', emissiveIntensity: 0.55 })
  const shadowLight = std('#2a1a57', { roughness: 0.7, emissive: '#3c1480', emissiveIntensity: 0.45 })
  const neon = glowMat(def.color, 1.9)
  const neonSoft = glowMat(def.color, 0.8)
  const white = basicMat('#ffffff')

  if (type === 'diamond') {
    // floating diamond wraith
    addMesh(visual, makeSuitGeometry('diamond', 0.95, 0.55), shadow, 0, 1.85, 0, 0, 0, 0.08)
    addMesh(visual, makeSuitGeometry('diamond', 0.52, 0.3), neon, 0, 1.85, 0.3)
    addMesh(visual, makeSuitGeometry('diamond', 0.22, 0.2), std('#eaffff', { emissive: '#b9fbff', emissiveIntensity: 0.8 }), 0, 1.85, 0.48)
    for (const side of [-1, 1]) {
      addMesh(visual, new THREE.SphereGeometry(0.11, 8, 6), white, side * 0.36, 2.02, 0.35, 0, 0, 0, 0.8, 1.3, 0.4)
      addMesh(visual, new THREE.ConeGeometry(0.16, 0.64, 4), shadowLight, side * 0.86, 1.5, 0, 0, 0, side * -0.8)
      // orbiting shards
      const shard = addMesh(visual, new THREE.OctahedronGeometry(0.23, 0), neonSoft, side * 1.35, 2.2, 0.1)
      shard.userData.orbit = { side, speed: 1.5 + side * 0.2, radius: 1.35, y: 2.15 }
    }
    addMesh(visual, new THREE.ConeGeometry(0.55, 1.3, 6), shadowLight, 0, 0.45, 0, 0, 0, 0.1).scale.set(1, 1, 0.6)
    const aura = shadowAura(def.color, 1.35); aura.position.y = 1.5; visual.add(aura); parts.aura = aura
    parts.body = visual
    parts.height = 3.2
  } else if (type === 'heart') {
    addMesh(visual, makeSuitGeometry('heart', 0.95, 0.62), shadow, 0, 1.85, 0, 0, 0, 0)
    addMesh(visual, makeSuitGeometry('heart', 0.5, 0.3), neon, 0, 1.86, 0.34)
    for (const side of [-1, 1]) {
      addMesh(visual, new THREE.SphereGeometry(0.1, 8, 6), white, side * 0.34, 2.12, 0.38, 0, 0, 0, 0.75, 1.35, 0.4)
      addMesh(visual, new THREE.ConeGeometry(0.42, 0.95, 4), shadowLight, side * 0.86, 2.1, -0.12, 0, 0, side * 1.0, 1, 1, 0.45)
    }
    addMesh(visual, new THREE.ConeGeometry(0.42, 1.15, 6), shadowLight, 0, 0.55, 0, 0, 0, 0.05).scale.set(1, 1, 0.6)
    // little crown spikes
    for (const x of [-0.3, 0, 0.3]) addMesh(visual, new THREE.ConeGeometry(0.11, 0.34, 4), neonSoft, x, 2.86 - Math.abs(x) * 0.35, 0)
    const aura = shadowAura(def.color, 1.25); aura.position.y = 1.55; visual.add(aura); parts.aura = aura
    parts.height = 3.0
  } else if (type === 'club') {
    addMesh(visual, new THREE.SphereGeometry(1.08, 14, 10), shadow, 0, 1.7, 0, 0, 0, 0, 1, 0.92, 0.95)
    // spiked shoulder rocks
    for (const side of [-1, 1]) {
      addMesh(visual, new THREE.ConeGeometry(0.42, 1.0, 5), shadowLight, side * 0.95, 2.32, 0, 0, 0, side * -0.7)
      addMesh(visual, new THREE.SphereGeometry(0.34, 8, 6), shadowLight, side * 1.0, 1.35, 0.1)
    }
    addMesh(visual, makeSuitGeometry('club', 0.62, 0.36), neon, 0, 1.78, 0.88)
    for (const side of [-1, 1]) {
      addMesh(visual, new THREE.SphereGeometry(0.13, 8, 6), white, side * 0.36, 2.2, 0.85, 0, 0, 0, 0.8, 1.25, 0.4)
    }
    addMesh(visual, new THREE.ConeGeometry(0.72, 1.25, 7), shadowLight, 0, 0.4, 0).scale.set(1, 1, 0.6)
    for (let i = 0; i < 3; i++) addMesh(visual, new THREE.ConeGeometry(0.16, 0.55, 4), neonSoft, -0.5 + i * 0.5, 2.88 - Math.abs(i - 1) * 0.12, 0)
    const aura = shadowAura(def.color, 1.6); aura.position.y = 1.5; visual.add(aura); parts.aura = aura
    parts.height = 3.8
  } else if (type === 'knight') {
    buildShadowKnight(visual, parts, def)
    parts.height = 5.6
  } else {
    // spade scout (with slight variations for re-use)
    addMesh(visual, new THREE.SphereGeometry(0.86, 14, 10), shadow, 0, 1.55, 0, 0, 0, 0, 1, 0.96, 0.9)
    // hooded spade crest behind
    addMesh(visual, makeSuitGeometry('spade', 0.98, 0.36), shadowLight, 0, 1.68, -0.42, 0.06, 0, 0)
    addMesh(visual, makeSuitGeometry('spade', 0.46, 0.26), neon, 0, 1.52, 0.76)
    for (const side of [-1, 1]) {
      addMesh(visual, new THREE.SphereGeometry(0.12, 8, 6), white, side * 0.34, 1.86, 0.68, 0, 0, 0, 0.8, 1.25, 0.45)
      addMesh(visual, new THREE.SphereGeometry(0.05, 8, 6), std('#1b1238'), side * 0.34, 1.85, 0.75, 0, 0, 0, 0.8, 1.3, 0.4)
      addMesh(visual, new THREE.ConeGeometry(0.24, 0.7, 4), shadowLight, side * 0.82, 1.25, 0, 0, 0, side * -0.95)
    }
    addMesh(visual, new THREE.ConeGeometry(0.55, 1.35, 6), shadowLight, 0, 0.35, 0, 0, 0, 0.08).scale.set(1, 1, 0.65)
    const aura = shadowAura(def.color, 1.25); aura.position.y = 1.5; visual.add(aura); parts.aura = aura
    parts.height = 3.25
  }
  setShadows(group)
  parts.visual = visual
  parts.neon = neon
  return { group, visual, parts, type, def }
}

function buildShadowKnight(visual, parts, def) {
  const armor = std('#1d153f', { roughness: 0.5, metalness: 0.35, emissive: '#33116e', emissiveIntensity: 0.35 })
  const armorLight = std('#33246f', { roughness: 0.45, metalness: 0.4 })
  const neon = glowMat(def.color, 2.0)
  const neonSoft = glowMat('#59e8ff', 1.5)
  const dark = std('#0e0b22')
  // legs
  for (const side of [-1, 1]) {
    addMesh(visual, new THREE.BoxGeometry(0.72, 1.55, 0.82), armor, side * 0.5, 0.95, 0)
    addMesh(visual, new THREE.BoxGeometry(0.82, 0.4, 1.18), dark, side * 0.5, 0.22, 0.16)
    addMesh(visual, new THREE.BoxGeometry(0.8, 0.16, 0.1), neonSoft, side * 0.5, 0.42, 0.62)
    addMesh(visual, new THREE.SphereGeometry(0.55, 10, 8), armorLight, side * 0.5, 1.62, 0.48, 0, 0, 0, 1, 0.7, 0.9)
  }
  // waist + torso
  addMesh(visual, new THREE.BoxGeometry(1.7, 0.42, 0.9), dark, 0, 2.0, 0)
  addMesh(visual, makeSuitGeometry('spade', 0.24, 0.1), neon, 0, 2.0, 0.48)
  addMesh(visual, new THREE.BoxGeometry(2.0, 1.75, 1.16), armor, 0, 3.0, 0)
  addMesh(visual, new THREE.BoxGeometry(1.3, 0.95, 0.14), armorLight, 0, 3.12, 0.6)
  addMesh(visual, makeSuitGeometry('spade', 0.44, 0.18), neon, 0, 3.14, 0.69)
  // belt+trim
  addMesh(visual, new THREE.BoxGeometry(2.08, 0.16, 1.22), neonSoft, 0, 2.22, 0)
  // giant pauldrons
  for (const side of [-1, 1]) {
    addMesh(visual, new THREE.SphereGeometry(0.68, 10, 8), armorLight, side * 1.26, 3.8, 0, 0, 0, 0, 1.06, 0.78, 1.05)
    addMesh(visual, new THREE.ConeGeometry(0.36, 1.2, 5), neonSoft, side * 1.5, 4.35, 0, 0, 0, side * -0.6)
    addMesh(visual, new THREE.ConeGeometry(0.24, 0.85, 5), armor, side * 1.08, 4.25, 0, 0, 0, side * -0.25)
  }
  // arms
  const armL = new THREE.Group(); armL.position.set(-1.36, 3.65, 0); armL.rotation.z = -0.14
  addMesh(armL, new THREE.BoxGeometry(0.5, 1.2, 0.58), armor, 0, -0.62, 0)
  addMesh(armL, new THREE.BoxGeometry(0.54, 0.22, 0.62), neonSoft, 0, -1.12, 0)
  addMesh(armL, new THREE.SphereGeometry(0.33, 8, 6), dark, 0, -1.4, 0.04)
  visual.add(armL); parts.armL = armL
  const armR = new THREE.Group(); armR.position.set(1.36, 3.65, 0); armR.rotation.z = 0.16; armR.rotation.x = -0.25
  addMesh(armR, new THREE.BoxGeometry(0.5, 1.2, 0.58), armor, 0, -0.62, 0)
  addMesh(armR, new THREE.BoxGeometry(0.54, 0.22, 0.62), neonSoft, 0, -1.12, 0)
  addMesh(armR, new THREE.SphereGeometry(0.33, 8, 6), dark, 0, -1.4, 0.04)
  // huge greatsword
  const sword = new THREE.Group(); sword.position.set(0, -1.4, 0.1)
  addMesh(sword, new THREE.CylinderGeometry(0.09, 0.09, 0.9, 8), dark, 0, -0.1, 0)
  addMesh(sword, new THREE.BoxGeometry(0.95, 0.2, 0.28), neon, 0, 0.34, 0)
  addMesh(sword, new THREE.BoxGeometry(0.34, 2.85, 0.2), armorLight, 0, 1.86, 0)
  addMesh(sword, new THREE.BoxGeometry(0.1, 2.7, 0.24), neon, 0, 1.86, 0)
  addMesh(sword, new THREE.BoxGeometry(0.58, 0.26, 0.26), armorLight, 0, 1.45, 0)
  addMesh(sword, new THREE.ConeGeometry(0.24, 0.7, 4), armorLight, 0, 3.6, 0, 0, Math.PI / 4, 0)
  armR.add(sword); parts.armR = armR; parts.weapon = sword
  // helmet head
  const head = new THREE.Group(); head.position.set(0, 4.46, 0.05)
  addMesh(head, new THREE.SphereGeometry(0.74, 14, 10), armor, 0, 0, 0, 0, 0, 0, 1, 1.05, 1.0)
  addMesh(head, new THREE.BoxGeometry(1.16, 0.42, 0.42), armorLight, 0, -0.08, 0.5)
  addMesh(head, new THREE.BoxGeometry(0.88, 0.15, 0.1), neon, 0, -0.03, 0.73)
  for (const side of [-1, 1]) {
    addMesh(head, new THREE.SphereGeometry(0.09, 8, 6), basicMat('#ffffff'), side * 0.27, -0.02, 0.77, 0, 0, 0, 1.1, 0.7, 0.4)
    addMesh(head, new THREE.ConeGeometry(0.2, 0.7, 5), armorLight, side * 0.72, 0.35, 0, 0, 0, side * -0.6)
  }
  // grand spade crest
  addMesh(head, makeSuitGeometry('spade', 0.82, 0.32), neon, 0, 0.72, 0.0, -0.08, 0, 0)
  addMesh(head, makeSuitGeometry('spade', 0.36, 0.2), std('#2a155e', { emissive: '#1b0d43' }), 0, 0.64, 0.2, -0.08, 0, 0)
  visual.add(head); parts.head = head
  // tattered cape
  const cape = new THREE.Group(); cape.position.set(0, 3.9, -0.62)
  addMesh(cape, new THREE.BoxGeometry(2.15, 2.9, 0.1), std('#31145f', { roughness: 0.8, side: THREE.DoubleSide }), 0, -1.4, -0.5, 0.22)
  addMesh(cape, new THREE.BoxGeometry(2.2, 0.2, 0.12), neon, 0, -2.86, -0.82, 0.22)
  visual.add(cape); parts.cape = cape
  const aura = shadowAura(def.color, 2.1)
  aura.position.y = 2.6
  visual.add(aura); parts.aura = aura
}

// ───────────────────────── pickups / build items ─────────────────────────

export function buildCandy(alt = false) {
  const group = new THREE.Group()
  const visual = new THREE.Group()
  group.add(visual)
  const c1 = alt ? '#5fe9ff' : '#ff7ac6'
  const c2 = alt ? '#ffe36a' : '#ffd568'
  const core = addMesh(visual, new THREE.SphereGeometry(0.34, 12, 10), glowMat(c1, 1.0, { roughness: 0.25 }), 0, 0, 0, 0, 0, 0, 1.15, 0.95, 0.95)
  const wrapMat = std(c2, { roughness: 0.45, emissive: c2, emissiveIntensity: 0.25 })
  addMesh(visual, new THREE.CylinderGeometry(0.27, 0.03, 0.42, 8), wrapMat, -0.5, 0, 0, 0, 0, Math.PI / 2)
  addMesh(visual, new THREE.CylinderGeometry(0.27, 0.03, 0.42, 8), wrapMat, 0.5, 0, 0, 0, 0, -Math.PI / 2)
  addMesh(visual, new THREE.TorusGeometry(0.36, 0.045, 6, 20), glowMat('#fff2b0', 1.6), 0, 0, 0, 0, Math.PI / 2, 0)
  const halo = addMesh(visual, new THREE.TorusGeometry(0.68, 0.025, 6, 28), glowMat(c2, 1.5), 0, 0, 0, Math.PI / 2, 0, 0)
  const glow = makeGlowSprite(c1, 2.9, 0.6)
  visual.add(glow)
  visual.traverse((o) => { if (o.isMesh) o.castShadow = true })
  group.userData = { core, halo, glow, baseY: 0 }
  return group
}

export function buildBuildItem(type, color = '#ff5fa2', variant = 0) {
  const group = new THREE.Group()
  const visual = new THREE.Group()
  group.add(visual)
  const col = new THREE.Color(color)
  const dark = std('#24164f', { roughness: 0.6 })
  const accent = glowMat(color, type === 'crystal' ? 1.35 : 0.9, { roughness: 0.4 })

  if (type === 'star') {
    addMesh(visual, new THREE.CylinderGeometry(0.62, 0.82, 0.32, 8), dark, 0, 0.16, 0)
    addMesh(visual, new THREE.CylinderGeometry(0.5, 0.62, 0.12, 8), std('#3a2a86'), 0, 0.36, 0)
    const star = addMesh(visual, makeStarGeometry(0.78, 0.36, 0.32), accent, 0, 1.32, 0)
    addMesh(visual, makeStarGeometry(0.38, 0.18, 0.25), glowMat('#fff6c7', 2.0), 0, 1.32, 0.1)
    const glow = makeGlowSprite(color, 3.4, 0.45); glow.position.y = 1.32; visual.add(glow)
    group.userData = { type, spin: star, baseY: 0, glow }
  } else if (type === 'tree') {
    addMesh(visual, new THREE.CylinderGeometry(0.22, 0.36, 2.2, 8), std('#53316f'), 0, 1.1, 0)
    addMesh(visual, new THREE.CylinderGeometry(0.3, 0.34, 0.32, 8), std('#ffd76a', { emissive: '#ffd76a', emissiveIntensity: 0.3 }), 0, 0.16, 0)
    const crownMat = std(color, { roughness: 0.75, emissive: color, emissiveIntensity: 0.18 })
    const crownMat2 = std(new THREE.Color(color).lerp(new THREE.Color('#ffffff'), 0.35), { roughness: 0.8 })
    addMesh(visual, new THREE.IcosahedronGeometry(0.95, 1), crownMat, 0, 2.75, 0)
    addMesh(visual, new THREE.IcosahedronGeometry(0.62, 1), crownMat2, 0.58, 3.12, 0.16)
    addMesh(visual, new THREE.IcosahedronGeometry(0.55, 1), crownMat, -0.6, 2.98, -0.1)
    addMesh(visual, new THREE.IcosahedronGeometry(0.46, 1), crownMat2, 0.12, 2.68, 0.62)
    for (let i = 0; i < 5; i++) {
      const a = i * 1.3
      addMesh(visual, new THREE.SphereGeometry(0.1, 8, 6), glowMat('#fff2a8', 1.8), Math.cos(a) * 0.65, 2.6 + Math.sin(a * 2.2) * 0.45, Math.sin(a) * 0.62)
    }
  } else if (type === 'card') {
    addMesh(visual, new THREE.CylinderGeometry(0.62, 0.72, 0.2, 8), dark, 0, 0.1, 0)
    addMesh(visual, new THREE.CylinderGeometry(0.12, 0.15, 0.58, 8), std('#4c2e9e'), 0, 0.5, 0)
    addMesh(visual, new THREE.SphereGeometry(0.17, 8, 6), glowMat('#ffe079', 1.2), 0, 0.82, 0)
    const suits = ['spade', 'heart', 'diamond', 'club']
    const suit = suits[variant % 4]
    const frontTex = texCard(suit, '#fff5fc')
    const backTex = texCard(suit, '#ffd9f1')
    const bgMat = std(color, { roughness: 0.4, metalness: 0.3, emissive: color, emissiveIntensity: 0.25 })
    const front = new THREE.MeshStandardMaterial({ map: frontTex, roughness: 0.45, emissive: '#ffffff', emissiveMap: frontTex, emissiveIntensity: 0.22 })
    const back = new THREE.MeshStandardMaterial({ map: backTex, roughness: 0.45, emissive: '#ffffff', emissiveMap: backTex, emissiveIntensity: 0.22 })
    const card = new THREE.Group()
    card.position.y = 2.25
    addMesh(card, new THREE.BoxGeometry(1.08, 1.52, 0.1), bgMat)
    const f = addMesh(card, new THREE.PlaneGeometry(0.96, 1.38), front, 0, 0, 0.056)
    const b = addMesh(card, new THREE.PlaneGeometry(0.96, 1.38), back, 0, 0, -0.056, 0, Math.PI, 0)
    visual.add(card)
    const glow = makeGlowSprite(color, 2.6, 0.3); glow.position.y = 2.25; visual.add(glow)
    group.userData = { type, spin: card, baseY: 0, glow }
  } else if (type === 'crystal') {
    addMesh(visual, new THREE.IcosahedronGeometry(0.62, 0), std('#261850'), 0, 0.22, 0, 0, 0, 0, 1.15, 0.55, 1.15)
    const specs = [
      [0, 1.15, 0, 0.46, 2.1, 0.5, 0.05, 0.1, 0],
      [0.52, 0.85, 0.18, 0.3, 1.5, 0.32, 0.1, 0.4, -0.35],
      [-0.48, 0.72, -0.12, 0.28, 1.35, 0.3, -0.1, -0.3, 0.35],
      [0.12, 0.62, 0.5, 0.24, 1.15, 0.25, 0.55, 0.1, 0.1],
      [-0.2, 0.55, -0.46, 0.22, 1.0, 0.22, -0.55, 0.2, 0.15],
    ]
    const coreMat = glowMat(color, 1.4, { roughness: 0.2, metalness: 0.15 })
    const tipMat = glowMat(new THREE.Color(color).lerp(new THREE.Color('#ffffff'), 0.4), 2.0, { roughness: 0.2 })
    specs.forEach(([x, y, z, w, h, d, rx, ry, rz], i) => {
      addMesh(visual, new THREE.OctahedronGeometry(1, 0), i === 0 ? coreMat : accent, x, y, z, rx, ry, rz, w, h * 0.62, d)
      addMesh(visual, new THREE.ConeGeometry(w * 0.55, h * 0.34, 4), tipMat, x + Math.sin(rz) * 0.38, y + h * 0.5, z + Math.sin(rx) * 0.25, rx, ry + Math.PI / 4, rz)
    })
    const glow = makeGlowSprite(color, 3.2, 0.5); glow.position.y = 1.2; visual.add(glow)
    group.userData = { type, glow }
  } else if (type === 'boombox') {
    const bodyMat = std(color, { roughness: 0.42, metalness: 0.3, emissive: color, emissiveIntensity: 0.14 })
    addMesh(visual, new THREE.BoxGeometry(1.82, 1.08, 0.76), bodyMat, 0, 0.72, 0)
    addMesh(visual, new THREE.BoxGeometry(1.88, 0.24, 0.82), dark, 0, 0.24, 0)
    addMesh(visual, new THREE.BoxGeometry(1.36, 0.72, 0.08), dark, 0, 0.82, 0.4)
    for (const side of [-1, 1]) {
      addMesh(visual, new THREE.CylinderGeometry(0.34, 0.34, 0.12, 18), std('#15102e', { roughness: 0.4 }), side * 0.5, 0.82, 0.41, Math.PI / 2)
      addMesh(visual, new THREE.TorusGeometry(0.34, 0.045, 6, 22), accent, side * 0.5, 0.82, 0.49)
      addMesh(visual, new THREE.CylinderGeometry(0.15, 0.2, 0.08, 14), std('#3a2b78'), side * 0.5, 0.82, 0.48, Math.PI / 2)
    }
    addMesh(visual, new THREE.BoxGeometry(0.46, 0.34, 0.06), accent, 0, 0.86, 0.44)
    // equaliser lights
    const eq = []
    for (let i = 0; i < 3; i++) {
      const bar = addMesh(visual, new THREE.BoxGeometry(0.09, 0.32, 0.08), glowMat('#fff28a', 1.8), (i - 1) * 0.14, 0.86, 0.48)
      eq.push(bar)
    }
    // handle + antenna
    addMesh(visual, new THREE.TorusGeometry(0.6, 0.075, 8, 18, Math.PI), dark, 0, 1.28, 0, 0, 0, 0, 1, 0.7, 1)
    addMesh(visual, new THREE.CylinderGeometry(0.035, 0.035, 0.9, 6), std('#d8d3ff'), 0.72, 1.65, -0.1, 0, 0, -0.3)
    group.userData = { type, eq }
  } else if (type === 'bounce') {
    addMesh(visual, new THREE.CylinderGeometry(0.92, 1.04, 0.32, 22), dark, 0, 0.16, 0)
    addMesh(visual, new THREE.TorusGeometry(0.96, 0.15, 10, 30), accent, 0, 0.38, 0, Math.PI / 2)
    const topMat = new THREE.MeshStandardMaterial({ color: '#23174f', emissive: color, emissiveIntensity: 0.75, roughness: 0.35, side: THREE.DoubleSide })
    addMesh(visual, new THREE.CircleGeometry(0.9, 28), topMat, 0, 0.36, 0, -Math.PI / 2)
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2
      addMesh(visual, new THREE.BoxGeometry(0.09, 0.04, 0.34), glowMat('#fff3a8', 1.8), Math.cos(a) * 0.55, 0.39, Math.sin(a) * 0.55, 0, -a + Math.PI / 2, 0)
    }
    addMesh(visual, makeStarGeometry(0.32, 0.15, 0.08), accent, 0, 0.4, 0, -Math.PI / 2, 0, 0)
    const glow = makeGlowSprite(color, 2.6, 0.35); glow.position.y = 0.5; visual.add(glow)
    group.userData = { type, glow, top: topMat, bounceRadius: 1.15 }
  } else if (type === 'ghost') {
    // unused placeholder
  }
  setShadows(group, true, false)
  group.traverse((o) => { if (o.isSprite) o.castShadow = false })
  return group
}

export const BUILD_TYPES = [
  { id: 'star', name: 'Star Block', icon: 'star', desc: 'A glowing wish upon a block.' },
  { id: 'tree', name: 'Cotton Tree', icon: 'tree', desc: 'Fluffy, pastel and slightly magical.' },
  { id: 'card', name: 'Card Keeper', icon: 'card', desc: 'A floating playing-card totem.' },
  { id: 'crystal', name: 'Dark Crystal', icon: 'crystal', desc: 'Crackling crystal cluster.' },
  { id: 'boombox', name: 'Boombox', icon: 'boombox', desc: 'Pumps out silent neon beats.' },
  { id: 'bounce', name: 'Star Bouncer', icon: 'bounce', desc: 'Launch yourself sky-high!' },
]
export const BUILD_COLORS = ['#ff5fa2', '#49e8ff', '#b8ff5c', '#ffd34d', '#b07cff', '#ff8a4c']
