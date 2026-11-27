import { useMemo, useRef, useState } from 'react'
import { Download, FileUp, Plus, Search, SlidersHorizontal, Upload, X } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import TransactionTable from '../components/TransactionTable.jsx'
import { expenseCategories } from '../data/financeData.js'
import { useFinance } from '../context/FinanceContext.jsx'

const blankForm = { name: '', category: 'Groceries', date: new Date().toISOString().slice(0, 10), amount: '', type: 'expense', note: '' }

function parseCsv(text) {
  const lines = text.trim().split(/\r?\n/)
  if (lines.length < 2) throw new Error('The CSV needs a header row and at least one transaction.')
  const headers = lines.shift().split(',').map(value => value.trim().replace(/^"|"$/g, '').toLowerCase())
  const find = names => headers.findIndex(header => names.includes(header))
  const nameIndex = find(['name', 'transaction', 'description', 'merchant'])
  const amountIndex = find(['amount', 'value'])
  const dateIndex = find(['date', 'transaction date'])
  const categoryIndex = find(['category'])
  const typeIndex = find(['type', 'transaction type'])
  if (nameIndex < 0 || amountIndex < 0 || dateIndex < 0) throw new Error('CSV headers must include name, amount, and date.')
  return lines.filter(Boolean).map((line, index) => {
    const cells = line.match(/("(?:[^"]|"")*"|[^,]*)(,|$)/g)?.map(cell => cell.replace(/,$/, '').trim().replace(/^"|"$/g, '').replace(/""/g, '"')) || []
    const amount = Math.abs(Number(cells[amountIndex]?.replace(/[₹,\s]/g, '')))
    const date = cells[dateIndex]
    if (!cells[nameIndex] || !Number.isFinite(amount) || !date || Number.isNaN(new Date(`${date}T00:00:00`).getTime())) {
      throw new Error(`Invalid transaction on CSV row ${index + 2}.`)
    }
    const rawType = typeIndex < 0 ? '' : cells[typeIndex]?.toLowerCase()
    return {
      id: `csv-${Date.now()}-${index}`,
      name: cells[nameIndex],
      amount,
      date,
      category: cells[categoryIndex] || 'Other',
      type: ['income', 'credit'].includes(rawType) ? 'income' : 'expense',
      note: 'Imported from CSV',
    }
  })
}

