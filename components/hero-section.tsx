"use client"

import { useEffect, useRef } from "react"

const CELL_SIZE = 6
const NUM_STATES = 8
const FILL_PROBABILITY = 0.55

// Vibrant NCA palette - each state has its own hue
const PALETTE = [
  // state 0 = dead, not drawn
  "rgba(0,0,0,0)",          // placeholder
  "rgba(10,185,170,0.9)",   // teal
  "rgba(255,110,80,0.85)",  // coral
  "rgba(80,140,255,0.85)",  // blue
  "rgba(245,190,50,0.9)",   // amber
  "rgba(180,80,220,0.8)",   // magenta
  "rgba(60,210,120,0.85)",  // green
  "rgba(255,160,210,0.8)",  // pink
]

// Transition rules inspired by multiple NCA rules running simultaneously
// Each rule governs a subset of states, creating organic Mixture-NCA patterns
function nextState(
  grid: Uint8Array,
  x: number,
  y: number,
  cols: number,
  rows: number,
): number {
  const current = grid[y * cols + x]

  // Count neighbors of each state
  const counts = new Uint8Array(NUM_STATES)
  for (let dy = -1; dy <= 1; dy++) {
    for (let dx = -1; dx <= 1; dx++) {
      if (dx === 0 && dy === 0) continue
      const nx = (x + dx + cols) % cols
      const ny = (y + dy + rows) % rows
      counts[grid[ny * cols + nx]]++
    }
  }

  const alive = 8 - counts[0] // total living neighbors

  if (current === 0) {
    // Birth rules: different states born by different neighbor counts
    if (counts[1] === 3) return 1
    if (counts[2] === 3) return 2
    if (counts[3] === 3) return 3
    if (counts[4] === 2) return 4
    if (counts[5] === 3) return 5
    if (counts[6] === 3) return 6
    if (counts[7] === 2) return 7
    // Spontaneous birth if exactly 3 alive neighbors (general Conway rule)
    if (alive === 3) {
      // Choose the most common living neighbor state
      let maxCount = 0
      let maxState = 1
      for (let s = 1; s < NUM_STATES; s++) {
        if (counts[s] > maxCount) {
          maxCount = counts[s]
          maxState = s
        }
      }
      return maxState
    }
    return 0
  }

  // Survival / death
  // Under/overpopulation kills
  if (alive < 2 || alive > 3) return 0

  // Competition: if neighbors of another state outnumber own state, convert
  for (let s = 1; s < NUM_STATES; s++) {
    if (s !== current && counts[s] > counts[current] && counts[s] >= 2) {
      return s
    }
  }

  return current
}

function createGrid(cols: number, rows: number): Uint8Array {
  const grid = new Uint8Array(cols * rows)
  // Seed clusters of each state
  const numSeeds = Math.floor((cols * rows) * FILL_PROBABILITY / 12)
  for (let s = 1; s < NUM_STATES; s++) {
    for (let i = 0; i < numSeeds; i++) {
      const cx = Math.floor(Math.random() * cols)
      const cy = Math.floor(Math.random() * rows)
      // Seed a small random cluster
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          if (Math.random() < 0.6) {
            const nx = (cx + dx + cols) % cols
            const ny = (cy + dy + rows) % rows
            grid[ny * cols + nx] = s
          }
        }
      }
    }
  }
  return grid
}

function evolve(grid: Uint8Array, cols: number, rows: number): Uint8Array {
  const next = new Uint8Array(cols * rows)
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      next[y * cols + x] = nextState(grid, x, y, cols, rows)
    }
  }
  return next
}

export function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const parent = canvas.parentElement!
    const width = parent.offsetWidth
    const height = parent.offsetHeight
    const dpr = window.devicePixelRatio || 1
    canvas.width = width * dpr
    canvas.height = height * dpr
    canvas.style.width = `${width}px`
    canvas.style.height = `${height}px`

    const ctx = canvas.getContext("2d")
    if (!ctx) return
    ctx.scale(dpr, dpr)

    const cols = Math.ceil(width / CELL_SIZE)
    const rows = Math.ceil(height / CELL_SIZE)
    let grid = createGrid(cols, rows)

    let animId: number
    let lastTime = 0
    const STEP_INTERVAL = 600 // ms between generations

    function draw(time: number) {
      if (!ctx) return

      // Only evolve every STEP_INTERVAL ms
      if (time - lastTime > STEP_INTERVAL) {
        grid = evolve(grid, cols, rows)
        lastTime = time
      }

      ctx.clearRect(0, 0, width, height)

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const state = grid[y * cols + x]
          if (state > 0) {
            ctx.fillStyle = PALETTE[state]
            ctx.fillRect(
              x * CELL_SIZE,
              y * CELL_SIZE,
              CELL_SIZE - 1,
              CELL_SIZE - 1,
            )
          }
        }
      }

      animId = requestAnimationFrame(draw)
    }

    // Initial paint
    animId = requestAnimationFrame(draw)

    return () => cancelAnimationFrame(animId)
  }, [])

  return (
    <header className="relative w-full overflow-hidden">
      <div className="relative h-[50vh] min-h-[360px] max-h-[520px] bg-foreground/[0.02]">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/5 via-background/30 to-background" />
        <div className="absolute inset-0 flex flex-col items-center justify-end pb-12 px-6 text-center">
          <p className="text-sm font-sans uppercase tracking-[0.3em] text-muted-foreground mb-4">
            Tesi di Laurea Magistrale &middot; A.A. 2024/2025
          </p>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground text-balance leading-tight max-w-3xl tracking-tight">
            Ringraziamenti
          </h1>
          <p className="mt-4 text-base md:text-lg text-muted-foreground font-sans max-w-xl text-pretty">
            Luigi Daddario &middot; Artificial Intelligence for Science and Technology
          </p>
        </div>
      </div>
    </header>
  )
}
