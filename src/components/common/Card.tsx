import { memo, type ReactNode, type CSSProperties } from 'react'
import { cn } from '@/lib'

interface CardProps {
  children: ReactNode
  className?: string
  hover?: boolean
  onClick?: () => void
  style?: CSSProperties
}

export const Card = memo(function Card({ children, className, hover, onClick, style }: CardProps) {
  return (
    <div
      className={cn(
        'card-bg rounded-xl border card-border shadow-custom overflow-hidden',
        hover && 'cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1',
        className
      )}
      onClick={onClick}
      style={style}
    >
      {children}
    </div>
  )
})
