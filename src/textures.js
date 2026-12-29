import * as THREE from 'three'

function makeCanvas(w, h) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  return c
}

function finish(c, { repeat = false, srgb = true } = {}) {
  const t = new THREE.CanvasTexture(c)
  if (srgb) t.colorSpace = THREE.SRGBColorSpace
  if (repeat) {
    t.wrapS = THREE.RepeatWrapping
    t.wrapT = THREE.RepeatWrapping
  }
  t.anisotropy = 8
  t.needsUpdate = true
  return t
}

/** Draw one of the four card suits onto a 2D canvas, centred on (cx, cy). */
export function drawSuit(ctx, suit, cx, cy, s, color = '#1c1238') {
  ctx.save()
  ctx.translate(cx, cy)
  ctx.fillStyle = color
  if (suit === 'diamond') {
    ctx.beginPath()
    ctx.moveTo(0, -s * 1.02)
    ctx.quadraticCurveTo(s * 0.55, -s * 0.3, s * 0.72, 0)
    ctx.quadraticCurveTo(s * 0.55, s * 0.3, 0, s * 1.02)
    ctx.quadraticCurveTo(-s * 0.55, s * 0.3, -s * 0.72, 0)
    ctx.quadraticCurveTo(-s * 0.55, -s * 0.3, 0, -s * 1.02)
    ctx.fill()
  } else if (suit === 'heart' || suit === 'spade') {
    ctx.save()
    if (suit === 'spade') ctx.rotate(Math.PI)
    ctx.beginPath()
    ctx.moveTo(0, s * 0.82)
    ctx.bezierCurveTo(-s * 1.3, s * 0.08, -s * 1.12, -s * 0.82, -s * 0.5, -s * 0.82)
    ctx.bezierCurveTo(-s * 0.16, -s * 0.82, 0, -s * 0.5, 0, -s * 0.28)
    ctx.bezierCurveTo(0, -s * 0.5, s * 0.16, -s * 0.82, s * 0.5, -s * 0.82)
    ctx.bezierCurveTo(s * 1.12, -s * 0.82, s * 1.3, s * 0.08, 0, s * 0.82)
    ctx.fill()
    ctx.restore()
    if (suit === 'spade') {
      ctx.beginPath()
      ctx.moveTo(-s * 0.09, -s * 0.12)
      ctx.lineTo(s * 0.09, -s * 0.12)
      ctx.quadraticCurveTo(s * 0.06, s * 0.55, s * 0.38, s * 0.98)
      ctx.lineTo(-s * 0.38, s * 0.98)
      ctx.quadraticCurveTo(-s * 0.06, s * 0.55, -s * 0.09, -s * 0.12)
      ctx.fill()
    }
  } else if (suit === 'club') {
    ctx.beginPath()
    ctx.arc(0, -s * 0.4, s * 0.44, 0, Math.PI * 2)
    ctx.arc(-s * 0.48, s * 0.12, s * 0.42, 0, Math.PI * 2)
    ctx.arc(s * 0.48, s * 0.12, s * 0.42, 0, Math.PI * 2)
    ctx.fill()
    ctx.beginPath()
    ctx.moveTo(-s * 0.08, s * 0.05)
    ctx.quadraticCurveTo(-s * 0.06, s * 0.62, -s * 0.36, s * 0.98)
    ctx.lineTo(s * 0.36, s * 0.98)
    ctx.quadraticCurveTo(s * 0.06, s * 0.62, s * 0.08, s * 0.05)
    ctx.fill()
  }
  ctx.restore()
}

const suitInk = {
  spade: '#251a54',
  heart: '#e63c80',
  diamond: '#22b9e8',
  club: '#27a867',
}

function suitInkFor(suit, light = false) {
  if (!light) return suitInk[suit]
  return suitInk[suit]
}

