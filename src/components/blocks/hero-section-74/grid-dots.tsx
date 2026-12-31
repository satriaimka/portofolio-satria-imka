'use client'

import { useEffect, useMemo, useRef } from 'react'

import { cn } from '@/lib/utils'
import { GRIDS, SLOTS, useActive, type SlotMap } from '@/components/blocks/hero-section-74/data'

type GridDotsProps = {
  usedSlots: Set<number>
  startAfter: number
  isPaused: boolean
}

type GridType = { cols: number; rows: number }

const COPY_CELLS = ['1-1', '2-1', '3-1', '1-2', '2-2', '3-2', '1-3', '2-3', '3-3']

const LAYERS = [
  {
    key: 'mobile',
    grid: GRIDS.mobile,
    map: SLOTS.mobile,
    className: 'sm:hidden',
    avoid: [] as string[],
    taken: [] as string[]
  },
  {
    key: 'tablet',
    grid: GRIDS.tablet,
    map: SLOTS.tablet,
    className: 'hidden sm:block lg:hidden',
    avoid: [] as string[],
    taken: [] as string[]
  },
  {
    key: 'compact',
    grid: GRIDS.compact,
    map: SLOTS.compact,
    className: 'hidden lg:block xl:hidden',
    avoid: COPY_CELLS,
    taken: ['7-4']
  },
  {
    key: 'desktop',
    grid: GRIDS.desktop,
    map: SLOTS.desktop,
    className: 'hidden xl:block',
    avoid: COPY_CELLS,
    taken: ['8-4']
  }
]

const SPEED = 150
const DASH = 38

const litCorners = (map: SlotMap, usedSlots: Set<number>) => {
  const lit = new Set<string>()

  usedSlots.forEach(slot => {
    const [col, row] = map[slot]
    lit.add(`${col - 1}-${row - 1}`)
    lit.add(`${col}-${row - 1}`)
    lit.add(`${col - 1}-${row}`)
    lit.add(`${col}-${row}`)
  })

  return lit
}

type EdgeType = { key: string; a: string; b: string; isOpen: boolean }

const gridEdges = (grid: GridType, taken: Set<string>, avoid: Set<string>) => {
  const inside = (col: number, row: number) => col >= 1 && row >= 1 && col <= grid.cols && row <= grid.rows
  const isFree = (col: number, row: number) => !inside(col, row) || !taken.has(`${col}-${row}`)
  const isAvoided = (col: number, row: number) => inside(col, row) && avoid.has(`${col}-${row}`)

  const edges: EdgeType[] = []

  for (let row = 0; row <= grid.rows; row++) {
    for (let col = 1; col <= grid.cols; col++) {
      if (isAvoided(col, row) || isAvoided(col, row + 1)) continue
      edges.push({
        key: `x-${col}-${row}`,
        a: `${col - 1}-${row}`,
        b: `${col}-${row}`,
        isOpen: isFree(col, row) && isFree(col, row + 1)
      })
    }
  }

  for (let col = 0; col <= grid.cols; col++) {
    for (let row = 1; row <= grid.rows; row++) {
      if (isAvoided(col, row) || isAvoided(col + 1, row)) continue
      edges.push({
        key: `y-${col}-${row}`,
        a: `${col}-${row - 1}`,
        b: `${col}-${row}`,
        isOpen: isFree(col, row) && isFree(col + 1, row)
      })
    }
  }

  return edges
}

const route = (allEdges: EdgeType[]) => {
  let edges = allEdges

  for (;;) {
    const degree = new Map<string, number>()
    edges.forEach(edge => {
      degree.set(edge.a, (degree.get(edge.a) ?? 0) + 1)
      degree.set(edge.b, (degree.get(edge.b) ?? 0) + 1)
    })

    const kept = edges.filter(edge => (degree.get(edge.a) ?? 0) > 1 && (degree.get(edge.b) ?? 0) > 1)
    if (kept.length === edges.length) break
    edges = kept
  }

  const links = new Map<string, { to: string; edge: EdgeType }[]>()
  edges.forEach(edge => {
    links.set(edge.a, [...(links.get(edge.a) ?? []), { to: edge.b, edge }])
    links.set(edge.b, [...(links.get(edge.b) ?? []), { to: edge.a, edge }])
  })

  const todo = new Set(edges.filter(edge => edge.isOpen))
  if (todo.size === 0) return []

  const distance = (from: string) => {
    const seen = new Map([[from, 0]])
    const queue = [from]

    while (queue.length > 0) {
      const dot = queue.shift() as string
      const steps = seen.get(dot) as number
      if ((links.get(dot) ?? []).some(({ edge }) => todo.has(edge))) return steps
      ;(links.get(dot) ?? []).forEach(({ to }) => {
        if (seen.has(to)) return
        seen.set(to, steps + 1)
        queue.push(to)
      })
    }
    return Infinity
  }

  const xy = (dot: string) => dot.split('-').map(Number)
  const heading = (from: string, to: string) => (xy(from)[0] === xy(to)[0] ? 'y' : 'x')

  const first = [...todo][0]
  const points = [first.a, first.b]
  let at = first.b
  let cameBy: EdgeType = first
  let way = heading(first.a, first.b)

  todo.delete(first)

  for (let step = 0; todo.size > 0 && step < 2000; step++) {
    const options = (links.get(at) ?? []).filter(({ edge }) => edge !== cameBy)
    if (options.length === 0) break

    const fresh = options.filter(({ edge }) => todo.has(edge))
    const pool = fresh.length > 0 ? fresh : options

    const pick = pool.reduce((best, option) => {
      const score = (candidate: (typeof options)[number]) =>
        (fresh.length > 0 ? 0 : distance(candidate.to) * 2) + (heading(at, candidate.to) === way ? 0 : 1)
      return score(option) < score(best) ? option : best
    })

    todo.delete(pick.edge)
    way = heading(at, pick.to)
    points.push(pick.to)
    cameBy = pick.edge
    at = pick.to
  }

  const home = points[0]
  const stepsHome = (from: string) => {
    const seen = new Map([[from, 0]])
    const queue = [from]
    while (queue.length > 0) {
      const dot = queue.shift() as string
      if (dot === home) return seen.get(dot) as number
      ;(links.get(dot) ?? []).forEach(({ to }) => {
        if (seen.has(to)) return
        seen.set(to, (seen.get(dot) as number) + 1)
        queue.push(to)
      })
    }
    return Infinity
  }

  for (let step = 0; at !== home && step < 200; step++) {
    const options = (links.get(at) ?? []).filter(({ edge }) => edge !== cameBy && !(edge === first && at === first.b))
    if (options.length === 0) break
    const pick = options.reduce((best, option) => (stepsHome(option.to) < stepsHome(best.to) ? option : best))
    points.push(pick.to)
    cameBy = pick.edge
    at = pick.to
  }

  return points
}

