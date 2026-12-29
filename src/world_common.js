import * as THREE from 'three'

export const TAU = Math.PI * 2
export const rand = (a, b) => a + Math.random() * (b - a)

export function repeatTex(tex, x, y) {
  const t = tex.clone()
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  t.repeat.set(x, y)
  t.needsUpdate = true
  return t
}

export function addCircle(world, x, z, r) {
  world.colliders.push({ type: 'circle', x, z, r })
}
export function addBox(world, minX, maxX, minZ, maxZ) {
  world.colliders.push({ type: 'box', minX, maxX, minZ, maxZ })
}

/** A cylinder mesh spanning two points. */
export function cylinderBetween(parent, a, b, r, mat, radial = 7) {
  const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b)
  const dir = vb.clone().sub(va)
  const len = dir.length()
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, radial), mat)
  m.position.copy(va).add(vb).multiplyScalar(0.5)
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize())
  parent.add(m)
  return m
}

 export function makeTextSprite(text, color = '#ffffff', fontSize = 64, scale = [4, 1, 1]) {
  const c = document.createElement('canvas')
  c.width = 512; c.height = 128
  const g = c.getContext('2d')
  g.font = `${fontSize}px "Press Start 2P", monospace`
  g.textAlign = 'center'; g.textBaseline = 'middle'
  g.shadowColor = color; g.shadowBlur = 18
  g.fillStyle = color
  g.fillText(text, 256, 66)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  const mat = new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, fog: false })
  const s = new THREE.Sprite(mat)
  s.scale.set(scale[0], scale[1], 1)
  return s
}

export function enableShadows(root, cast = true, receive = false) {
  root.traverse((o) => {
    if (o.isMesh) { o.castShadow = cast; o.receiveShadow = receive }
  })
  return root
}

/** Register an object for gentle bobbing / spinning in world.update(). */
export function addFloater(world, obj, { amp = 0.25, speed = 1, phase = Math.random() * TAU, spin = 0, spinAxis = 'y', baseRot = 0 } = {}) {
  world.floaters.push({ obj, baseY: obj.position.y, amp, speed, phase, spin, spinAxis, baseRot, baseX: obj.position.x, baseZ: obj.position.z })
}

/** Small floating diamond crystal used as decoration. */
export function makeCrystal(mat, x, y, z, w, h, rx = 0, rz = 0) {
  const m = new THREE.Mesh(new THREE.OctahedronGeometry(1, 0), mat)
  m.position.set(x, y, z)
  m.rotation.set(rx, 0, rz)
  m.scale.set(w, h, w)
  return m
}
