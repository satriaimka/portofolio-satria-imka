import { cn } from '@/lib/utils'

type SatriaLogoProps = {
  className?: string
  variant?: 'adaptive' | 'white' | 'blue'
  size?: number
}

export function SatriaLogo({ className, variant = 'adaptive', size = 36 }: SatriaLogoProps) {
  if (variant === 'white') {
    return (
      <img
        src='/images/brand/satria-logo-white.png'
        alt=''
        aria-hidden='true'
        width={size}
        height={size}
        decoding='async'
        className={cn('shrink-0 object-contain', className)}
      />
    )
  }

  if (variant === 'blue') {
    return (
      <img
        src='/images/brand/satria-logo-blue.png'
        alt=''
        aria-hidden='true'
        width={size}
        height={size}
        decoding='async'
        className={cn('shrink-0 object-contain', className)}
      />
    )
  }

  return (
    <span className={cn('relative inline-flex shrink-0 items-center justify-center', className)}>
      <img
        src='/images/brand/satria-logo-blue.png'
        alt=''
        aria-hidden='true'
        width={size}
        height={size}
        decoding='async'
        className='size-full object-contain dark:hidden'
      />
      <img
        src='/images/brand/satria-logo-sky.png'
        alt=''
        aria-hidden='true'
        width={size}
        height={size}
        decoding='async'
        className='hidden size-full object-contain dark:block'
      />
    </span>
  )
}
