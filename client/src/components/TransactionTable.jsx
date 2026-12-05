import { ArrowDownLeft, ArrowUpRight, Pencil, Trash2 } from 'lucide-react'
import { categoryColors } from '../data/financeData.js'

export function formatMoney(amount, currency = 'INR', compact = false) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
    notation: compact ? 'compact' : 'standard',
    maximumFractionDigits: compact ? 1 : 0,
  }).format(Number(amount) || 0)
}

export function formatDate(date) {
  return new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(`${date}T00:00:00`))
}

export default function TransactionTable({ transactions, currency = 'INR', onDelete, onEdit, compact = false }) {
  const rows = compact ? transactions.slice(0, 5) : transactions
  if (!rows.length) return <div className="empty-state"><div className="empty-state-icon">↗</div><strong>No transactions found</strong><span>Try changing your search or filters.</span></div>

  return (
    <div className="table-scroll">
      <table className="transaction-table">
        <thead><tr><th>TRANSACTION</th><th>CATEGORY</th><th>DATE</th><th>AMOUNT</th><th>TYPE</th>{(onDelete || onEdit) && <th />}</tr></thead>
        <tbody>
          {rows.map((transaction, index) => {
            const income = transaction.type === 'income'
            return (
              <tr key={transaction.id}>
                <td><div className="transaction-name-cell"><div className={`transaction-avatar avatar-${index % 5}`}>{transaction.name.charAt(0).toUpperCase()}</div><div><strong>{transaction.name}</strong><span>{transaction.note || (income ? 'Money received' : 'Card payment')}</span></div></div></td>
                <td><span className="category-label"><i style={{ backgroundColor: categoryColors[transaction.category] || '#94a3b8' }} />{transaction.category}</span></td>
                <td className="date-cell">{formatDate(transaction.date)}</td>
                <td className={`amount-cell ${income ? 'amount-income' : ''}`}>{income ? '+' : '−'}{formatMoney(transaction.amount, currency)}</td>
                <td><span className={`type-pill ${income ? 'type-income' : 'type-expense'}`}>{income ? <ArrowDownLeft size={13} /> : <ArrowUpRight size={13} />}{income ? 'Income' : 'Expense'}</span></td>
                {(onDelete || onEdit) && <td><div className="row-actions">
                  {onEdit && <button className="row-action" title="Edit transaction" aria-label={`Edit ${transaction.name}`} onClick={() => onEdit(transaction)}><Pencil size={15} /></button>}
                  {onDelete && <button className="row-action" title="Delete transaction" aria-label={`Delete ${transaction.name}`} onClick={() => onDelete(transaction.id)}><Trash2 size={15} /></button>}
                </div></td>}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
