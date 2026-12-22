import { useEffect, useRef } from 'react'

const tau = Math.PI * 2
const { sin, cos } = Math
const rows = 120,
  columns = 144
const axes = [
  [0, 1, 2, 3],
  [0, 2, 1, 3],
  [0, 3, 1, 2],
  [1, 2, 0, 3],
  [1, 3, 0, 2],
  [2, 3, 0, 1],
]
const square = (p: number) => Math.min(1, Math.max(-1, Math.abs(p - 2) * 2 - 2))
const samples = Array.from({ length: columns }, (_, j) => {
  const p = (j * 4) / columns
  return { a: (p * Math.PI) / 2, u: square(p), v: square((p + 3) % 4) }
})

// Each solid uses the same number of closed curves. Blend their positions
// in object space first, then apply one camera to the whole particle field.
function geometry() {
  const coords = () => new Float32Array(rows * columns * 3)
  const buffers = [coords(), coords(), coords(), coords()]
  const four = new Float32Array(rows * columns * 4)
  for (let i = 0; i < rows; i++) {
    const [a, b, c, d] = axes[Math.floor(i / 20)]
    const axis = Math.floor(i / 40)
    const inset = 1 - (i % 5) * 0.135
    for (let j = 0; j < columns; j++) {
      const { u, v } = samples[j],
        k = i * columns + j
      const cube = buffers[1]
      cube[k * 3 + axis] = (((i % 40) / 39) * 2 - 1) * 124
      cube[k * 3 + ((axis + 1) % 3)] = u * 124
      cube[k * 3 + ((axis + 2) % 3)] = v * 124
      // Four sign choices for each of the six pairs of free axes yield
      // the 24 square faces of a tesseract. Nest four contours in each face.
      four[k * 4 + a] = u * inset
      four[k * 4 + b] = v * inset
      four[k * 4 + c] = i % 20 < 10 ? 1 : -1
      four[k * 4 + d] = Math.floor(i / 5) % 2 ? 1 : -1
    }
  }
  function shape(index: number, t: number) {
    const out = buffers[index]
    if (index === 1) return out
    if (index === 3) {
      const cw = cos(t * 0.57),
        sw = sin(t * 0.57),
        cz = cos(t * 0.29),
        sz = sin(t * 0.29)
      for (let k = 0, p = 0; k < four.length; k += 4, p += 3) {
        const x = four[k],
          y = four[k + 1],
          z = four[k + 2],
          w = four[k + 3]
        const w1 = x * sw + w * cw
        const scale = (92 * 3.8) / (3.8 - z * sz - w1 * cz)
        out[p] = (x * cw - w * sw) * scale
        out[p + 1] = y * scale
        out[p + 2] = (z * cz - w1 * sz) * scale
      }
      return out
    }
    for (let i = 0; i < rows; i++) {
      const lat = ((i + 0.5) / rows - 0.5) * Math.PI
      const r = cos(lat),
        shift = sin(lat * 4 + t * 0.32) * 0.53
      const meridian = ((i % 60) / 60) * Math.PI
      for (let j = 0; j < columns; j++) {
        const { a } = samples[j],
          k = (i * columns + j) * 3
        if (index === 0) {
          const phi =
            lat +
            r * (0.23 * sin(3 * a + lat * 4 + t * 0.33) + 0.13 * sin(5 * a - lat * 2 - t * 0.43))
          const radius =
            176 +
            r * (15 * sin(3 * a + lat * 5 + t * 0.41) + 10 * cos(5 * a - lat * 3 - t * 0.29)) +
            8 * sin(6 * lat + t * 0.48)
          out[k] = radius * cos(phi) * cos(a + shift)
          out[k + 1] = radius * sin(phi)
          out[k + 2] = radius * cos(phi) * sin(a + shift)
        } else {
          // Two counter-rotating shells with twisted meridians.
          const side = i < 60 ? 1 : -1
          const radius = i < 60 ? 184 : 139
          const theta = meridian + side * (t * 0.25 + 0.52 * sin(a * 3 + t * 0.33))
          out[k] = radius * cos(a) * cos(theta)
          out[k + 1] = radius * sin(a)
          out[k + 2] = radius * cos(a) * sin(theta)
        }
      }
    }
    return out
  }
  return shape
}

