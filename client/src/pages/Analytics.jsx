import { useCallback } from 'react'
import { Activity, ArrowDownRight, ArrowUpRight, TrendingDown } from 'lucide-react'
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, ComposedChart, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import PageHeader from '../components/PageHeader.jsx'
import { EmptyState, ErrorState, LoadingState } from '../components/ApiState.jsx'
import { formatMoney } from '../components/TransactionTable.jsx'
import { categoryColors } from '../data/financeData.js'
import { financeApi, getAuthenticatedUser } from '../api/client.js'
import useApiData from '../hooks/useApiData.js'
import { useFinance } from '../context/FinanceContext.jsx'

function monthLabel(month, year) {
  return new Intl.DateTimeFormat('en-IN', { month: 'long', year: 'numeric' }).format(new Date(year, month - 1, 1))
}

function groupByMonth(daily) {
  const grouped = daily.reduce((result, item) => {
    if (typeof item.date !== 'string') return result
    const key = item.date.slice(0, 7)
    result[key] = (result[key] || 0) + (Number(item.totalExpenses) || 0)
    return result
  }, {})

  return Object.entries(grouped).sort(([first], [second]) => first.localeCompare(second)).map(([key, expenses]) => {
    const [year, month] = key.split('-').map(Number)
    return { month: new Intl.DateTimeFormat('en-IN', { month: 'short' }).format(new Date(year, month - 1, 1)), expenses }
  })
}