export function texGroundChecker() {
  const c = makeCanvas(512, 512)
  const g = c.getContext('2d')
  const n = 8
  const s = 512 / n
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const alt = (x + y) % 2 === 0
      g.fillStyle = alt ? '#2d1e69' : '#231657'
      g.fillRect(x * s, y * s, s, s)
      if (alt) {
        g.fillStyle = 'rgba(255,255,255,0.035)'
        g.fillRect(x * s + 3, y * s + 3, s - 6, 3)
        g.fillRect(x * s + 3, y * s + 3, 3, s - 6)
      }
    }
  }
  g.strokeStyle = 'rgba(126,82,224,0.24)'
  g.lineWidth = 2
  for (let i = 0; i <= n; i++) {
    g.beginPath(); g.moveTo(i * s, 0); g.lineTo(i * s, 512); g.stroke()
    g.beginPath(); g.moveTo(0, i * s); g.lineTo(512, i * s); g.stroke()
  }
  // tiny diamond studs at tile corners
  g.fillStyle = 'rgba(169,130,255,0.35)'
  for (let y = 0; y <= n; y++) for (let x = 0; x <= n; x++) {
    g.save(); g.translate(x * s, y * s); g.rotate(Math.PI / 4); g.fillRect(-3, -3, 6, 6); g.restore()
  }
  return finish(c, { repeat: true })
}

export function texPlazaChecker() {
  const c = makeCanvas(512, 512)
  const g = c.getContext('2d')
  const n = 10
  const s = 512 / n
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const alt = (x + y) % 2 === 0
      g.fillStyle = alt ? '#6657c9' : '#8c55c8'
      g.fillRect(x * s, y * s, s, s)
      const grd = g.createLinearGradient(x * s, y * s, x * s + s, y * s + s)
      grd.addColorStop(0, 'rgba(255,255,255,0.16)')
      grd.addColorStop(1, 'rgba(30,10,80,0.18)')
      g.fillStyle = grd
      g.fillRect(x * s, y * s, s, s)
    }
  }
  g.strokeStyle = 'rgba(255,230,255,0.26)'
  g.lineWidth = 2
  for (let i = 0; i <= n; i++) {
    g.beginPath(); g.moveTo(i * s, 0); g.lineTo(i * s, 512); g.stroke()
    g.beginPath(); g.moveTo(0, i * s); g.lineTo(512, i * s); g.stroke()
  }
  return finish(c, { repeat: true })
}

export function texPathChecker() {
  const c = makeCanvas(256, 256)
  const g = c.getContext('2d')
  const n = 6
  const s = 256 / n
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const alt = (x + y) % 2 === 0
    g.fillStyle = alt ? '#5140a8' : '#3f2f8d'
    g.fillRect(x * s, y * s, s, s)
  }
  g.strokeStyle = 'rgba(214,190,255,0.3)'
  g.lineWidth = 2
  for (let i = 0; i <= n; i++) {
    g.beginPath(); g.moveTo(i * s, 0); g.lineTo(i * s, 256); g.stroke()
    g.beginPath(); g.moveTo(0, i * s); g.lineTo(256, i * s); g.stroke()
  }
  return finish(c, { repeat: true })
}

export function texRadial(inner = 'rgba(255,255,255,1)', mid = 'rgba(120,220,255,0.45)', outer = 'rgba(80,150,255,0)') {
  const c = makeCanvas(256, 256)
  const g = c.getContext('2d')
  const grd = g.createRadialGradient(128, 128, 0, 128, 128, 128)
  grd.addColorStop(0, inner)
  grd.addColorStop(0.35, mid)
  grd.addColorStop(1, outer)
  g.fillStyle = grd
  g.fillRect(0, 0, 256, 256)
  return finish(c)
}

