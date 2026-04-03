import { cn } from '@/lib/utils'

export function Container({ className, children, as: Comp = 'div', ...props }) {
  return (
    <Comp
      className={cn('mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8', className)}
      {...props}
    >
      {children}
    </Comp>
  )
}