function renderer() {
  const shape = geometry()
  const xs = new Float32Array(columns),
    ys = new Float32Array(columns),
    zs = new Float32Array(columns)
  return function draw(ctx: CanvasRenderingContext2D, t: number, tilt: number, turn: number) {
    const time = t / 5.5,
      phase = Math.floor(time) % 4
    const blend = Math.max(0, ((time % 1) - 0.58) / 0.42)
    const mix = blend * blend * (3 - 2 * blend)
    const from = shape(phase, t),
      to = mix > 0 ? shape((phase + 1) % 4, t) : from
    ctx.clearRect(-320, -270, 640, 540)
    ctx.save()
    ctx.rotate(-0.36 + tilt * 0.24 + 0.18 * sin(t * 0.46))
    ctx.globalCompositeOperation = 'lighter'
    const shade = ctx.createLinearGradient(-145, -148, 90, 174)
    shade.addColorStop(0, '#37ffbc')
    shade.addColorStop(0.44, '#32efdf')
    shade.addColorStop(0.73, '#29b5fc')
    shade.addColorStop(1, '#716bff')
    ctx.strokeStyle = ctx.fillStyle = shade
    const pitch = 0.36 + tilt + 0.17 * sin(t * 0.34),
      yaw = t * 0.14 + turn
    const cp = cos(pitch),
      sp = sin(pitch),
      cy = cos(yaw),
      sy = sin(yaw)
    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < columns; j++) {
        const k = (i * columns + j) * 3
        const x = from[k] + (to[k] - from[k]) * mix
        const y = from[k + 1] + (to[k + 1] - from[k + 1]) * mix
        const z = from[k + 2] + (to[k + 2] - from[k + 2]) * mix
        const rotated = x * sy + z * cy
        const depth = y * sp + rotated * cp
        const scale = 930 / (930 - depth)
        xs[j] = (x * cy - z * sy) * scale
        ys[j] = (y * cp - rotated * sp) * scale
        zs[j] = depth / 190
      }
      ctx.beginPath()
      for (let j = 0; j < columns; j++) ctx.lineTo(xs[j], ys[j])
      ctx.closePath()
      ctx.lineWidth = i % 8 === 0 ? 0.85 : 0.53
      ctx.globalAlpha = i % 5 === 0 ? 0.36 : 0.16
      ctx.stroke()
      // Draw the points in batches by depth to keep the number of fills low.
      for (let k = 0; k < 3; k++) {
        ctx.beginPath()
        for (let j = 0; j < columns; j++) {
          const z = zs[j]
          if ((z < -0.14 ? 0 : z < 0.44 ? 1 : 2) !== k) continue
          const size = (0.96 + z * 0.46) * (i % 12 === 0 ? 1.38 : 1)
          ctx.rect(xs[j], ys[j], size, size)
        }
        ctx.globalAlpha = [0.29, 0.64, 0.94][k]
        ctx.fill()
      }
    }
    ctx.restore()
  }
}
function drawOrbit(ctx: CanvasRenderingContext2D) {
  let seed = 52
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  function star(x: number, y: number, r: number, color: string) {
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.arc(x, y, r, 0, tau)
    ctx.fill()
    if (r < 1.3) return
    const glow = ctx.createRadialGradient(x, y, 0, x, y, r * 6)
    glow.addColorStop(0, color + '99')
    glow.addColorStop(1, color + '00')
    ctx.fillStyle = glow
    ctx.fillRect(x - r * 6, y - r * 6, r * 12, r * 12)
  }
  for (let i = 0; i < 1350; i++) {
    const a = rand() * tau,
      r = 150 + rand() ** 2 * 136
    ctx.globalAlpha = rand() * 0.86 * (1 - Math.max(0, r - 220) / 70)
    star(
      cos(a) * r * 1.12,
      sin(a) * r * 0.89,
      rand() ** 4 * 1.24 + 0.24,
      rand() > 0.5 ? '#44ffde' : '#409eff',
    )
  }
  ctx.globalAlpha = 1
  for (const [rot, ry, angle] of [
    [-0.52, 96, -0.45],
    [0.48, 122, 2.91],
    [-1.03, 195, 4.9],
  ]) {
    ctx.save()
    ctx.rotate(rot)
    const rx = ry > 170 ? 226 : 266
    ctx.strokeStyle = '#7ed5ff38'
    ctx.lineWidth = 0.78
    ctx.beginPath()
    ctx.ellipse(0, 0, rx, ry, 0, 0, tau)
    ctx.stroke()
    star(rx * cos(angle), ry * sin(angle), 2.8, '#65ffe1')
    star(-rx * cos(angle + 0.24), -ry * sin(angle + 0.24), 2, '#74aaff')
    ctx.restore()
  }
}