export function texGlowDisc(color = '#56f0ff') {
  const c = makeCanvas(512, 512)
  const g = c.getContext('2d')
  const grd = g.createRadialGradient(256, 256, 10, 256, 256, 256)
  grd.addColorStop(0, color)
  grd.addColorStop(0.35, color + '88')
  grd.addColorStop(0.7, color + '22')
  grd.addColorStop(1, color + '00')
  g.fillStyle = grd
  g.fillRect(0, 0, 512, 512)
  return finish(c)
}

export function texEmblem() {
  const c = makeCanvas(1024, 1024)
  const g = c.getContext('2d')
  const cx = 512, cy = 512
  g.clearRect(0, 0, 1024, 1024)
  g.strokeStyle = 'rgba(236,226,255,0.85)'
  g.lineWidth = 10
  g.beginPath(); g.arc(cx, cy, 420, 0, Math.PI * 2); g.stroke()
  g.lineWidth = 4
  g.setLineDash([18, 16])
  g.beginPath(); g.arc(cx, cy, 380, 0, Math.PI * 2); g.stroke()
  g.setLineDash([])
  g.strokeStyle = 'rgba(255,150,220,0.75)'
  g.lineWidth = 7
  g.beginPath(); g.arc(cx, cy, 275, 0, Math.PI * 2); g.stroke()
  // delta rune-inspired three-pointed star + wings
  const pts = []
  for (let i = 0; i < 6; i++) {
    const r = i % 2 === 0 ? 235 : 92
    const a = -Math.PI / 2 + i * Math.PI / 3
    pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r])
  }
  g.fillStyle = 'rgba(255,246,255,0.92)'
  g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill()
  g.fillStyle = '#4a35a8'
  g.beginPath(); g.arc(cx, cy, 54, 0, Math.PI * 2); g.fill()
  g.fillStyle = '#8ef4ff'
  g.beginPath(); g.arc(cx, cy, 26, 0, Math.PI * 2); g.fill()
  // wings
  g.strokeStyle = 'rgba(190,240,255,0.8)'
  g.lineWidth = 9
  for (const dir of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      g.beginPath()
      const bx = cx + dir * 265
      const by = cy - 40 + i * 36
      g.moveTo(bx, by)
      g.quadraticCurveTo(bx + dir * (130 + i * 26), by - 95, bx + dir * (205 + i * 28), by - 25 + i * 16)
      g.stroke()
    }
  }
  // orbiting rune dots
  g.fillStyle = 'rgba(255,255,255,0.9)'
  for (let i = 0; i < 16; i++) {
    const a = i * Math.PI / 8
    const r = i % 2 ? 448 : 470
    g.beginPath(); g.arc(cx + Math.cos(a) * 420, cy + Math.sin(a) * 420, 9, 0, Math.PI * 2); g.fill()
  }
  return finish(c)
}

export function texGlowRing(color = '#8ff6ff') {
  const c = makeCanvas(512, 512)
  const g = c.getContext('2d')
  const grd = g.createRadialGradient(256, 256, 190, 256, 256, 256)
  grd.addColorStop(0, color + '00')
  grd.addColorStop(0.55, color + 'aa')
  grd.addColorStop(0.78, color + '55')
  grd.addColorStop(1, color + '00')
  g.fillStyle = grd
  g.fillRect(0, 0, 512, 512)
  return finish(c)
}

export function texCard(suit = 'spade', bg = '#fff4fb', ink = null) {
  const c = makeCanvas(360, 512)
  const g = c.getContext('2d')
  g.fillStyle = bg
  g.fillRect(0, 0, 360, 512)
  // border
  g.strokeStyle = 'rgba(35,20,80,0.9)'
  g.lineWidth = 10
  g.strokeRect(14, 14, 332, 484)
  g.lineWidth = 3
  g.strokeStyle = 'rgba(255,110,190,0.65)'
  g.strokeRect(28, 28, 304, 456)
  const inkColor = ink || suitInkFor(suit)
  drawSuit(g, suit, 180, 250, 104, inkColor)
  // corner pips
  drawSuit(g, suit, 62, 70, 22, inkColor)
  drawSuit(g, suit, 298, 442, 22, inkColor)
  // subtle center highlight
  const grd = g.createRadialGradient(150, 200, 10, 180, 250, 220)
  grd.addColorStop(0, 'rgba(255,255,255,0.18)')
  grd.addColorStop(1, 'rgba(110,60,180,0.12)')
  g.fillStyle = grd
  g.fillRect(2, 2, 356, 508)
  return finish(c)
}

