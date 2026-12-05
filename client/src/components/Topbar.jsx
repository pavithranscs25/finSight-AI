import { Bell, ChevronDown, Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getAuthenticatedUser } from '../api/client.js'

export default function Topbar({ title, eyebrow }) {
  const user = getAuthenticatedUser()
  const name = user?.name || 'Account'
  const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map(part => part[0]).join('').toUpperCase()
  const month = new Intl.DateTimeFormat('en-IN', { month: 'long', year: 'numeric' }).format(new Date())
  return (
    <header className="topbar">
      <div className="topbar-heading">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
      </div>
      <div className="topbar-actions">
        <div className="date-pill"><span className="date-dot" /> {month}</div>
        <Link to="/transactions" className="icon-button topbar-search" aria-label="Search transactions"><Search size={18} /></Link>
        <Link to="/insights" className="icon-button notification-button" aria-label="View insights"><Bell size={18} /><i /></Link>
        <Link to="/settings" className="topbar-user"><div className="profile-avatar">{initials || 'U'}</div><span>{name.split(' ')[0]}</span><ChevronDown size={14} /></Link>
      </div>
    </header>
  )
}
