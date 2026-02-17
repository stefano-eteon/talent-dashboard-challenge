import { cn } from '../../lib/utils'

type ProgressBarColor = 'green' | 'yellow' | 'red' | 'blue'
type ProgressBarSize = 'sm' | 'md'

interface ProgressBarProps {
  value: number
  color?: ProgressBarColor
  size?: ProgressBarSize
  className?: string
}

const colorStyles: Record<ProgressBarColor, string> = {
  green: 'bg-green-500',
  yellow: 'bg-yellow-500',
  red: 'bg-red-500',
  blue: 'bg-blue-500',
}

const sizeStyles: Record<ProgressBarSize, string> = {
  sm: 'h-1.5',
  md: 'h-2.5',
}

export function ProgressBar({
  value,
  color = 'blue',
  size = 'md',
  className,
}: ProgressBarProps) {
  const clampedValue = Math.min(100, Math.max(0, value))

  return (
    <div
      className={cn('w-full bg-gray-200 rounded-full overflow-hidden', sizeStyles[size], className)}
    >
      <div
        className={cn('rounded-full transition-all duration-500', colorStyles[color], sizeStyles[size])}
        style={{ width: `${clampedValue}%` }}
      />
    </div>
  )
}