export function NeuralField() {
  const ref = useRef<HTMLCanvasElement>(null)
  const space = useRef<HTMLCanvasElement>(null)
  const elapsed = useRef(0)
  useEffect(() => {
    const draw = renderer()
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const el = ref.current!
    const ctx = el.getContext('2d')!
    const bg = space.current!.getContext('2d')!
    let id = 0,
      last = 0,
      visible = false
    let tilt = 0,
      turn = 0,
      tx = 0,
      ty = 0
    function resize() {
      const scale = (Math.min(2, window.devicePixelRatio || 1) * el.clientWidth) / 640
      for (const layer of [bg, ctx]) {
        layer.canvas.width = Math.round(640 * scale)
        layer.canvas.height = Math.round(540 * scale)
        layer.setTransform(scale, 0, 0, scale, 320 * scale, 270 * scale)
      }
      drawOrbit(bg)
      draw(ctx, elapsed.current, tilt, turn)
    }
    function frame(now: number) {
      id = requestAnimationFrame(frame)
      if (now - last < 33) return
      elapsed.current += Math.min(65, now - last) / 1000
      last = now
      tilt += (ty - tilt) * 0.08
      turn += (tx - turn) * 0.08
      draw(ctx, elapsed.current, tilt, turn)
    }
    function sync() {
      cancelAnimationFrame(id)
      if (visible && !motion.matches && !document.hidden) id = requestAnimationFrame(frame)
    }
    function pointer(e: PointerEvent) {
      const rect = el.getBoundingClientRect()
      tx = (e.clientX - rect.left) / rect.width - 0.5
      ty = (e.clientY - rect.top) / rect.height - 0.5
    }
    function reset() {
      tx = ty = 0
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    observer.observe(el)
    const sizing = new ResizeObserver(resize)
    sizing.observe(el)
    el.addEventListener('pointermove', pointer)
    el.addEventListener('pointerleave', reset)
    motion.addEventListener('change', sync)
    document.addEventListener('visibilitychange', sync)
    return () => {
      observer.disconnect()
      sizing.disconnect()
      cancelAnimationFrame(id)
      motion.removeEventListener('change', sync)
      document.removeEventListener('visibilitychange', sync)
      el.removeEventListener('pointermove', pointer)
      el.removeEventListener('pointerleave', reset)
    }
  }, [])
  return (
    <figure
      className="field"
      aria-label="A particle field morphing into a cube, sphere and projected tesseract"
    >
      <canvas aria-hidden="true" ref={space} />
      <canvas aria-hidden="true" ref={ref} />
      <span className="cross tl" />
      <span className="cross tr" />
      <span className="cross bl" />
      <span className="cross br" />
    </figure>
  )
}
