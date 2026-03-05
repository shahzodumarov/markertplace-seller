interface Props { title: string; subtitle?: string; action?: React.ReactNode }
export function Header({ title, subtitle, action }: Props) {
  return (
    <header className="h-16 flex items-center justify-between px-6 border-b border-surface-100 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
      <div>
        <h1 className="text-base font-bold text-surface-900">{title}</h1>
        {subtitle && <p className="text-xs text-surface-400">{subtitle}</p>}
      </div>
      {action && <div>{action}</div>}
    </header>
  )
}