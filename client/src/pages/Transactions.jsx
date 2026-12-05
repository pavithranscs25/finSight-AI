import { useMemo, useRef, useState } from 'react'
import { Download, FileUp, Plus, Search, SlidersHorizontal, Upload, X } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import TransactionTable from '../components/TransactionTable.jsx'
import { EmptyState, ErrorState, LoadingState } from '../components/ApiState.jsx'
import useApiData from '../hooks/useApiData.js'
import { financeApi } from '../api/client.js'
import { useFinance } from '../context/FinanceContext.jsx'

const blankForm = () => ({
  name: '',
  categoryId: '',
  date: new Date().toISOString().slice(0, 10),
  amount: '',
  type: 'EXPENSE',
})

function makePayload(form) {
  return {
    description: form.name.trim(),
    amount: Number(form.amount),
    type: form.type,
    category: form.categoryId ? { id: Number(form.categoryId) } : null,
    transactionDate: form.date,
  }
}

function downloadCsv(transactions) {
  const rows = [
    ['Description', 'Amount', 'Type', 'Date', 'Category'],
    ...transactions.map(item => [item.name, item.amount, item.type.toUpperCase(), item.date, item.category]),
  ]
  const csv = rows.map(row => row.map(value => `"${String(value ?? '').replace(/"/g, '""')}"`).join(',')).join('\n')
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }))
  const link = document.createElement('a')
  link.href = url
  link.download = 'finsight-transactions.csv'
  link.click()
  URL.revokeObjectURL(url)
}

