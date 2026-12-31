import * as React from 'react'

import { cn } from '@/lib/utils'

function Input({ className, type, ...props }: React.ComponentProps<'input'>) {
  return (
    <input
      type={type}
      data-slot='input'
      className={cn(
        'border-input bg-background text-foreground placeholder:text-muted-foreground flex min-h-11 w-full rounded-lg border px-3.5 py-2.5 text-base transition-colors outline-none focus-visible:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-50',
        className
      )}
      {...props}
    />
  )
}

export { Input }
