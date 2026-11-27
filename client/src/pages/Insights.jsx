import { ArrowDownRight, ArrowUpRight, Lightbulb, Sparkles, TrendingUp } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import InsightCard from '../components/InsightCard.jsx'
import { formatMoney } from '../components/TransactionTable.jsx'
import { useFinance } from '../context/FinanceContext.jsx'

export default function Insights() {
  const { transactions, settings } = useFinance()
  const expenses = transactions.filter(item => item.type === 'expense')
  const total = expenses.reduce((sum, item) => sum + Number(item.amount), 0)
  const dining = expenses.filter(item => item.category === 'Dining').reduce((sum, item) => sum + Number(item.amount), 0)
  const biggest = expenses.reduce((largest, item) => Number(item.amount) > Number(largest?.amount || 0) ? item : largest, null)
  const dailyAverage = Math.round(total / Math.max(new Set(expenses.map(item => item.date)).size, 1))

  return <>
    <PageHeader title="A little more clarity" description="Thoughtful observations based on the sample data in your account." />
    <div className="ai-banner"><div className="ai-banner-glow" /><div className="ai-banner-icon"><Sparkles size={21} /></div><div><span className="ai-banner-kicker">YOUR FINANCIAL SNAPSHOT <span>DEMO</span></span><h2>You're making thoughtful progress.</h2><p>Your spending and saving habits are starting to tell a story. Here are a few things worth noticing this month.</p></div><div className="ai-banner-stat"><strong>{formatMoney(total, settings.currency, true)}</strong><span>total expenses in March</span></div></div>
    <div className="insights-page-grid">
      <section className="insights-main"><div className="section-title"><span className="section-title-icon"><Lightbulb size={17} /></span><div><h3>Spending patterns</h3><p>Gentle observations, not financial advice</p></div></div>
        <article className="insight-detail-card"><div className="detail-card-top"><span className="detail-icon detail-amber"><TrendingUp size={18} /></span><span className="sample-label">PATTERN</span></div><h3>{biggest ? `${biggest.category} is your biggest expense` : 'Your spending picture is taking shape'}</h3><p>{biggest ? `${biggest.name} is the largest single transaction in the sample data this month, at ${formatMoney(biggest.amount, settings.currency)}. Big expenses are worth planning for ahead of time.` : 'Add a few transactions to start seeing spending patterns.'}</p><div className="detail-card-metric"><strong>{biggest ? formatMoney(biggest.amount, settings.currency) : '—'}</strong><span>largest transaction</span></div><div className="detail-card-foot"><span>Based on your March sample transactions</span><ArrowUpRight size={15} /></div></article>
        <article className="insight-detail-card"><div className="detail-card-top"><span className="detail-icon detail-blue"><ArrowDownRight size={18} /></span><span className="sample-label">SAVING OPPORTUNITY</span></div><h3>Your everyday choices add up</h3><p>Dining out totals {formatMoney(dining, settings.currency)} so far this month. Planning one extra home-cooked meal each week could make a difference over time.</p><div className="opportunity-callout"><Sparkles size={15} /><span>Try setting a weekly dining goal that feels comfortable for you.</span></div><div className="detail-card-foot"><span>A suggestion based on sample spending</span><ArrowUpRight size={15} /></div></article>
      </section>
      <aside className="insights-aside"><div className="section-title"><span className="section-title-icon section-purple"><Sparkles size={17} /></span><div><h3>Looking ahead</h3><p>Illustrative projections only</p></div></div>
        <div className="prediction-card"><div className="prediction-top"><span>MONTH-END ESTIMATE</span><span className="prediction-chip">DEMO</span></div><strong>{formatMoney(Math.round(total * 1.12), settings.currency, true)}</strong><span className="prediction-caption">estimated expenses by March 31</span><div className="prediction-meter"><span /></div><div className="prediction-meta"><span>Current pace</span><span>14 days remaining</span></div><p>This is a simple pace-based illustration using sample spending, not an actual prediction.</p></div>
        <div className="average-card"><div className="average-icon"><ArrowUpRight size={18} /></div><span>DAILY SPENDING AVERAGE</span><strong>{formatMoney(dailyAverage, settings.currency)}</strong><small>Based on recorded sample expenses</small></div>
        <div className="demo-notice"><span>ⓘ</span><p><strong>A note on these insights</strong>All insights and estimates use sample transaction data. They are illustrative only—not machine-learning predictions or financial advice.</p></div>
      </aside>
    </div>
  </>
}
