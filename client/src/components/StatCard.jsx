import { ArrowDownRight, ArrowUpRight } from 'lucide-react'

export default function StatCard({ label, value, change, tone = 'green', icon: Icon, iconTone = 'green', detail }) {
  const positive = change?.startsWith('+')
  return (
    <article className="stat-card">
      <div className="stat-top"><span>{label}</span>{Icon && <div className={`stat-icon icon-${iconTone}`}><Icon size={18} /></div>}</div>
      <div className="stat-value">{value}</div>
      <div className="stat-footer">
        {change && <span className={`stat-change ${tone === 'red' ? 'change-red' : positive ? 'change-positive' : 'change-neutral'}`}>
          {tone === 'red' || !positive ? <ArrowDownRight size={14} /> : <ArrowUpRight size={14} />}{change}
        </span>}
        <span className="stat-detail">{detail}</span>
      </div>
    </article>
  )
}
