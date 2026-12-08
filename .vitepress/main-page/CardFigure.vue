<template>
  <svg
    v-if="kind === 'bugfix'"
    class="fig spray"
    :class="{ run }"
    viewBox="0 0 1368 440"
    style="--vw: 1368; --vh: 440"
    preserveAspectRatio="xMidYMid meet"
    aria-hidden="true"
  >
    <defs>
      <mask :id="maskId" maskUnits="userSpaceOnUse" x="-40" y="-40" width="1450" height="520">
        <path
          v-for="(item, index) in spray"
          :key="index"
          class="stroke"
          :d="item.d"
          pathLength="1"
          :style="{ '--dur': item.dur + 'ms', '--delay': item.start + 'ms' }"
        />
        <rect class="settle" x="-40" y="-40" width="1450" height="520" fill="#fff" :style="{ '--settle': settleAt + 'ms' }" />
      </mask>
    </defs>
    <path :d="markD" fill="currentColor" fill-rule="evenodd" :mask="`url(#${maskId})`" />
  </svg>
  <svg
    v-else-if="kind === 'honest'"
    class="fig key"
    viewBox="-176 -67 353 154"
    style="--vw: 353; --vh: 154"
    preserveAspectRatio="xMidYMid meet"
    aria-hidden="true"
  >
    <path
      fill="currentColor"
      transform="rotate(90) scale(-1 1) translate(-369 -336.5)"
      d="M331 507 H387 A43 43 0 1 0 387 421 A22 22 0 0 1 365 399 V393 H369 A2 2 0 0 0 371 391 V381 A2 2 0 0 0 369 379 H365 V367 H369 A2 2 0 0 0 371 365 V355 A2 2 0 0 0 369 353 H365 L365 220 A3 3 0 0 1 368 217 L377 217 A3 3 0 0 0 380 214 A3 3 0 0 1 383 211 L391 211 A3 3 0 0 1 394 214 L394 218 A3 3 0 0 0 397 221 L404 221 A3 3 0 0 0 407 218 L407 209 A3 3 0 0 0 404 206 L401 206 A3 3 0 0 1 398 203 L398 199 A3 3 0 0 1 401 196 L404 196 A3 3 0 0 0 407 193 L407 184 A3 3 0 0 0 404 181 L397 181 A3 3 0 0 0 394 184 L394 190 A3 3 0 0 1 391 193 L383 193 A3 3 0 0 1 380 190 A3 3 0 0 0 377 187 L368 187 A3 3 0 0 1 365 184 L365 176 H369 A2 2 0 0 0 371 174 V168 A2 2 0 0 0 369 166 H349 A2 2 0 0 0 347 168 V174 A2 2 0 0 0 349 176 H353 V353 H349 A2 2 0 0 0 347 355 V365 A2 2 0 0 0 349 367 H353 V379 H349 A2 2 0 0 0 347 381 V391 A2 2 0 0 0 349 393 H353 V399 A22 22 0 0 1 331 421 A43 43 0 1 0 331 507 Z"
    />
  </svg>
  <img
    v-else-if="kind === 'aktiv'"
    class="fig aktiv"
    src="./aktiv-mark.png"
    style="--vw: 803; --vh: 855"
    alt=""
  />
  <svg
    v-else-if="kind === 'fun'"
    class="fig mark fun"
    viewBox="0 0 496 300"
    style="--vw: 496; --vh: 300"
    preserveAspectRatio="xMidYMid meet"
    aria-hidden="true"
  >
    <path :d="funD" fill="currentColor" fill-rule="evenodd" />
  </svg>
  <svg
    v-else
    class="fig lf"
    :class="[kind, { run }]"
    :viewBox="geo.vb"
    :style="{ '--vw': geo.w, '--vh': geo.h }"
    preserveAspectRatio="xMidYMid meet"
    aria-hidden="true"
  >
    <defs>
      <linearGradient :id="gradId" gradientUnits="userSpaceOnUse" :x1="geo.x1" y1="0" :x2="geo.x2" y2="0">
        <stop offset="0" stop-color="currentColor" stop-opacity="0" />
        <stop offset="0.3" stop-color="currentColor" stop-opacity="0.55" />
        <stop offset="1" stop-color="currentColor" stop-opacity="1" />
      </linearGradient>
      <mask v-if="spec.dashed" :id="maskId" maskUnits="userSpaceOnUse" :x="geo.box.x" :y="geo.box.y" :width="geo.box.w" :height="geo.box.h">
        <path class="reveal" :d="geo.d" pathLength="1" :stroke-width="spec.wide + 8" />
      </mask>
    </defs>
    <path
      class="haze"
      :class="{ still: spec.dashed }"
      :mask="spec.dashed ? `url(#${maskId})` : undefined"
      :d="geo.d"
      :stroke="`url(#${gradId})`"
      :stroke-width="spec.wide"
      pathLength="1"
    />
    <path
      class="core"
      :class="{ dashed: spec.dashed }"
      :mask="spec.dashed ? `url(#${maskId})` : undefined"
      :d="geo.d"
      :stroke="`url(#${gradId})`"
      :pathLength="spec.dashed ? undefined : 1"
    />
    <path class="plane" :d="PLANE[spec.plane]" :transform="geo.plane" />
  </svg>
