import clsx from 'clsx'
import { forwardRef, InputHTMLAttributes } from 'react'

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  hint?: string
  icon?: React.ReactNode
}

export const Input = forwardRef<HTMLInputElement, Props>(({ label, error, hint, icon, className, ...props }, ref) => (
  <div className="space-y-1">
    {label && <label className="block text-sm font-medium text-surface-700">{label}</label>}
    <div className="relative">
      {icon && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400">{icon}</span>}
      <input
        ref={ref}
        className={clsx(
          'w-full bg-white border rounded-xl text-surface-900 placeholder-surface-400 text-sm py-2.5 transition-all',
          'focus:outline-none focus:ring-2 focus:ring-accent-500/20 focus:border-accent-500',
          icon ? 'pl-10 pr-4' : 'px-3.5',
          error ? 'border-red-300' : 'border-surface-200',
          className
        )}
        {...props}
      />
    </div>
    {hint && !error && <p className="text-xs text-surface-400">{hint}</p>}
    {error && <p className="text-xs text-red-500">{error}</p>}
  </div>
))
Input.displayName = 'Input'