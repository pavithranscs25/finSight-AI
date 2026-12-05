import { useEffect, useRef, useState } from 'react'
import { Bell, ChevronDown, ChevronRight, Sparkles, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getAuthenticatedUser } from '../api/client.js'
import './Topbar.css'

export default function Topbar({ title, eyebrow }) {
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const notificationsRef = useRef(null)
  const user = getAuthenticatedUser()
  const name = user?.name || 'Account'
  const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map(part => part[0]).join('').toUpperCase()
  const month = new Intl.DateTimeFormat('en-IN', { month: 'long', year: 'numeric' }).format(new Date())

  useEffect(() => {
    if (!notificationsOpen) return undefined

    function closeOnOutsideClick(event) {
      if (!notificationsRef.current?.contains(event.target)) setNotificationsOpen(false)
    }

    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        setNotificationsOpen(false)
        notificationsRef.current?.querySelector('button')?.focus()
      }
    }

    document.addEventListener('pointerdown', closeOnOutsideClick)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [notificationsOpen])

  return (
    <header className="topbar">
      <div className="topbar-heading">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
      </div>
      <div className="topbar-actions">
        <div className="date-pill"><span className="date-dot" /> {month}</div>
        <div className="topbar-notifications" ref={notificationsRef}>
          <button
            type="button"
            className="icon-button notification-button"
            aria-label={notificationsOpen ? 'Close notifications' : 'Open notifications'}
            aria-haspopup="dialog"
            aria-expanded={notificationsOpen}
            aria-controls={notificationsOpen ? 'notifications-popover' : undefined}
            onClick={() => setNotificationsOpen(open => !open)}
          >
            <Bell size={18} />
          </button>
          {notificationsOpen && <div className="notifications-popover" id="notifications-popover" role="dialog" aria-label="Notifications">
            <div className="notifications-popover-header">
              <strong>Notifications</strong>
              <button type="button" className="notifications-close" aria-label="Close notifications" onClick={() => setNotificationsOpen(false)}><X size={16} /></button>
            </div>
            <div className="notifications-empty">
              <span className="notifications-empty-icon"><Bell size={17} /></span>
              <strong>You’re all caught up</strong>
              <p>No new notifications right now.</p>
            </div>
            <Link to="/insights" className="notifications-insights-link" onClick={() => setNotificationsOpen(false)}>
              <span className="notifications-insights-icon"><Sparkles size={16} /></span>
              <span><strong>Financial insights</strong><small>Review your account analysis</small></span>
              <ChevronRight size={16} />
            </Link>
          </div>}
        </div>
        <Link to="/settings" className="topbar-user"><div className="profile-avatar">{initials || 'U'}</div><span>{name.split(' ')[0]}</span><ChevronDown size={14} /></Link>
      </div>
    </header>
  )
}
