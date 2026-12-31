'use client'

import * as React from 'react'

import { Button, type ButtonProps } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface CraftButtonLabelProps {
  children: React.ReactNode
  className?: string
}

interface CraftButtonIconProps {
  children: React.ReactNode
  className?: string
}

function CraftButtonLabel({ children, className }: CraftButtonLabelProps) {
  return (
    <span
      className={cn(
        'text-primary-foreground group-hover/button:text-foreground group-focus-visible/button:text-foreground relative z-20 transition-colors duration-300',
        className
      )}
    >
      {children}
    </span>
  )
}

function CraftButtonIcon({ children, className }: CraftButtonIconProps) {
  return (
    <span className={cn('relative z-10 inline-flex size-7 items-center justify-center', className)}>
      <span
        aria-hidden='true'
        className='bg-card pointer-events-none absolute inset-0 -z-10 size-7 rounded-full transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover/button:scale-[15] group-focus-visible/button:scale-[15] motion-reduce:transition-none'
      />
      <span className='bg-card text-primary group-hover/button:bg-primary group-hover/button:text-primary-foreground group-focus-visible/button:bg-primary group-focus-visible/button:text-primary-foreground relative z-10 flex size-7 items-center justify-center rounded-full transition-colors duration-300 motion-reduce:transition-none'>
        {children}
      </span>
    </span>
  )
}

function CraftButton({ children, className, render, ...rest }: ButtonProps) {
  return (
    <Button
      variant='unstyled'
      render={render}
      nativeButton={!render}
      className={cn(
        'bg-primary text-primary-foreground border-primary relative isolate inline-flex min-h-12 items-center gap-3 overflow-hidden rounded-full border pr-2.5 pl-6 text-base font-semibold transition-[transform,box-shadow] duration-150 ease-out hover:shadow-md enabled:active:scale-[0.96] motion-reduce:transition-none motion-reduce:transform-none',
        className
      )}
      {...rest}
    >
      {children}
    </Button>
  )
}

export { CraftButton, CraftButtonIcon, CraftButtonLabel }
