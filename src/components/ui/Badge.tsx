import clsx from 'clsx'
export function Badge({ label, className }: { label: string; className?: string }) {
  return (
    <span className={clsx('inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border', className)}>
      {label}
    </span>
  )
}