import { useState } from 'react'
import { AlertTriangle, ArrowRight, Check, Plus, WalletCards } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import { formatMoney } from '../components/TransactionTable.jsx'
import { useFinance } from '../context/FinanceContext.jsx'
import { expenseCategories } from '../data/financeData.js'

export default function Budgets() {
  const { budgets, setBudgets, settings } = useFinance()
  const [editing, setEditing] = useState(null)
  const [amount, setAmount] = useState('')
  const [showAdd, setShowAdd] = useState(false)
  const [category, setCategory] = useState(expenseCategories[0])

  function saveBudget(event) {
    event.preventDefault()
    const limit = Number(amount)
    if (!Number.isFinite(limit) || limit < 1) return
    const targetCategory = showAdd ? category : editing
    setBudgets(current => current.some(item => item.category === targetCategory)
      ? current.map(item => item.category === targetCategory ? { ...item, limit } : item)
      : [...current, { category: targetCategory, limit, spent: 0, color: '#10b981' }])
    setEditing(null)
    setShowAdd(false)
    setAmount('')
  }
  const totalBudget = budgets.reduce((sum, item) => sum + item.limit, 0)
  const totalSpent = budgets.reduce((sum, item) => sum + item.spent, 0)
  const closeToLimit = budgets.filter(item => item.spent / item.limit >= 0.8).length
  const availableCategories = expenseCategories.filter(option => !budgets.some(item => item.category === option))
  const currentMonth = new Intl.DateTimeFormat('en-IN', { month: 'long', year: 'numeric' }).format(new Date()).toUpperCase()

  function openAddBudget() {
    if (!availableCategories.length) return
    setCategory(availableCategories[0])
    setAmount('')
    setShowAdd(true)
    setEditing(null)
  }

  return <>
    <PageHeader title="Make room for what matters" description="A little intention goes a long way. Set a monthly limit for the things you care about." action={<button className="button button-primary" onClick={openAddBudget} disabled={!availableCategories.length}><Plus size={16} /> Create a budget</button>} />
    <section className="budget-overview-grid">
      <article className="budget-overview-card budget-overview-primary"><div className="budget-overview-top"><span>PLANNED THIS MONTH</span><span className="budget-overview-icon"><WalletCards size={18} /></span></div><strong>{formatMoney(totalBudget, settings.currency)}</strong><span className="budget-overview-caption">across {budgets.length} categories</span><div className="budget-overview-progress"><span style={{ width: `${Math.min(totalBudget ? totalSpent / totalBudget * 100 : 0, 100)}%` }} /></div><div className="budget-overview-bottom"><span>{formatMoney(totalSpent, settings.currency)} spent</span><span>{formatMoney(Math.max(0, totalBudget - totalSpent), settings.currency)} left</span></div></article>
      <article className="budget-overview-card"><div className="budget-overview-top"><span>ON TRACK</span><span className="budget-overview-icon overview-green"><Check size={18} /></span></div><strong>{budgets.length - closeToLimit}<small> / {budgets.length}</small></strong><span className="budget-overview-caption">categories looking healthy</span><div className="budget-status-note"><span className="status-dot" /> Nice work keeping an eye on things.</div></article>
      <article className="budget-overview-card"><div className="budget-overview-top"><span>NEEDS A LOOK</span><span className="budget-overview-icon overview-amber"><AlertTriangle size={18} /></span></div><strong>{closeToLimit}<small> {closeToLimit === 1 ? 'category' : 'categories'}</small></strong><span className="budget-overview-caption">at 80% or more of their limit</span><div className="budget-status-note">{closeToLimit ? 'A gentle nudge to check your pace.' : 'No budget alerts right now.'}</div></article>
    </section>
    <div className="budgets-section-heading"><div><h3>Your category budgets</h3><p>Progress resets at the beginning of each month.</p></div><span className="chart-period">{currentMonth}</span></div>
    <section className="budget-grid">{budgets.map(item => {
      const percent = item.limit ? Math.round(item.spent / item.limit * 100) : 0
      const warning = percent >= 80
      return <article className="panel budget-card" key={item.category}>
        <div className="budget-card-heading"><div className="budget-category-icon" style={{ backgroundColor: `${item.color}16`, color: item.color }}><WalletCards size={17} /></div><div><strong>{item.category}</strong><span>Monthly limit</span></div><button className="budget-edit-button" onClick={() => { setShowAdd(false); setEditing(item.category); setAmount(String(item.limit)) }}>Edit</button></div>
        <div className="budget-amounts"><strong>{formatMoney(item.spent, settings.currency)}</strong><span>of {formatMoney(item.limit, settings.currency)}</span></div>
        <div className="budget-track"><span className={warning ? 'budget-warning-fill' : ''} style={{ width: `${Math.min(percent, 100)}%`, backgroundColor: warning ? undefined : item.color }} /></div>
        <div className="budget-card-footer">{warning ? <span className="budget-warning"><AlertTriangle size={13} /> {percent >= 100 ? 'Limit reached' : 'Getting close'}</span> : <span>{formatMoney(Math.max(0, item.limit - item.spent), settings.currency)} remaining</span>}<strong>{percent}%</strong></div>
      </article>
    })}<button className="add-budget-card" onClick={openAddBudget} disabled={!availableCategories.length}><span><Plus size={20} /></span><strong>Add a category budget</strong><small>Give another spending category a little structure.</small><ArrowRight size={16} className="add-budget-arrow" /></button></section>
    <div className="budget-disclaimer"><AlertTriangle size={15} /> Budgets you create are stored in this browser.</div>
    {(editing !== null || showAdd) && <div className="modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) { setEditing(null); setShowAdd(false) } }}><form className="modal-card" onSubmit={saveBudget}>
      <div className="modal-heading"><div><span className="eyebrow">MONTHLY PLANNING</span><h3>{editing ? `Update ${editing} budget` : 'Create a category budget'}</h3></div><button type="button" className="icon-button" onClick={() => { setEditing(null); setShowAdd(false) }} aria-label="Close"><Plus size={18} className="close-icon" /></button></div>
      {showAdd && <label className="form-field">Category<select required value={category} onChange={event => setCategory(event.target.value)}>{availableCategories.map(option => <option key={option}>{option}</option>)}</select></label>}
      <label className="form-field">Monthly limit<input required type="number" min="1" step="1" value={amount} onChange={event => setAmount(event.target.value)} placeholder="e.g. 10000" /></label>
      <div className="modal-actions"><button type="button" className="button button-secondary" onClick={() => { setEditing(null); setShowAdd(false) }}>Cancel</button><button className="button button-primary" type="submit"><Check size={15} /> Save budget</button></div>
    </form></div>}
  </>
}