</template>

<script setup lang="ts">
import { computed, useId } from 'vue'
import markRaw from './bugfix-mark.svg?raw'
import funMarkRaw from './fun-mark.svg?raw'

const props = defineProps<{ kind: 'track' | 'focus' | 'ultra' | 'fun' | 'bugfix' | 'honest' | 'aktiv'; run: boolean }>()

const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
const gradId = 'fg' + uid
const maskId = 'fm' + uid

const markD = (markRaw.match(/d="([^"]+)"/) || ['', ''])[1]
const funD = (funMarkRaw.match(/d="([^"]+)"/) || ['', ''])[1]

type PlaneKey = 'h' | 'm' | 's'
const PLANE: Record<PlaneKey, string> = {
  h: 'M0 -50C3.5 -50 5.5 -46 5.5 -40L5.5 -12L47 11L47 17L5.5 4L5.5 30L19 40L19 45L3 41L0 48L-3 41L-19 45L-19 40L-5.5 30L-5.5 4L-47 17L-47 11L-5.5 -12L-5.5 -40C-5.5 -46 -3.5 -50 0 -50ZM15 -13L22 -13L22 2L15 2ZM-22 -13L-15 -13L-15 2L-22 2Z',
  m: 'M0 -45C2.5 -41 4 -35 4.5 -28L5.5 -16L13 -12L13 -9L6 -9L6 -4L33 22L33 28L8 27L7 33L3.5 40L-3.5 40L-7 33L-8 27L-33 28L-33 22L-6 -4L-6 -9L-13 -9L-13 -12L-5.5 -16L-4.5 -28C-4 -35 -2.5 -41 0 -45Z',
  s: 'M0 -26L27 10L24 14L13 9L7 15L0 10L-7 15L-13 9L-24 14L-27 10Z',
}
const PLANE_BOX: Record<PlaneKey, [number, number, number, number]> = {
  h: [-50, -51, 100, 100],
  m: [-44, -46.5, 88, 88],
  s: [-30, -30, 60, 60],
}

type LoopKind = 'track' | 'focus' | 'ultra'
type Spec = { n: number; R: number; D: number; plane: PlaneKey; dashed?: boolean; wide: number; ps: number }
const LOOP = { R: 10, D: 22, wide: 7, ps: 22 }
const SPEC: Record<LoopKind, Spec> = {
  track: { n: 1, ...LOOP, plane: 's', dashed: true },
  focus: { n: 1, ...LOOP, plane: 'm', ps: 27 },
  ultra: { n: 4, ...LOOP, plane: 'h' },
}

const spec = computed(() => SPEC[props.kind === 'track' || props.kind === 'ultra' ? props.kind : 'focus'])

const geo = computed(() => {
  const s = spec.value
  const per = 72
  const steps = per * s.n
  const t0 = -Math.PI
  const span = 2 * Math.PI * s.n
  const pts: [number, number][] = []
  const lead = 1.6 * s.D
  let x = 0
  pts.push([-lead, 0])
  for (let i = 0; i <= steps; i++) {
    const u = i / steps
    const t = t0 + u * span
    if (i > 0) {
      const tp = t0 + ((i - 1) / steps) * span
      x += (s.R - s.D * Math.cos((t + tp) / 2)) * (span / steps)
    }
    pts.push([x, -s.D * (1 + Math.cos(t))])
  }
  const aft = s.plane === 's' ? 5.5 : s.plane === 'm' ? 10.63 : 10.78
  const swallow = s.plane === 's' ? s.wide / 2 + 0.8 : 1.5
  const tailGap = aft - swallow
  const xe = x + lead * 0.9
  pts.push([xe, 0])
  const px = xe + tailGap
  const xs = pts.map((p) => p[0])
  const ys = pts.map((p) => p[1])
  const pad = Math.max(s.wide, 6)
  const minX = Math.min(...xs) - pad
  const maxX = px + s.ps * 0.55 + 2
  const minY = Math.min(...ys) - pad
  const maxY = Math.max(...ys, s.ps * 0.5) + pad
  const [bx, by, bw, bh] = PLANE_BOX[s.plane]
  const plane = [
    `translate(${px.toFixed(1)} 0)`,
    'rotate(90)',
    `scale(${(s.ps / 100).toFixed(4)})`,
    'translate(-50 -50)',
    `scale(${(100 / bw).toFixed(4)} ${(100 / bh).toFixed(4)})`,
    `translate(${(-bx).toFixed(1)} ${(-by).toFixed(1)})`,
  ].join(' ')
  return {
    d: 'M' + pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L'),
    vb: `${minX.toFixed(1)} ${minY.toFixed(1)} ${(maxX - minX).toFixed(1)} ${(maxY - minY).toFixed(1)}`,
    box: { x: minX, y: minY, w: maxX - minX, h: maxY - minY },
    x1: Math.min(...xs),
    x2: xe,
    w: +((maxX - minX).toFixed(1)),
    h: +((maxY - minY).toFixed(1)),
    plane,
  }
})

