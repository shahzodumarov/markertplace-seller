import clsx from 'clsx'
import { Loader2 } from 'lucide-react'
import { ButtonHTMLAttributes } from 'react'

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
  icon?: React.ReactNode
}

export function Button({ variant = 'primary', size = 'md', loading, icon, children, className, disabled, ...props }: Props) {
  const variants = {
    primary: 'bg-accent-500 hover:bg-accent-600 text-white shadow-sm shadow-accent-500/30',
    secondary: 'bg-white hover:bg-surface-50 text-surface-700 border border-surface-200 shadow-sm',
    ghost: 'hover:bg-surface-100 text-surface-600 hover:text-surface-900',
    danger: 'bg-red-50 hover:bg-red-100 text-red-600 border border-red-200',
  }
  const sizes = { sm: 'px-3 py-1.5 text-xs gap-1.5', md: 'px-4 py-2 text-sm gap-2', lg: 'px-5 py-2.5 text-sm gap-2' }

  return (
    <button
      className={clsx(
        'inline-flex items-center justify-center font-medium rounded-xl transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed',
        variants[variant], sizes[size], className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? <Loader2 size={13} className="animate-spin" /> : icon}
      {children}
    </button>
  )
}