export default function Transactions() {
  const { settings } = useFinance()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All categories')
  const [type, setType] = useState('All types')
  const [isAdding, setIsAdding] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(blankForm)
  const [notice, setNotice] = useState('')
  const [actionError, setActionError] = useState('')
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const fileInput = useRef(null)
  const { data: transactions, loading, error, refresh } = useApiData(
    () => financeApi.getTransactions(),
  )

  const rows = transactions || []
  const categories = useMemo(() => [...new Map(rows
    .filter(item => item.categoryId !== null && item.category !== 'Uncategorized')
    .map(item => [String(item.categoryId), { id: item.categoryId, name: item.category }])).values()],
  [rows])

  const filtered = useMemo(() => rows.filter(item => {
    const matchesQuery = `${item.name} ${item.category}`.toLowerCase().includes(query.toLowerCase())
    return matchesQuery && (category === 'All categories' || item.category === category)
      && (type === 'All types' || item.type === type.toLowerCase())
  }), [rows, query, category, type])

  function openCreate() {
    setEditingId(null)
    setForm(blankForm())
    setActionError('')
    setIsAdding(true)
  }

  function openEdit(transaction) {
    setEditingId(transaction.id)
    setForm({
      name: transaction.name,
      categoryId: transaction.categoryId ? String(transaction.categoryId) : '',
      date: transaction.date,
      amount: String(transaction.amount),
      type: transaction.type.toUpperCase(),
    })
    setActionError('')
    setIsAdding(true)
  }

  async function saveTransaction(event) {
    event.preventDefault()
    const payload = makePayload(form)
    if (!payload.description || !Number.isFinite(payload.amount) || payload.amount <= 0 || !payload.transactionDate) return

    setSaving(true)
    setActionError('')
    try {
      if (editingId !== null) await financeApi.updateTransaction(editingId, payload)
      else await financeApi.createTransaction(payload)
      setIsAdding(false)
      setForm(blankForm())
      setNotice(editingId !== null ? 'Transaction updated.' : 'Transaction added.')
      refresh()
    } catch (requestError) {
      setActionError(requestError.message || 'The transaction could not be saved.')
    } finally {
      setSaving(false)
    }
  }

  async function deleteTransaction(id) {
    setActionError('')
    try {
      await financeApi.deleteTransaction(id)
      setNotice('Transaction deleted.')
      refresh()
    } catch (requestError) {
      setActionError(requestError.message || 'The transaction could not be deleted.')
    }
  }

  async function importCsv(event) {
    const file = event.target.files?.[0]
    if (!file) return
    setUploading(true)
    setActionError('')
    try {
      const result = await financeApi.importTransactions(file)
      const successful = Number(result?.successfulImports) || 0
      const failed = Number(result?.failedImports) || 0
      setNotice(`${successful} transaction${successful === 1 ? '' : 's'} imported${failed ? `; ${failed} row${failed === 1 ? '' : 's'} could not be imported` : ''}.`)
      refresh()
    } catch (requestError) {
      setActionError(requestError.message || 'The CSV file could not be imported.')
    } finally {
      setUploading(false)
      event.target.value = ''
    }
  }

  return (
    <>
      <PageHeader title="All transactions" description="Every little detail, all in one place." action={<><button className="button button-secondary" disabled={uploading} onClick={() => fileInput.current?.click()}><Upload size={15} /> {uploading ? 'Importing…' : 'Import CSV'}</button><button className="button button-primary" onClick={openCreate}><Plus size={16} /> Add transaction</button></>} />
      {actionError && <div className="inline-notice notice-error" role="alert">{actionError}<button onClick={() => setActionError('')} aria-label="Dismiss error"><X size={14} /></button></div>}
      {notice && <div className="inline-notice" role="status">{notice}<button onClick={() => setNotice('')} aria-label="Dismiss message"><X size={14} /></button></div>}
      <section className="stats-grid transaction-stats">
        <div className="mini-stat"><span>Showing</span><strong>{filtered.length} <small>transactions</small></strong></div>
        <div className="mini-stat"><span>Income</span><strong className="mini-income">{rows.filter(t => t.type === 'income').length} <small>transactions</small></strong></div>
        <div className="mini-stat"><span>Expenses</span><strong>{rows.filter(t => t.type === 'expense').length} <small>transactions</small></strong></div>
        <div className="mini-stat"><span>Data source</span><strong className="local-indicator"><i /> Spring Boot account data</strong></div>
      </section>
      <article className="panel all-transactions-panel">
        <div className="table-toolbar">
          <div className="search-field"><Search size={17} /><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search transactions..." aria-label="Search transactions" />{query && <button onClick={() => setQuery('')} aria-label="Clear search"><X size={15} /></button>}</div>
          <div className="filter-group"><SlidersHorizontal size={15} /><select value={category} onChange={event => setCategory(event.target.value)} aria-label="Filter by category"><option>All categories</option>{[...new Set(rows.map(item => item.category))].map(option => <option key={option}>{option}</option>)}</select><select value={type} onChange={event => setType(event.target.value)} aria-label="Filter by type"><option>All types</option><option>Income</option><option>Expense</option></select><button className="button button-secondary export-button" disabled={!filtered.length} onClick={() => downloadCsv(filtered)}><Download size={15} /> Export</button></div>
        </div>
        {loading
          ? <LoadingState label="Loading your transactions…" />
          : error
            ? <ErrorState message={error} onRetry={refresh} />
            : <TransactionTable transactions={filtered} currency={settings.currency} onDelete={deleteTransaction} onEdit={openEdit} />}
        <div className="table-bottom"><span>Showing <strong>{filtered.length}</strong> of <strong>{rows.length}</strong> transactions</span><span>Amounts displayed in {settings.currency}</span></div>
      </article>
      <div className="csv-hint"><div className="csv-hint-icon"><FileUp size={19} /></div><div><strong>Have a CSV statement?</strong><span>Use columns named Description, Amount, Type, Date, and Category.</span></div><button className="text-button" disabled={uploading} onClick={() => fileInput.current?.click()}>{uploading ? 'Importing…' : 'Upload a file'} <Upload size={14} /></button></div>
      <input ref={fileInput} type="file" accept=".csv,text/csv" className="visually-hidden" onChange={importCsv} />
      {isAdding && <div className="modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget && !saving) setIsAdding(false) }}><form className="modal-card" onSubmit={saveTransaction}>
        <div className="modal-heading"><div><span className="eyebrow">{editingId !== null ? 'UPDATE ACTIVITY' : 'NEW ACTIVITY'}</span><h3>{editingId !== null ? 'Edit transaction' : 'Add a transaction'}</h3></div><button type="button" className="icon-button" disabled={saving} onClick={() => setIsAdding(false)} aria-label="Close"><X size={18} /></button></div>
        {actionError && <div className="inline-notice notice-error" role="alert">{actionError}</div>}
        <label className="form-field">Description<input required autoFocus value={form.name} onChange={event => setForm({ ...form, name: event.target.value })} placeholder="e.g. Grocery shopping" /></label>
        <div className="form-row"><label className="form-field">Amount<input required type="number" min="0.01" step="0.01" value={form.amount} onChange={event => setForm({ ...form, amount: event.target.value })} placeholder="0.00" /></label><label className="form-field">Type<select value={form.type} onChange={event => setForm({ ...form, type: event.target.value })}><option value="EXPENSE">Expense</option><option value="INCOME">Income</option></select></label></div>
        <div className="form-row"><label className="form-field">Category<select value={form.categoryId} onChange={event => setForm({ ...form, categoryId: event.target.value })}><option value="">Uncategorized</option>{categories.map(option => <option value={option.id} key={option.id}>{option.name}</option>)}</select></label><label className="form-field">Date<input required type="date" value={form.date} onChange={event => setForm({ ...form, date: event.target.value })} /></label></div>
        <div className="modal-actions"><button type="button" className="button button-secondary" disabled={saving} onClick={() => setIsAdding(false)}>Cancel</button><button className="button button-primary" disabled={saving} type="submit"><Plus size={15} /> {saving ? 'Saving…' : editingId !== null ? 'Save changes' : 'Add transaction'}</button></div>
      </form></div>}
    </>
  )
}
