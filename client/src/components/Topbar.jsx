import { Bell, ChevronDown, Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useFinance } from '../context/FinanceContext.jsx'

export default function Topbar({ title, eyebrow }) {
  const { settings } = useFinance()
  return (
    <header className="topbar">
      <div className="topbar-heading">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
      </div>
      <div className="topbar-actions">
        <div className="date-pill"><span className="date-dot" /> March 2025</div>
        <Link to="/transactions" className="icon-button topbar-search" aria-label="Search transactions"><Search size={18} /></Link>
        <Link to="/insights" className="icon-button notification-button" aria-label="View insights"><Bell size={18} /><i /></Link>
        <Link to="/settings" className="topbar-user"><div className="profile-avatar">AM</div><span>{settings.name.split(' ')[0]}</span><ChevronDown size={14} /></Link>
      </div>
    </header>
  )
}
