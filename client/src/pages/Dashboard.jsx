import { useCallback } from 'react'
import { ArrowRight, BriefcaseBusiness, CreditCard, IndianRupee, PiggyBank, Plus, TrendingUp } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Area, AreaChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import PageHeader from '../components/PageHeader.jsx'
import StatCard from '../components/StatCard.jsx'
import InsightCard from '../components/InsightCard.jsx'
import TransactionTable, { formatMoney } from '../components/TransactionTable.jsx'
import { EmptyState, ErrorState, LoadingState } from '../components/ApiState.jsx'
import { categoryColors } from '../data/financeData.js'
import { financeApi, getAuthenticatedUser, normalizeTransaction } from '../api/client.js'
import useApiData from '../hooks/useApiData.js'
import { useFinance } from '../context/FinanceContext.jsx'

function currentMonthKey() {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
}

function formatDay(date) {
  const day = Number(date.slice(-2))
  return Number.isFinite(day) ? String(day) : date
}

export default function Dashboard() {
  const { settings } = useFinance()
  const user = getAuthenticatedUser()
  const userId = user?.id
  const loadDashboard = useCallback(async () => {
    const [summary, recent, categories, daily] = await Promise.all([
      financeApi.getDashboard(userId),
      financeApi.getRecentTransactions(userId),
      financeApi.getCategoryAnalytics(userId),
      financeApi.getDailyAnalytics(userId),
    ])
    return {
      summary,
      recent: Array.isArray(recent) ? recent.map(normalizeTransaction) : [],
      categories: Array.isArray(categories) ? categories.map(item => ({
        name: item.categoryName || 'Uncategorized',
        value: Number(item.totalAmount) || 0,
      })).sort((a, b) => b.value - a.value) : [],
      daily: Array.isArray(daily) ? daily : [],
    }
  }, [userId])
  const { data, loading, error, refresh } = useApiData(loadDashboard, [userId])

  if (loading) return <LoadingState label="Loading your dashboard…" />
  if (error) return <ErrorState message={error} onRetry={refresh} />

  const totals = data?.summary || {}
  const income = Number(totals.totalIncome) || 0
  const expenses = Number(totals.totalExpenses) || 0
  const balance = Number(totals.balance) || 0
  const savingsRate = income ? Math.round((balance / income) * 100) : 0
  const monthKey = currentMonthKey()
  const dailyData = data.daily
    .filter(item => typeof item.date === 'string' && item.date.startsWith(monthKey))
    .map(item => ({ day: formatDay(item.date), expenses: Number(item.totalExpenses) || 0 }))
  const pieData = data.categories.slice(0, 6)
  const topCategory = pieData[0]?.name

  return (
    <>
      <div className="welcome-strip"><div><span className="welcome-sun">✳</span><span>{new Intl.DateTimeFormat('en-IN', { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date())}</span><span className="welcome-divider">/</span><span className="welcome-note">Your finances, all in one place.</span></div><span className="text-button">Account overview</span></div>
      <PageHeader title="Your money, at a glance" description="Your income, expenses, and balance from your account." action={<Link to="/transactions" className="button button-primary"><Plus size={16} /> Add transaction</Link>} />
      <section className="stats-grid">
        <StatCard label="Total income" value={formatMoney(income, settings.currency, true)} detail="All recorded transactions" icon={BriefcaseBusiness} />
        <StatCard label="Total expenses" value={formatMoney(expenses, settings.currency, true)} detail="All recorded transactions" icon={CreditCard} iconTone="blue" />
        <StatCard label="Available balance" value={formatMoney(balance, settings.currency, true)} detail="Income minus expenses" icon={IndianRupee} iconTone="violet" />
        <StatCard label="Savings rate" value={`${savingsRate}%`} detail="Of recorded income" icon={PiggyBank} iconTone="amber" />
      </section>

      <section className="dashboard-charts">
        <article className="panel spending-panel">
          <div className="panel-heading"><div><h3>Spending overview</h3><p>Recorded expenses by day this month</p></div><span className="select-button">{new Intl.DateTimeFormat('en-IN', { month: 'long', year: 'numeric' }).format(new Date())}</span></div>
          <div className="chart-legend"><span><i className="legend-expense" />Expenses</span><span className="chart-total">{formatMoney(expenses, settings.currency, true)} <small>total recorded</small></span></div>
          <div className="area-chart">{dailyData.length
            ? <ResponsiveContainer width="100%" height="100%"><AreaChart data={dailyData} margin={{ top: 14, right: 4, left: -13, bottom: 0 }}>
                <defs><linearGradient id="dashboardExpenseFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8797f2" stopOpacity={0.19} /><stop offset="95%" stopColor="#8797f2" stopOpacity={0} /></linearGradient></defs>
                <CartesianGrid vertical={false} stroke="#edf0f3" strokeDasharray="3 5" /><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#9aa3b0', fontSize: 11 }} dy={10} /><YAxis axisLine={false} tickLine={false} tickFormatter={value => `₹${Math.round(value / 1000)}k`} tick={{ fill: '#9aa3b0', fontSize: 10 }} />
                <Tooltip formatter={value => [formatMoney(value, settings.currency), 'Expenses']} contentStyle={{ border: '1px solid #edf0f3', borderRadius: 12, boxShadow: '0 8px 25px #16233414', fontSize: 12 }} />
                <Area type="monotone" dataKey="expenses" stroke="#8797f2" strokeWidth={2.4} fill="url(#dashboardExpenseFill)" activeDot={{ r: 4, strokeWidth: 0 }} />
              </AreaChart></ResponsiveContainer>
            : <EmptyState message="No expense records for this month yet." />}</div>
        </article>

        <article className="panel category-panel">
          <div className="panel-heading"><div><h3>Where it goes</h3><p>Recorded expense categories</p></div><Link className="panel-more" to="/analytics">Details <ArrowRight size={14} /></Link></div>
          <div className="donut-wrap">
            {pieData.length
              ? <ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={pieData} dataKey="value" nameKey="name" innerRadius={66} outerRadius={88} paddingAngle={3} stroke="none">
                  {pieData.map(entry => <Cell key={entry.name} fill={categoryColors[entry.name] || '#94a3b8'} />)}
                </Pie><Tooltip formatter={value => formatMoney(value, settings.currency)} contentStyle={{ border: '1px solid #edf0f3', borderRadius: 10, fontSize: 12 }} /></PieChart></ResponsiveContainer>
              : <EmptyState message="No categorized expenses to show yet." />}
            <div className="donut-center"><strong>{formatMoney(expenses, settings.currency, true)}</strong><span>all recorded expenses</span></div>
          </div>
          <div className="category-legend">{pieData.slice(0, 5).map(item => <div key={item.name}><span><i style={{ backgroundColor: categoryColors[item.name] || '#94a3b8' }} />{item.name}</span><strong>{formatMoney(item.value, settings.currency, true)}</strong></div>)}</div>
        </article>
      </section>

      <section className="lower-grid">
        <article className="panel transactions-panel">
          <div className="panel-heading"><div><h3>Recent transactions</h3><p>Latest activity from your account</p></div><Link className="panel-more" to="/transactions">View all <ArrowRight size={14} /></Link></div>
          {data.recent.length
            ? <TransactionTable transactions={data.recent} currency={settings.currency} compact />
            : <EmptyState message="No transactions found for this account." />}
        </article>
        <div className="insights-column">
          <div className="insight-heading"><div><div className="ai-label"><span><span /> FIN SIGHT AI</span><span className="sample-label">LIVE DATA</span></div><h3>A little food for thought</h3></div><Link className="panel-more" to="/insights">All insights <ArrowRight size={14} /></Link></div>
          <InsightCard tone="green" compact title="Your current savings rate">{savingsRate}% of recorded income remains after expenses.</InsightCard>
          {topCategory
            ? <InsightCard tone="amber" compact title={`Your top category: ${topCategory}`}>This category has the highest recorded expense total.</InsightCard>
            : <div className="panel"><EmptyState message="Add expenses to see category highlights." /></div>}
          <div className="insight-footnote"><TrendingUp size={14} /> Based on your authenticated account data</div>
        </div>
      </section>
    </>
  )
}