export function texCardBack(bg = '#5b2aa8', accent = '#ff6fbd') {
  const c = makeCanvas(360, 512)
  const g = c.getContext('2d')
  g.fillStyle = bg
  g.fillRect(0, 0, 360, 512)
  g.strokeStyle = accent
  g.lineWidth = 14
  g.strokeRect(18, 18, 324, 476)
  g.lineWidth = 4
  g.strokeStyle = 'rgba(255,255,255,0.55)'
  g.strokeRect(36, 36, 288, 440)
  g.save()
  g.translate(180, 256)
  g.rotate(Math.PI / 4)
  g.strokeStyle = accent
  g.lineWidth = 10
  for (const s of [150, 104, 58]) g.strokeRect(-s / 2, -s / 2, s, s)
  g.fillStyle = 'rgba(255,255,255,0.85)'
  g.beginPath(); g.arc(0, 0, 22, 0, Math.PI * 2); g.fill()
  g.restore()
  return finish(c)
}

export function texLollipopSwirl(a = '#ff6fb5', b = '#fff0fa') {
  const c = makeCanvas(256, 256)
  const g = c.getContext('2d')
  g.fillStyle = b
  g.fillRect(0, 0, 256, 256)
  g.translate(128, 128)
  g.fillStyle = a
  g.beginPath()
  for (let i = 0; i < 60; i++) {
    const ang = i * 0.42
    const r = 4 + i * 2.25
    if (i === 0) g.moveTo(Math.cos(ang) * r, Math.sin(ang) * r)
    else g.lineTo(Math.cos(ang) * r, Math.sin(ang) * r)
  }
  for (let i = 59; i >= 0; i--) {
    const ang = i * 0.42 + 0.24
    const r = 4 + i * 2.25
    g.lineTo(Math.cos(ang) * r, Math.sin(ang) * r)
  }
  g.closePath()
  g.fill()
  return finish(c)
}

export function texTentStripes(a = '#ff5aa8', b = '#ffe8f4') {
  const c = makeCanvas(512, 256)
  const g = c.getContext('2d')
  const stripes = 12
  for (let i = 0; i < stripes; i++) {
    g.fillStyle = i % 2 ? a : b
    g.fillRect(i * (512 / stripes), 0, 512 / stripes + 1, 256)
  }
  const grd = g.createLinearGradient(0, 0, 0, 256)
  grd.addColorStop(0, 'rgba(255,255,255,0.25)')
  grd.addColorStop(1, 'rgba(60,20,90,0.25)')
  g.fillStyle = grd
  g.fillRect(0, 0, 512, 256)
  return finish(c, { repeat: true })
}

export function texNeonGrid() {
  const c = makeCanvas(512, 512)
  const g = c.getContext('2d')
  const grd = g.createLinearGradient(0, 0, 0, 512)
  grd.addColorStop(0, '#15133f')
  grd.addColorStop(1, '#22145a')
  g.fillStyle = grd
  g.fillRect(0, 0, 512, 512)
  g.strokeStyle = 'rgba(72,235,255,0.5)'
  g.lineWidth = 2
  for (let i = 0; i <= 16; i++) {
    g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32, 512); g.stroke()
    g.beginPath(); g.moveTo(0, i * 32); g.lineTo(512, i * 32); g.stroke()
  }
  g.strokeStyle = 'rgba(255,90,200,0.75)'
  g.lineWidth = 6
  g.strokeRect(4, 4, 504, 504)
  return finish(c, { repeat: true })
}

