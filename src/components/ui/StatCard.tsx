interface Props {
  title: string
  value: string | number
  icon: React.ReactNode
  iconBg?: string
  sub?: string
}
export function StatCard({ title, value, icon, iconBg = 'bg-accent-50 text-accent-500', sub }: Props) {
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-surface-500 uppercase tracking-wider mb-1">{title}</p>
          <p className="text-2xl font-bold text-surface-900">{value}</p>
          {sub && <p className="text-xs text-surface-400 mt-0.5">{sub}</p>}
        </div>
        <div className={`p-3 rounded-xl ${iconBg}`}>{icon}</div>
      </div>
    </div>
  )
}