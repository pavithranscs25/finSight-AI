import { AlertCircle, LoaderCircle, RefreshCw } from 'lucide-react'

export function LoadingState({ label = 'Loading your financial data…' }) {
  return <div className="api-state" role="status"><LoaderCircle className="api-spinner" size={19} /><span>{label}</span></div>
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="api-state api-error-state" role="alert">
      <AlertCircle size={18} />
      <span>{message}</span>
      {onRetry && <button className="api-retry" onClick={onRetry}><RefreshCw size={13} /> Try again</button>}
    </div>
  )
}

export function EmptyState({ message = 'No financial activity to show yet.' }) {
  return <div className="api-empty-state">{message}</div>
}