export function texArcadeScreen(kind = 0) {
  const c = makeCanvas(256, 192)
  const g = c.getContext('2d')
  g.fillStyle = '#0b0b2e'
  g.fillRect(0, 0, 256, 192)
  g.fillStyle = 'rgba(60,240,255,0.12)'
  for (let y = 0; y < 192; y += 4) g.fillRect(0, y, 256, 2)
  if (kind === 0) drawSuit(g, 'heart', 128, 96, 46, '#ff5c9d')
  else if (kind === 1) drawSuit(g, 'spade', 128, 96, 50, '#6cf3ff')
  else if (kind === 2) drawSuit(g, 'diamond', 128, 96, 52, '#ffe45c')
  else drawSuit(g, 'club', 128, 96, 50, '#9bff6a')
  g.fillStyle = '#fff'
  g.font = 'bold 22px monospace'
  g.textAlign = 'center'
  g.fillText(kind % 2 ? 'PLAYER 2' : 'INSERT SOUL', 128, 176)
  return finish(c)
}

export function texBanner(suit = 'spade', bg = '#5e2bb8', fg = '#ffe9a8') {
  const c = makeCanvas(192, 384)
  const g = c.getContext('2d')
  g.fillStyle = bg
  g.fillRect(0, 0, 192, 384)
  g.fillStyle = fg
  g.fillRect(0, 0, 192, 16)
  g.fillRect(0, 368, 192, 16)
  g.fillRect(8, 16, 8, 352)
  g.fillRect(176, 16, 8, 352)
  drawSuit(g, suit, 96, 170, 52, fg)
  g.strokeStyle = 'rgba(255,255,255,0.35)'
  g.lineWidth = 4
  g.strokeRect(28, 250, 136, 84)
  drawSuit(g, suit, 96, 292, 22, 'rgba(255,255,255,0.8)')
  // swallowtail cut
  g.globalCompositeOperation = 'destination-out'
  g.beginPath(); g.moveTo(0, 384); g.lineTo(96, 330); g.lineTo(192, 384); g.closePath(); g.fill()
  g.globalCompositeOperation = 'source-over'
  return finish(c)
}

export function texSpadeSign(text, bg = '#3b1d8d', fg = '#fff3ff', border = '#56ecff') {
  const c = makeCanvas(768, 192)
  const g = c.getContext('2d')
  g.fillStyle = bg
  g.fillRect(0, 0, 768, 192)
  g.strokeStyle = border
  g.lineWidth = 10
  g.strokeRect(10, 10, 748, 172)
  g.fillStyle = fg
  g.font = '32px "Press Start 2P", monospace'
  g.textAlign = 'center'
  g.textBaseline = 'middle'
  g.fillText(text, 384, 100)
  return finish(c)
}

export function texScreenTitle() {
  const c = makeCanvas(1024, 768)
  const g = c.getContext('2d')
  const grd = g.createLinearGradient(0, 0, 1024, 768)
  grd.addColorStop(0, '#1a0c49')
  grd.addColorStop(0.5, '#3d1c8f')
  grd.addColorStop(1, '#0c2f6e')
  g.fillStyle = grd
  g.fillRect(0, 0, 1024, 768)
  g.strokeStyle = 'rgba(120,240,255,0.3)'
  g.lineWidth = 3
  for (let i = -10; i < 28; i++) {
    g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64 + 300, 768); g.stroke()
  }
  g.fillStyle = 'rgba(255,255,255,0.07)'
  for (let i = 0; i < 80; i++) g.fillRect((i * 197) % 1024, (i * 331) % 768, 5, 5)
  return finish(c)
}

export function texHeartShapePink() {
  const c = makeCanvas(256, 256)
  const g = c.getContext('2d')
  g.clearRect(0, 0, 256, 256)
  drawSuit(g, 'heart', 128, 128, 98, '#ff5c9d')
  return finish(c)
}