export default function Transactions() {
  const { transactions, setTransactions, settings } = useFinance()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All categories')
  const [type, setType] = useState('All types')
  const [isAdding, setIsAdding] = useState(false)
  const [form, setForm] = useState(blankForm)
  const [notice, setNotice] = useState('')
  const fileInput = useRef(null)

  const filtered = useMemo(() => transactions.filter(item => {
    const matchesQuery = `${item.name} ${item.category} ${item.note || ''}`.toLowerCase().includes(query.toLowerCase())
    return matchesQuery && (category === 'All categories' || item.category === category) && (type === 'All types' || item.type === type.toLowerCase())
  }), [transactions, query, category, type])

  function addTransaction(event) {
    event.preventDefault()
    const amount = Number(form.amount)
    if (!form.name.trim() || !Number.isFinite(amount) || amount <= 0) return
    setTransactions(current => [{ ...form, name: form.name.trim(), amount, id: `t-${Date.now()}` }, ...current])
    setForm(blankForm)
    setIsAdding(false)
    setNotice('Transaction added.')
  }

  function deleteTransaction(id) {
    setTransactions(current => current.filter(item => item.id !== id))
    setNotice('Transaction deleted.')
  }

  async function importCsv(event) {
    const file = event.target.files?.[0]
    if (!file) return
    try {
      const imported = parseCsv(await file.text())
      setTransactions(current => [...imported, ...current])
      setNotice(`${imported.length} transaction${imported.length === 1 ? '' : 's'} imported.`)
    } catch (error) {
      setNotice(error.message)
    } finally {
      event.target.value = ''
    }
  }

  function exportCsv() {
    const rows = [['name', 'category', 'date', 'amount', 'type'], ...filtered.map(item => [item.name, item.category, item.date, item.amount, item.type])]
    const csv = rows.map(row => row.map(value => `"${String(value).replace(/"/g, '""')}"`).join(',')).join('\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'finsight-transactions.csv'
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <>
      <PageHeader title="All transactions" description="Every little detail, all in one place." action={<><button className="button button-secondary" onClick={() => fileInput.current?.click()}><Upload size={15} /> Import CSV</button><button className="button button-primary" onClick={() => setIsAdding(true)}><Plus size={16} /> Add transaction</button></>} />
      <section className="stats-grid transaction-stats">
        <div className="mini-stat"><span>Showing</span><strong>{filtered.length} <small>transactions</small></strong></div>
        <div className="mini-stat"><span>Income</span><strong className="mini-income">{transactions.filter(t => t.type === 'income').length} <small>transactions</small></strong></div>
        <div className="mini-stat"><span>Expenses</span><strong>{transactions.filter(t => t.type === 'expense').length} <small>transactions</small></strong></div>
        <div className="mini-stat"><span>Data source</span><strong className="local-indicator"><i /> Local sample data</strong></div>
      </section>
      <article className="panel all-transactions-panel">
        <div className="table-toolbar">
          <div className="search-field"><Search size={17} /><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search transactions..." aria-label="Search transactions" />{query && <button onClick={() => setQuery('')} aria-label="Clear search"><X size={15} /></button>}</div>
          <div className="filter-group"><SlidersHorizontal size={15} /><select value={category} onChange={event => setCategory(event.target.value)} aria-label="Filter by category"><option>All categories</option>{expenseCategories.map(option => <option key={option}>{option}</option>)}<option>Salary</option><option>Freelance</option></select><select value={type} onChange={event => setType(event.target.value)} aria-label="Filter by type"><option>All types</option><option>Income</option><option>Expense</option></select><button className="button button-secondary export-button" onClick={exportCsv}><Download size={15} /> Export</button></div>
        </div>
        {notice && <div className={`inline-notice ${notice.includes('CSV') || notice.includes('row') || notice.includes('headers') ? 'notice-error' : ''}`} role="status">{notice}<button onClick={() => setNotice('')} aria-label="Dismiss message"><X size={14} /></button></div>}
        <TransactionTable transactions={filtered} currency={settings.currency} onDelete={deleteTransaction} />
        <div className="table-bottom"><span>Showing <strong>{filtered.length}</strong> of <strong>{transactions.length}</strong> transactions</span><span>Amounts displayed in {settings.currency}</span></div>
      </article>
      <div className="csv-hint"><div className="csv-hint-icon"><FileUp size={19} /></div><div><strong>Have a CSV statement?</strong><span>Import transactions with columns for name, category, date, amount, and type.</span></div><button className="text-button" onClick={() => fileInput.current?.click()}>Upload a file <Upload size={14} /></button></div>
      <input ref={fileInput} type="file" accept=".csv,text/csv" className="visually-hidden" onChange={importCsv} />
      {isAdding && <div className="modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) setIsAdding(false) }}><form className="modal-card" onSubmit={addTransaction}>
        <div className="modal-heading"><div><span className="eyebrow">NEW ACTIVITY</span><h3>Add a transaction</h3></div><button type="button" className="icon-button" onClick={() => setIsAdding(false)} aria-label="Close"><X size={18} /></button></div>
        <label className="form-field">Transaction name<input required autoFocus value={form.name} onChange={event => setForm({ ...form, name: event.target.value })} placeholder="e.g. Grocery shopping" /></label>
        <div className="form-row"><label className="form-field">Amount<input required type="number" min="1" step="0.01" value={form.amount} onChange={event => setForm({ ...form, amount: event.target.value })} placeholder="0.00" /></label><label className="form-field">Type<select value={form.type} onChange={event => setForm({ ...form, type: event.target.value })}><option value="expense">Expense</option><option value="income">Income</option></select></label></div>
        <div className="form-row"><label className="form-field">Category<select value={form.category} onChange={event => setForm({ ...form, category: event.target.value })}>{expenseCategories.map(option => <option key={option}>{option}</option>)}<option>Salary</option><option>Freelance</option></select></label><label className="form-field">Date<input required type="date" value={form.date} onChange={event => setForm({ ...form, date: event.target.value })} /></label></div>
        <label className="form-field">Note <span className="optional-label">Optional</span><input value={form.note} onChange={event => setForm({ ...form, note: event.target.value })} placeholder="Add a little context" /></label>
        <div className="modal-actions"><button type="button" className="button button-secondary" onClick={() => setIsAdding(false)}>Cancel</button><button className="button button-primary" type="submit"><Plus size={15} /> Add transaction</button></div>
      </form></div>}
    </>
  )
}