const keyframesFor = (points: string[], grid: GridType, width: number, height: number) => {
  const xy = (dot: string) => {
    const [col, row] = dot.split('-').map(Number)
    return [(col / grid.cols) * width, (row / grid.rows) * height]
  }

  const coords = points.map(xy)
  const lengths = coords.slice(1).map(([x, y], index) => Math.hypot(x - coords[index][0], y - coords[index][1]))
  const total = lengths.reduce((sum, length) => sum + length, 0)
  const frames: Keyframe[] = []
  let travelled = 0

  const at = ([x, y]: number[], angle: number, offset: number) => ({
    transform: `translate(${x - DASH / 2}px, ${y - 1}px) rotate(${angle}deg)`,
    offset
  })

  coords.slice(1).forEach(([x, y], index) => {
    const [px, py] = coords[index]
    const angle = Math.abs(x - px) > Math.abs(y - py) ? 0 : 90
    frames.push(at([px, py], angle, travelled / total))
    travelled += lengths[index]
    frames.push(at([x, y], angle, travelled / total))
  })

  return { frames, duration: (total / SPEED) * 1000 }
}

const Layer = ({
  layer,
  usedSlots,
  startAfter,
  isPaused
}: {
  layer: (typeof LAYERS)[number]
  usedSlots: Set<number>
  startAfter: number
  isPaused: boolean
}) => {
  const ref = useRef<HTMLDivElement>(null)
  const dashRef = useRef<HTMLSpanElement>(null)
  const animationRef = useRef<Animation | null>(null)
  const isActive = useActive(ref)

  const { grid, map, className, avoid, taken } = layer
  const slotsKey = [...usedSlots].sort((first, second) => first - second).join(',')

  const { lit, points } = useMemo(() => {
    const slots = slotsKey ? slotsKey.split(',').map(Number) : []
    const takenCells = new Set(taken)
    slots.forEach(slot => takenCells.add(`${map[slot][0]}-${map[slot][1]}`))

    return {
      lit: litCorners(map, new Set(slots)),
      points: route(gridEdges(grid, takenCells, new Set(avoid)))
    }
  }, [slotsKey, grid, map, taken, avoid])

  const routeKey = points.join('|')

  useEffect(() => {
    const element = ref.current
    const dash = dashRef.current

    if (!element || !dash || points.length < 2) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const start = () => {
      const { width, height } = element.getBoundingClientRect()
      if (width === 0 || height === 0) return

      const previous = animationRef.current
      const progress = previous?.effect?.getComputedTiming().progress ?? 0
      previous?.cancel()

      const { frames, duration } = keyframesFor(points, grid, width, height)
      const animation = dash.animate(frames, { duration, iterations: Infinity, easing: 'linear' })
      animation.currentTime = progress * duration
      animationRef.current = animation
    }

    const timer = window.setTimeout(() => {
      dash.style.opacity = '1'
      start()
    }, startAfter * 1000)

    const observer = new ResizeObserver(() => {
      if (animationRef.current) start()
    })

    observer.observe(element)

    return () => {
      window.clearTimeout(timer)
      observer.disconnect()
      animationRef.current?.cancel()
      animationRef.current = null
      dash.style.opacity = '0'
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [routeKey, startAfter])

  useEffect(() => {
    const animation = animationRef.current
    if (!animation) return
    if (isActive && !isPaused) animation.play()
    else animation.pause()
  }, [isActive, isPaused])

  return (
    <div
      ref={ref}
      aria-hidden='true'
      className={cn('pointer-events-none absolute inset-0 lg:col-[1/-1] lg:row-[1/-1]', className)}
    >
      <span ref={dashRef} className='satria-walker absolute top-0 left-0 h-[2px] opacity-0' style={{ width: DASH }} />
      {Array.from({ length: (grid.cols + 1) * (grid.rows + 1) }, (_, index) => {
        const col = index % (grid.cols + 1)
        const row = Math.floor(index / (grid.cols + 1))

        return (
          <span
            key={index}
            style={{ left: `${(col / grid.cols) * 100}%`, top: `${(row / grid.rows) * 100}%` }}
            className={cn(
              'bg-(--grid-dot) absolute size-[5px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]',
              lit.has(`${col}-${row}`) ? 'opacity-100' : 'opacity-[0.14]'
            )}
          />
        )
      })}
    </div>
  )
}

export default function GridDots({ usedSlots, startAfter, isPaused }: GridDotsProps) {
  return (
    <>
      {LAYERS.map(layer => (
        <Layer key={layer.key} layer={layer} usedSlots={usedSlots} startAfter={startAfter} isPaused={isPaused} />
      ))}
    </>
  )
}