export function texCloudBlob() {
  const c = makeCanvas(256, 128)
  const g = c.getContext('2d')
  g.clearRect(0, 0, 256, 128)
  g.fillStyle = 'rgba(190,160,255,0.55)'
  for (let i = 0; i < 9; i++) {
    const x = 30 + ((i * 53) % 196)
    const y = 56 + Math.sin(i * 1.9) * 20
    const r = 24 + ((i * 17) % 26)
    g.beginPath(); g.ellipse(x, y, r * 1.5, r * 0.72, 0, 0, Math.PI * 2); g.fill()
  }
  return finish(c)
}

export function texRoseWindow() {
  const c = makeCanvas(512, 512)
  const g = c.getContext('2d')
  const cx = 256, cy = 256
  const bg = g.createRadialGradient(cx, cy, 10, cx, cy, 250)
  bg.addColorStop(0, '#fff7c7')
  bg.addColorStop(0.28, '#ff7fc5')
  bg.addColorStop(0.6, '#7b50ff')
  bg.addColorStop(1, '#1a0f52')
  g.fillStyle = bg
  g.fillRect(0, 0, 512, 512)
  // outer ring
  g.strokeStyle = '#ffd875'; g.lineWidth = 16
  g.beginPath(); g.arc(cx, cy, 238, 0, Math.PI * 2); g.stroke()
  g.strokeStyle = '#3b1c86'; g.lineWidth = 8
  g.beginPath(); g.arc(cx, cy, 214, 0, Math.PI * 2); g.stroke()
  // 8 petals
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8
    g.save(); g.translate(cx, cy); g.rotate(a)
    g.fillStyle = i % 2 ? 'rgba(110,245,255,0.65)' : 'rgba(255,110,190,0.65)'
    g.beginPath(); g.ellipse(0, -142, 38, 74, 0, 0, Math.PI * 2); g.fill()
    g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 5; g.stroke()
    drawSuit(g, i % 2 ? 'diamond' : 'heart', 0, -142, 20, '#fff5ff')
    g.restore()
  }
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2
    g.strokeStyle = 'rgba(255,221,130,0.9)'; g.lineWidth = 5
    g.beginPath(); g.moveTo(cx + Math.cos(a) * 76, cy + Math.sin(a) * 76); g.lineTo(cx + Math.cos(a) * 200, cy + Math.sin(a) * 200); g.stroke()
  }
  g.fillStyle = '#fff3b8'; g.beginPath(); g.arc(cx, cy, 68, 0, Math.PI * 2); g.fill()
  g.strokeStyle = '#ff8bcf'; g.lineWidth = 10; g.stroke()
  drawSuit(g, 'spade', cx, cy, 34, '#5a2fc0')
  return finish(c)
}

export function texNote(color = '#9ff4ff') {
  const c = makeCanvas(128, 128)
  const g = c.getContext('2d')
  g.clearRect(0, 0, 128, 128)
  g.fillStyle = color
  g.font = 'bold 108px serif'
  g.textAlign = 'center'; g.textBaseline = 'middle'
  g.fillText('♪', 64, 64)
  return finish(c)
}

export function texTextBubble(text, color = '#ffffff') {
  const c = makeCanvas(512, 128)
  const g = c.getContext('2d')
  g.clearRect(0, 0, 512, 128)
  g.fillStyle = 'rgba(24,12,64,0.85)'
  g.beginPath(); g.roundRect(8, 12, 496, 86, 40); g.fill()
  g.strokeStyle = color
  g.lineWidth = 5
  g.stroke()
  g.fillStyle = color
  g.font = '600 34px "Pixelify Sans", sans-serif'
  g.textAlign = 'center'
  g.textBaseline = 'middle'
  g.fillText(text, 256, 57)
  return finish(c)
}
