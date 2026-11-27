import { useMemo } from 'react'
import { ArrowRight, ArrowUpRight, BriefcaseBusiness, CreditCard, IndianRupee, PiggyBank, Plus, TrendingUp } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Area, AreaChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import PageHeader from '../components/PageHeader.jsx'
import StatCard from '../components/StatCard.jsx'
import InsightCard from '../components/InsightCard.jsx'
import TransactionTable, { formatMoney } from '../components/TransactionTable.jsx'
import { categoryColors, monthlySpending } from '../data/financeData.js'
import { useFinance } from '../context/FinanceContext.jsx'

const spendData = [
  { name: 'Housing', value: 28000 }, { name: 'Investments', value: 15000 }, { name: 'Groceries', value: 4260 },
  { name: 'Dining', value: 3800 }, { name: 'Transport', value: 1830 }, { name: 'Utilities', value: 2979 },
  { name: 'Other', value: 1829 },
]
const moneyAxis = value => `₹${Math.round(value / 1000)}k`

export default function Dashboard() {
  const { transactions, settings } = useFinance()
  const totals = useMemo(() => transactions.reduce((sum, item) => {
    sum[item.type] += Number(item.amount) || 0
    return sum
  }, { income: 0, expense: 0 }), [transactions])
  const balance = totals.income - totals.expense
  const savingsRate = totals.income ? Math.round((balance / totals.income) * 100) : 0
  const chartData = monthlySpending.map((item, index) => index === monthlySpending.length - 1
    ? { ...item, expenses: totals.expense || item.expenses, income: totals.income || item.income }
    : item)
  const pieData = useMemo(() => {
    const totalsByCategory = transactions.filter(item => item.type === 'expense').reduce((result, item) => {
      result[item.category] = (result[item.category] || 0) + Number(item.amount)
      return result
    }, {})
    return Object.entries(totalsByCategory).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value).slice(0, 6)
  }, [transactions])
  const topCategory = pieData[0]?.name || 'Housing'

  return (
    <>
      <div className="welcome-strip">      <div><span className="welcome-sun">✳</span><span>Monday, March 17</span><span className="welcome-divider">/</span><span className="welcome-note">A fresh week to make progress.</span></div><span className="text-button">This month</span></div>
      <PageHeader title="Your money, at a glance" description="Here's how things are looking this month." action={<Link to="/transactions" className="button button-primary"><Plus size={16} /> Add transaction</Link>} />
      <section className="stats-grid">
        <StatCard label="Total income" value={formatMoney(totals.income, settings.currency, true)} change="+8.2%" detail="vs. last month" icon={BriefcaseBusiness} />
        <StatCard label="Total expenses" value={formatMoney(totals.expense, settings.currency, true)} change="−4.6%" detail="vs. last month" tone="green" icon={CreditCard} iconTone="blue" />
        <StatCard label="Available balance" value={formatMoney(balance, settings.currency, true)} change="+12.8%" detail="vs. last month" icon={IndianRupee} iconTone="violet" />
        <StatCard label="Savings rate" value={`${savingsRate}%`} change="+2.4%" detail="vs. last month" icon={PiggyBank} iconTone="amber" />
      </section>

      <section className="dashboard-charts">
        <article className="panel spending-panel">
          <div className="panel-heading"><div><h3>Spending overview</h3><p>Your income and expenses over time</p></div><span className="select-button">Last 6 months</span></div>
          <div className="chart-legend"><span><i className="legend-income" />Income</span><span><i className="legend-expense" />Expenses</span><span className="chart-total">{formatMoney(totals.expense, settings.currency, true)} <small>spent this month</small></span></div>
          <div className="area-chart"><ResponsiveContainer width="100%" height="100%"><AreaChart data={chartData} margin={{ top: 14, right: 4, left: -13, bottom: 0 }}>
            <defs><linearGradient id="incomeFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#10b981" stopOpacity={0.14} /><stop offset="95%" stopColor="#10b981" stopOpacity={0} /></linearGradient><linearGradient id="expenseFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8b9cf8" stopOpacity={0.12} /><stop offset="95%" stopColor="#8b9cf8" stopOpacity={0} /></linearGradient></defs>
            <CartesianGrid vertical={false} stroke="#edf0f3" strokeDasharray="3 5" /><XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#9aa3b0', fontSize: 11 }} dy={10} /><YAxis axisLine={false} tickLine={false} tickFormatter={moneyAxis} tick={{ fill: '#9aa3b0', fontSize: 10 }} />
            <Tooltip formatter={(value, name) => [formatMoney(value, settings.currency), name === 'income' ? 'Income' : 'Expenses']} contentStyle={{ border: '1px solid #edf0f3', borderRadius: 12, boxShadow: '0 8px 25px #16233414', fontSize: 12 }} />
            <Area type="monotone" dataKey="income" stroke="#10b981" strokeWidth={2.4} fill="url(#incomeFill)" activeDot={{ r: 4, strokeWidth: 0 }} /><Area type="monotone" dataKey="expenses" stroke="#8797f2" strokeWidth={2.4} fill="url(#expenseFill)" activeDot={{ r: 4, strokeWidth: 0 }} />
          </AreaChart></ResponsiveContainer></div>
        </article>

        <article className="panel category-panel">
          <div className="panel-heading"><div><h3>Where it goes</h3><p>Your biggest spending categories</p></div><Link className="panel-more" to="/analytics">Details <ArrowRight size={14} /></Link></div>
          <div className="donut-wrap">
            <ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={pieData.length ? pieData : spendData} dataKey="value" nameKey="name" innerRadius={66} outerRadius={88} paddingAngle={3} stroke="none">
              {(pieData.length ? pieData : spendData).map(entry => <Cell key={entry.name} fill={categoryColors[entry.name] || '#94a3b8'} />)}
            </Pie><Tooltip formatter={value => formatMoney(value, settings.currency)} contentStyle={{ border: '1px solid #edf0f3', borderRadius: 10, fontSize: 12 }} /></PieChart></ResponsiveContainer>
            <div className="donut-center"><strong>{formatMoney(totals.expense, settings.currency, true)}</strong><span>spent in March</span></div>
          </div>
          <div className="category-legend">{(pieData.length ? pieData : spendData).slice(0, 5).map(item => <div key={item.name}><span><i style={{ backgroundColor: categoryColors[item.name] || '#94a3b8' }} />{item.name}</span><strong>{formatMoney(item.value, settings.currency, true)}</strong></div>)}</div>
        </article>
      </section>

      <section className="lower-grid">
        <article className="panel transactions-panel">
          <div className="panel-heading"><div><h3>Recent transactions</h3><p>The latest activity on your account</p></div><Link className="panel-more" to="/transactions">View all <ArrowRight size={14} /></Link></div>
          <TransactionTable transactions={transactions} currency={settings.currency} compact />
        </article>
        <div className="insights-column">
          <div className="insight-heading"><div><div className="ai-label"><span><span /> FIN SIGHT AI</span><span className="sample-label">SAMPLE</span></div><h3>A little food for thought</h3></div><Link className="panel-more" to="/insights">All insights <ArrowRight size={14} /></Link></div>
          <InsightCard tone="green" compact title="You're saving consistently">Your savings rate is <strong>{savingsRate}%</strong> this month. That's a great foundation for your goals.</InsightCard>
          <InsightCard tone="amber" compact title={`A note on ${topCategory.toLowerCase()}`}>This is your largest spending category this month. A quick review could uncover room to save.</InsightCard>
          <div className="insight-footnote"><TrendingUp size={14} /> Based on your sample transaction data</div>
        </div>
      </section>
    </>
  )
}