const SPRAY_STROKES: number[][][] = [
  [[66, 218], [18, 390]],
  [[34, 366], [244, 204]],
  [[262, 198], [46, 216], [86, 118], [292, 58], [306, 86]],
  [[162, 98], [166, 134]],
  [[178, 340], [344, 294]],
  [[230, 314], [344, 194]],
  [[310, 158], [310, 116]],
  [[348, 188], [392, 298], [418, 306]],
  [[394, 122], [364, 132]],
  [[440, 388], [396, 112], [552, 72]],
  [[442, 100], [448, 138]],
  [[470, 182], [642, 266], [650, 238]],
  [[500, 178], [706, 72]],
  [[632, 416], [716, 16]],
  [[668, 310], [786, 246]],
  [[710, 72], [850, 158]],
  [[780, 196], [788, 228], [862, 196], [874, 226]],
  [[802, 332], [788, 230]],
  [[800, 346], [952, 230]],
  [[844, 176], [854, 160], [916, 190]],
  [[908, 394], [954, 226], [992, 180]],
  [[986, 284], [1034, 278]],
  [[1022, 284], [998, 398]],
  [[1054, 146], [1032, 270], [1160, 346]],
  [[1058, 264], [1182, 206]],
  [[1176, 262], [1140, 270]],
  [[1176, 294], [1180, 260], [1340, 152]],
  [[1196, 260], [1276, 308], [1320, 394]],
]

function strokeLen(pts: number[][]) {
  let total = 0
  for (let i = 1; i < pts.length; i++) {
    const dx = pts[i][0] - pts[i - 1][0]
    const dy = pts[i][1] - pts[i - 1][1]
    total += Math.hypot(dx, dy)
  }
  return total
}

const SPRAY_SPEED = 2800
const spray: { d: string; start: number; dur: number }[] = []
let sprayClock = 0
SPRAY_STROKES.forEach((pts, index) => {
  if (index) {
    const prev = SPRAY_STROKES[index - 1]
    const a = prev[prev.length - 1]
    const b = pts[0]
    const gap = Math.hypot(b[0] - a[0], b[1] - a[1])
    sprayClock += Math.max(22, 24 * Math.min(1.3, gap / 160))
  }
  const length = strokeLen(pts)
  const dur = (length / SPRAY_SPEED) * 1000
  spray.push({
    d: pts.map((p, n) => (n ? 'L' : 'M') + p[0] + ' ' + p[1]).join(''),
    start: sprayClock,
    dur,
  })
  sprayClock += dur
})
const settleAt = sprayClock + 40
</script>

<style scoped>
.fig {
  display: block;
  overflow: visible;
}

.fig.lf,
.fig.spray,
.fig.key,
.fig.mark {
  aspect-ratio: var(--vw) / var(--vh);
  width: calc(var(--fig-h, 140px) * var(--vw) / var(--vh));
  max-width: none;
  height: auto;
  color: var(--ink);
}

.fig.aktiv {
  width: auto;
  max-width: none;
  aspect-ratio: 803 / 855;
  height: var(--aktiv-h, calc(var(--card-h, 280px) - 2 * var(--aktiv-inset, 58px)));
}

.haze,
.core,
.reveal {
  fill: none;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.haze {
  stroke-opacity: 0.16;
}

.core {
  stroke-width: 2;
}

.plane {
  fill: currentColor;
}

.haze:not(.still),
.core:not(.dashed),
.reveal {
  stroke-dasharray: 1;
  stroke-dashoffset: 0;
}

.lf.run .haze:not(.still),
.lf.run .core:not(.dashed),
.lf.run .reveal {
  stroke-dashoffset: 1;
  animation: fig-draw 1.1s cubic-bezier(0.32, 0.72, 0, 1) forwards;
}

.core.dashed {
  stroke-dasharray: 4 4;
}

.reveal {
  stroke: #fff;
}

.lf .plane {
  opacity: 1;
}

.lf.run .plane {
  opacity: 0;
  animation: fig-in 0.35s ease-out 0.75s both;
}

.stroke {
  fill: none;
  stroke: #fff;
  stroke-width: 64;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 0;
}

.spray.run .stroke {
  stroke-dashoffset: 1;
  animation: fig-draw var(--dur) linear var(--delay) both;
}

.settle {
  opacity: 1;
}

.spray.run .settle {
  opacity: 0;
  animation: fig-in 240ms linear var(--settle) both;
}

@keyframes fig-draw {
  to {
    stroke-dashoffset: 0;
  }
}

@keyframes fig-in {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}


@media (prefers-reduced-motion: reduce) {
  .lf.run .haze:not(.still),
  .lf.run .core:not(.dashed),
  .lf.run .reveal,
  .spray.run .stroke {
    animation: none;
    stroke-dashoffset: 0;
  }

  .lf.run .plane,
  .spray.run .settle {
    animation: none;
    opacity: 1;
  }
}
</style>
