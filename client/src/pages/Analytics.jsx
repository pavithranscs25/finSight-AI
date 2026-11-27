import { useMemo } from 'react'
import { Activity, ArrowDownRight, ArrowUpRight, TrendingDown } from 'lucide-react'
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, ComposedChart, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import PageHeader from '../components/PageHeader.jsx'
import { formatMoney } from '../components/TransactionTable.jsx'
import { categoryColors, monthlySpending } from '../data/financeData.js'
import { useFinance } from '../context/FinanceContext.jsx'

export default function Analytics() {
  const { transactions, settings } = useFinance()
  const breakdown = useMemo(() => transactions.filter(t => t.type === 'expense').reduce((result, item) => {
    const found = result.find(row => row.category === item.category)
    if (found) found.amount += Number(item.amount)
    else result.push({ category: item.category, amount: Number(item.amount) })
    return result
  }, []).sort((a, b) => b.amount - a.amount), [transactions])
  const income = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + Number(t.amount), 0)
  const expenses = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + Number(t.amount), 0)
  const behaviorData = [{ day: 'Mon', value: 4200 }, { day: 'Tue', value: 2350 }, { day: 'Wed', value: 3180 }, { day: 'Thu', value: 1950 }, { day: 'Fri', value: 4560 }, { day: 'Sat', value: 5920 }, { day: 'Sun', value: 3280 }]

  return <>
    <PageHeader title="Your financial picture" description="Patterns worth noticing, and progress worth celebrating." />
    <section className="analytics-summary">
      <div className="analytics-summary-card"><span>Income this month</span><strong>{formatMoney(income, settings.currency)}</strong><small className="summary-up"><ArrowUpRight size={13} /> 8.2% from last month</small></div>
      <div className="analytics-summary-card"><span>Expenses this month</span><strong>{formatMoney(expenses, settings.currency)}</strong><small className="summary-down"><ArrowDownRight size={13} /> 4.6% from last month</small></div>
      <div className="analytics-summary-card"><span>Net savings</span><strong>{formatMoney(income - expenses, settings.currency)}</strong><small><Activity size={13} /> {income ? Math.round(((income - expenses) / income) * 100) : 0}% of income kept</small></div>
    </section>
    <section className="analytics-grid">
      <article className="panel analytics-wide">
        <div className="panel-heading"><div><h3>Income vs. expenses</h3><p>Monthly comparison over the last six months</p></div><span className="chart-period">OCT 2024 — MAR 2025</span></div>
        <div className="analytics-chart"><ResponsiveContainer width="100%" height="100%"><ComposedChart data={monthlySpending} margin={{ top: 10, right: 12, left: -10, bottom: 0 }}><CartesianGrid vertical={false} stroke="#edf0f3" strokeDasharray="3 5" /><XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#9aa3b0', fontSize: 11 }} dy={9} /><YAxis axisLine={false} tickLine={false} tickFormatter={value => `₹${Math.round(value / 1000)}k`} tick={{ fill: '#9aa3b0', fontSize: 10 }} /><Tooltip formatter={(value, name) => [formatMoney(value, settings.currency), name === 'income' ? 'Income' : 'Expenses']} contentStyle={{ border: '1px solid #edf0f3', borderRadius: 10, fontSize: 12 }} /><Legend iconType="circle" wrapperStyle={{ fontSize: 11, paddingTop: 16 }} formatter={value => value === 'income' ? 'Income' : 'Expenses'} /><Bar dataKey="income" fill="#10b981" radius={[5, 5, 0, 0]} barSize={20} /><Bar dataKey="expenses" fill="#ccd2fa" radius={[5, 5, 0, 0]} barSize={20} /></ComposedChart></ResponsiveContainer></div>
      </article>
      <article className="panel analytics-category">
        <div className="panel-heading"><div><h3>Category spending</h3><p>Where your money went</p></div></div>
        <div className="analytics-pie"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={breakdown} dataKey="amount" nameKey="category" innerRadius={53} outerRadius={72} paddingAngle={3} stroke="none">{breakdown.map(item => <Cell key={item.category} fill={categoryColors[item.category] || '#94a3b8'} />)}</Pie><Tooltip formatter={value => formatMoney(value, settings.currency)} contentStyle={{ borderRadius: 10, fontSize: 12 }} /></PieChart></ResponsiveContainer></div>
        <div className="analytics-category-list">{breakdown.slice(0, 5).map(item => <div key={item.category}><span><i style={{ background: categoryColors[item.category] || '#94a3b8' }} />{item.category}</span><strong>{formatMoney(item.amount, settings.currency, true)}</strong></div>)}</div>
      </article>
      <article className="panel behavior-panel">
        <div className="panel-heading"><div><h3>Weekly spending rhythm</h3><p>A sample view of daily spending habits</p></div><span className="sample-label">DEMO DATA</span></div>
        <div className="behavior-chart"><ResponsiveContainer width="100%" height="100%"><AreaChart data={behaviorData} margin={{ top: 12, right: 12, left: -12, bottom: 0 }}><defs><linearGradient id="behaviorFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#64c8a9" stopOpacity={0.25} /><stop offset="100%" stopColor="#64c8a9" stopOpacity={0} /></linearGradient></defs><CartesianGrid vertical={false} stroke="#edf0f3" strokeDasharray="3 5" /><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#9aa3b0', fontSize: 11 }} dy={8} /><YAxis axisLine={false} tickLine={false} tickFormatter={value => `₹${value / 1000}k`} tick={{ fill: '#9aa3b0', fontSize: 10 }} /><Tooltip formatter={value => formatMoney(value, settings.currency)} contentStyle={{ borderRadius: 10, fontSize: 12 }} /><Area type="monotone" dataKey="value" name="Spending" stroke="#27ad86" fill="url(#behaviorFill)" strokeWidth={2.5} /></AreaChart></ResponsiveContainer></div>
        <div className="behavior-callout"><span className="behavior-callout-icon"><TrendingDown size={16} /></span><span>Weekends tend to run a little higher. A plan for Saturday could help keep things balanced.</span></div>
      </article>
      <article className="panel analytics-note"><div className="analytics-note-icon"><Activity size={20} /></div><div><span className="eyebrow">A THOUGHTFUL NOTE</span><h3>Your money story is taking shape</h3><p>As you add more transactions, you’ll start seeing clearer trends in your spending and savings habits. These charts use sample data to help you explore the experience.</p></div></article>
    </section>
  </>
}
