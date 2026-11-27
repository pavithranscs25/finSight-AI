import { ArrowUpRight, Lightbulb, Sparkles } from 'lucide-react'

const toneIcons = { green: Lightbulb, blue: Sparkles, amber: ArrowUpRight }

export default function InsightCard({ tone = 'green', title, children, tag = 'AI INSIGHT', compact = false }) {
  const Icon = toneIcons[tone]
  return (
    <article className={`insight-card insight-${tone} ${compact ? 'insight-compact' : ''}`}>
      <div className="insight-icon"><Icon size={17} /></div>
      <div className="insight-copy"><div className="insight-kicker">{tag}</div><h3>{title}</h3><p>{children}</p></div>
      {!compact && <ArrowUpRight size={17} className="insight-arrow" />}
    </article>
  )
}
