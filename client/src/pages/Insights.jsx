import { useCallback } from 'react'
import { Activity, AlertTriangle, ArrowDownRight, ArrowUpRight, Lightbulb, Sparkles } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import { EmptyState, ErrorState, LoadingState } from '../components/ApiState.jsx'
import { formatMoney, formatDate } from '../components/TransactionTable.jsx'
import { financeApi } from '../api/client.js'
import useApiData from '../hooks/useApiData.js'
import { useFinance } from '../context/FinanceContext.jsx'

export default function Insights() {
  const { settings } = useFinance()
  const loadInsights = useCallback(() => financeApi.getInsights(), [])
  const { data, loading, error, refresh } = useApiData(loadInsights)

  if (loading) return <LoadingState label="Loading your financial insights…" />
  if (error) return <ErrorState message={error} onRetry={refresh} />

  const anomalyDetection = data?.anomalyDetection || {}
  const categorization = data?.expenseCategorization || {}
  const anomalies = Array.isArray(anomalyDetection.anomalies) ? anomalyDetection.anomalies : []
  const suggestions = Array.isArray(categorization.suggestions) ? categorization.suggestions : []
  const messages = Array.isArray(data?.insights) ? data.insights : []
  const anomalyNeedsData = anomalyDetection.status === 'insufficient_data'
  const categorizationNeedsData = categorization.status === 'insufficient_data'

  return <>
    <PageHeader title="A little more clarity" description="Personalized analysis from your authenticated transaction history." />
    <div className="ai-banner"><div className="ai-banner-glow" /><div className="ai-banner-icon"><Sparkles size={21} /></div><div><span className="ai-banner-kicker">YOUR FINANCIAL SNAPSHOT <span>ACCOUNT DATA</span></span><h2>Your finances, in focus.</h2><p>These totals and observations come from the financial activity linked to your account.</p></div><div className="ai-banner-stat"><strong>{Number(data?.transactionCount) || 0}</strong><span>recorded transactions</span></div></div>
    <section className="analytics-summary">
      <div className="analytics-summary-card"><span>Total income</span><strong>{formatMoney(data?.totalIncome, settings.currency)}</strong><small className="summary-up"><ArrowDownRight size={13} /> From your recorded transactions</small></div>
      <div className="analytics-summary-card"><span>Total expenses</span><strong>{formatMoney(data?.totalExpenses, settings.currency)}</strong><small className="summary-down"><ArrowUpRight size={13} /> {Number(data?.expenseCount) || 0} recorded expenses</small></div>
      <div className="analytics-summary-card"><span>Balance</span><strong>{formatMoney(data?.balance, settings.currency)}</strong><small><Activity size={13} /> Income minus expenses</small></div>
    </section>
    <div className="insights-page-grid">
      <section className="insights-main">
        <div className="section-title"><span className="section-title-icon"><AlertTriangle size={17} /></span><div><h3>Anomaly detection</h3><p>Results based on your recorded expense history</p></div></div>
        <article className="insight-detail-card">
          <div className="detail-card-top"><span className="detail-icon detail-amber"><Activity size={18} /></span><span className="sample-label">{anomalyDetection.status === 'success' ? 'ANALYSIS COMPLETE' : 'MORE DATA NEEDED'}</span></div>
          <h3>{anomalyNeedsData ? 'More expense history is needed' : `${Number(anomalyDetection.anomalyCount) || 0} unusual expenses found`}</h3>
          <p>{anomalyDetection.message || (anomalyNeedsData
            ? 'Continue recording expenses to enable anomaly analysis.'
            : 'Anomaly results are based on the expenses currently recorded for your account.')}</p>
          {anomalies.length
            ? <div className="insight-result-list">{anomalies.map((item, index) => <div className="insight-result-row" key={`${item.date}-${item.description}-${index}`}><div><strong>{item.description}</strong><span>{item.category} · {item.date ? formatDate(item.date) : 'Date unavailable'}{item.reason ? ` · ${item.reason}` : ''}</span></div><b>{formatMoney(item.amount, settings.currency)}</b></div>)}</div>
            : <div className="detail-card-metric"><strong>{Number(anomalyDetection.anomalyCount) || 0}</strong><span>detected anomalies</span></div>}
          <div className="detail-card-foot"><span>Analysis of your authenticated account</span><Activity size={15} /></div>
        </article>

        <article className="insight-detail-card">
          <div className="detail-card-top"><span className="detail-icon detail-blue"><Sparkles size={18} /></span><span className="sample-label">{categorization.status === 'success' ? 'CATEGORY SUGGESTIONS' : 'MORE DATA NEEDED'}</span></div>
          <h3>{categorizationNeedsData ? 'More categorized transactions are needed' : 'Expense categorization'}</h3>
          <p>{categorization.message || (categorizationNeedsData
            ? 'Add more categorized transactions to make suggestions available.'
            : 'Suggested categories are returned by the financial insights service.')}</p>
          {suggestions.length
            ? <div className="insight-result-list">{suggestions.map((item, index) => <div className="insight-result-row" key={`${item.description}-${index}`}><div><strong>{item.description}</strong><span>Suggested category: {item.suggestedCategory}</span></div><b>{formatMoney(item.amount, settings.currency)}</b></div>)}</div>
            : <div className="opportunity-callout"><Lightbulb size={15} /><span>{categorizationNeedsData ? 'No category suggestions yet.' : 'There are no uncategorized expenses requiring suggestions.'}</span></div>}
          <div className="detail-card-foot"><span>Your transaction descriptions and categories</span><Sparkles size={15} /></div>
        </article>
      </section>

      <aside className="insights-aside">
        <div className="section-title"><span className="section-title-icon section-purple"><Lightbulb size={17} /></span><div><h3>Financial messages</h3><p>Generated from your account totals</p></div></div>
        {messages.length
          ? messages.map((message, index) => <article className="insight-card insight-green" key={`${index}-${message}`}><span className="insight-icon"><Lightbulb size={17} /></span><div className="insight-copy"><h3>Financial insight</h3><p>{message}</p></div></article>)
          : <article className="panel"><EmptyState message="There are no financial messages for the available data yet." /></article>}
        <div className="demo-notice"><span>ⓘ</span><p><strong>About these insights</strong>Insights, anomaly detection, and categorization are returned by your configured backend analysis service. Results depend on the transactions recorded for your account.</p></div>
      </aside>
    </div>
  </>
}
