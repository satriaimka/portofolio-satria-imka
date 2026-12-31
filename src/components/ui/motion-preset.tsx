'use client'

import * as React from 'react'
import {
  motion,
  useInView,
  useReducedMotion,
  type HTMLMotionProps,
  type Transition,
  type UseInViewOptions,
  type Variant
} from 'motion/react'

type MotionComponentKey = 'div' | 'section' | 'article' | 'p' | 'h2' | 'h3' | 'span'

interface MotionPresetProps {
  children?: React.ReactNode
  className?: string
  component?: MotionComponentKey
  transition?: Transition
  delay?: number
  inView?: boolean
  inViewMargin?: UseInViewOptions['margin']
  inViewOnce?: boolean
  blur?: string | boolean
  slide?: { direction?: 'up' | 'down' | 'left' | 'right'; offset?: number } | boolean
  fade?: { initialOpacity?: number; opacity?: number } | boolean
  zoom?: { initialScale?: number; scale?: number } | boolean
  motionProps?: Omit<HTMLMotionProps<'div'>, 'children' | 'className' | 'transition'>
}

const COMPONENTS: Record<MotionComponentKey, typeof motion.div> = {
  div: motion.div,
  section: motion.section as typeof motion.div,
  article: motion.article as typeof motion.div,
  p: motion.p as typeof motion.div,
  h2: motion.h2 as typeof motion.div,
  h3: motion.h3 as typeof motion.div,
  span: motion.span as typeof motion.div
}

function MotionPreset({
  children,
  className,
  component = 'div',
  transition = { duration: 0.5, ease: [0.23, 1, 0.32, 1] },
  delay = 0,
  inView = true,
  inViewMargin = '0px',
  inViewOnce = true,
  blur = false,
  slide = false,
  fade = true,
  zoom = false,
  motionProps = {}
}: MotionPresetProps) {
  const ref = React.useRef<HTMLDivElement>(null)
  const isReduced = useReducedMotion()
  const isInView = useInView(ref, { once: inViewOnce, margin: inViewMargin, amount: 'some' })
  const active = !inView || isInView

  const hidden: Variant = {}
  const visible: Variant = {}

  if (blur && !isReduced) {
    hidden.filter = blur === true ? 'blur(10px)' : `blur(${blur})`
    visible.filter = 'blur(0px)'
    visible.transitionEnd = { filter: 'none' }
  }

  if (slide && !isReduced) {
    const offset = slide === true ? 50 : (slide.offset ?? 50)
    const direction = slide === true ? 'left' : (slide.direction ?? 'left')
    const axis = direction === 'up' || direction === 'down' ? 'y' : 'x'
    hidden[axis] = direction === 'left' || direction === 'up' ? -offset : offset
    visible[axis] = 0
  }

  if (fade) {
    hidden.opacity = fade === true ? 0 : (fade.initialOpacity ?? 0)
    visible.opacity = fade === true ? 1 : (fade.opacity ?? 1)
  }

  if (zoom && !isReduced) {
    hidden.scale = zoom === true ? 0.92 : (zoom.initialScale ?? 0.92)
    visible.scale = zoom === true ? 1 : (zoom.scale ?? 1)
  }

  const Component = COMPONENTS[component]

  if (isReduced) {
    const StaticTag = component
    return <StaticTag className={className}>{children}</StaticTag>
  }

  return (
    <Component
      ref={ref}
      initial='hidden'
      animate={active ? 'visible' : 'hidden'}
      variants={{ hidden, visible }}
      transition={{ ...transition, delay: (transition?.delay ?? 0) + delay }}
      className={className}
      {...motionProps}
    >
      {children}
    </Component>
  )
}

export { MotionPreset, type MotionPresetProps }
