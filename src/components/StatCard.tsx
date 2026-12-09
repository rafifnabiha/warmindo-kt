import type { ReactNode } from 'react'

export default function StatCard({
  label,
  value,
  icon,
  tone,
  sub
}: {
  label: string
  value: string
  icon: ReactNode
  tone: string
  sub?: string
}) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <span>{label}</span>
        <span className={`stat-icon ${tone}`}>{icon}</span>
      </div>
      <strong>{value}</strong>
      {sub && <small>{sub}</small>}
    </div>
  )
}