export default function Analytics() {
  const { settings } = useFinance()
  const userId = getAuthenticatedUser()?.id
  const now = new Date()
  const month = now.getMonth() + 1
  const year = now.getFullYear()
  const loadAnalytics = useCallback(async () => {
    const [monthly, categories, daily, highest] = await Promise.all([
      financeApi.getMonthlyAnalytics(userId, month, year),
      financeApi.getCategoryAnalytics(userId),
      financeApi.getDailyAnalytics(userId),
      financeApi.getHighestExpense(userId),
    ])
    return {
      monthly,
      categories: Array.isArray(categories) ? categories : [],
      daily: Array.isArray(daily) ? daily : [],
      highest,
    }
  }, [userId, month, year])
  const { data, loading, error, refresh } = useApiData(loadAnalytics, [userId, month, year])

  if (loading) return <LoadingState label="Loading your analytics…" />
  if (error) return <ErrorState message={error} onRetry={refresh} />

  const monthly = data.monthly || {}
  const income = Number(monthly.totalIncome) || 0
  const expenses = Number(monthly.totalExpenses) || 0
  const balance = Number(monthly.balance) || 0
  const monthExpenses = [{ month: monthLabel(month, year), income, expenses }]
  const monthTrend = groupByMonth(data.daily)
  const dailyData = data.daily
    .filter(item => typeof item.date === 'string')
    .slice(-14)
    .map(item => ({ date: item.date.slice(5), expenses: Number(item.totalExpenses) || 0 }))
  const categories = data.categories.map(item => ({
    category: item.categoryName || 'Uncategorized',
    amount: Number(item.totalAmount) || 0,
    percentage: Number(item.percentage) || 0,
  })).sort((a, b) => b.amount - a.amount)
  const hasMonthlyActivity = income > 0 || expenses > 0
  const highestAmount = Number(data.highest?.highestExpense) || 0
  const highestCategory = data.highest?.highestExpenseCategory || 'No expenses recorded'

  return <>
    <PageHeader title="Your financial picture" description="Patterns and progress from your recorded transactions." />
    <section className="analytics-summary">
      <div className="analytics-summary-card"><span>Income · {monthLabel(month, year)}</span><strong>{formatMoney(income, settings.currency)}</strong><small className="summary-up"><ArrowUpRight size={13} /> From your recorded transactions</small></div>
      <div className="analytics-summary-card"><span>Expenses · {monthLabel(month, year)}</span><strong>{formatMoney(expenses, settings.currency)}</strong><small className="summary-down"><ArrowDownRight size={13} /> From your recorded transactions</small></div>
      <div className="analytics-summary-card"><span>Balance · {monthLabel(month, year)}</span><strong>{formatMoney(balance, settings.currency)}</strong><small><Activity size={13} /> Monthly income minus expenses</small></div>
    </section>
    <section className="analytics-grid">
      <article className="panel analytics-wide">
        <div className="panel-heading"><div><h3>Monthly expense trend</h3><p>Expenses grouped from your recorded daily analytics</p></div><span className="chart-period">{monthTrend.length ? `${monthTrend.length} MONTHS` : 'NO RECORDED DATA'}</span></div>
        <div className="analytics-chart">{monthTrend.length
          ? <ResponsiveContainer width="100%" height="100%"><ComposedChart data={monthTrend} margin={{ top: 10, right: 12, left: -10, bottom: 0 }}><CartesianGrid vertical={false} stroke="#edf0f3" strokeDasharray="3 5" /><XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#9aa3b0', fontSize: 11 }} dy={9} /><YAxis axisLine={false} tickLine={false} tickFormatter={value => `₹${Math.round(value / 1000)}k`} tick={{ fill: '#9aa3b0', fontSize: 10 }} /><Tooltip formatter={value => [formatMoney(value, settings.currency), 'Expenses']} contentStyle={{ border: '1px solid #edf0f3', borderRadius: 10, fontSize: 12 }} /><Bar dataKey="expenses" name="Expenses" fill="#10b981" radius={[5, 5, 0, 0]} barSize={24} /></ComposedChart></ResponsiveContainer>
          : <EmptyState message="Monthly trends will appear after you record expenses." />}</div>
      </article>
      <article className="panel analytics-category">
        <div className="panel-heading"><div><h3>Category spending</h3><p>All recorded expenses</p></div></div>
        <div className="analytics-pie">{categories.length
          ? <ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={categories} dataKey="amount" nameKey="category" innerRadius={53} outerRadius={72} paddingAngle={3} stroke="none">{categories.map(item => <Cell key={item.category} fill={categoryColors[item.category] || '#94a3b8'} />)}</Pie><Tooltip formatter={value => formatMoney(value, settings.currency)} contentStyle={{ borderRadius: 10, fontSize: 12 }} /></PieChart></ResponsiveContainer>
          : <EmptyState message="No categorized expenses yet." />}</div>
        <div className="analytics-category-list">{categories.slice(0, 5).map(item => <div key={item.category}><span><i style={{ background: categoryColors[item.category] || '#94a3b8' }} />{item.category}</span><strong>{formatMoney(item.amount, settings.currency, true)}</strong></div>)}</div>
      </article>
      <article className="panel behavior-panel">
        <div className="panel-heading"><div><h3>Income vs. expenses</h3><p>Actual totals for {monthLabel(month, year)}</p></div><span className="chart-period">MONTHLY</span></div>
        <div className="behavior-chart">{hasMonthlyActivity
          ? <ResponsiveContainer width="100%" height="100%"><BarChart data={monthExpenses} margin={{ top: 12, right: 12, left: -12, bottom: 0 }}><CartesianGrid vertical={false} stroke="#edf0f3" strokeDasharray="3 5" /><XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#9aa3b0', fontSize: 11 }} dy={8} /><YAxis axisLine={false} tickLine={false} tickFormatter={value => `₹${Math.round(value / 1000)}k`} tick={{ fill: '#9aa3b0', fontSize: 10 }} /><Tooltip formatter={(value, name) => [formatMoney(value, settings.currency), name === 'income' ? 'Income' : 'Expenses']} contentStyle={{ borderRadius: 10, fontSize: 12 }} /><Legend iconType="circle" wrapperStyle={{ fontSize: 11, paddingTop: 16 }} formatter={value => value === 'income' ? 'Income' : 'Expenses'} /><Bar dataKey="income" fill="#10b981" radius={[5, 5, 0, 0]} barSize={28} /><Bar dataKey="expenses" fill="#a6b0f3" radius={[5, 5, 0, 0]} barSize={28} /></BarChart></ResponsiveContainer>
          : <EmptyState message={`No financial activity recorded for ${monthLabel(month, year)}.`} />}</div>
        <div className="behavior-callout"><span className="behavior-callout-icon"><TrendingDown size={16} /></span><span>Largest recorded expense: {highestCategory} · {formatMoney(highestAmount, settings.currency)}.</span></div>
      </article>
      <article className="panel analytics-note"><div className="analytics-note-icon"><Activity size={20} /></div><div><span className="eyebrow">YOUR ACCOUNT ANALYTICS</span><h3>Charts from your real activity</h3><p>Monthly summaries, category totals, daily expenses, and your highest expense are loaded from your authenticated account.</p></div></article>
    </section>
  </>
}
