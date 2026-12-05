import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Activity, ArrowLeftRight, BarChart3, ChevronDown, CircleHelp, LayoutDashboard, Leaf, Lightbulb, Menu, Settings, WalletCards, X } from 'lucide-react'
import { getAuthenticatedUser } from '../api/client.js'

const links = [
  { to: '/', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/transactions', label: 'Transactions', icon: ArrowLeftRight },
  { to: '/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/budgets', label: 'Budgets', icon: WalletCards },
  { to: '/insights', label: 'AI insights', icon: Lightbulb, badge: '3' },
]

export default function Sidebar() {
  const [open, setOpen] = useState(false)
  const user = getAuthenticatedUser()
  const name = user?.name || 'Account'
  const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map(part => part[0]).join('').toUpperCase()
  const close = () => setOpen(false)

  return (
    <>
      <button className="mobile-menu" onClick={() => setOpen(true)} aria-label="Open navigation"><Menu size={21} /></button>
      {open && <button className="sidebar-backdrop" onClick={close} aria-label="Close navigation" />}
      <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
        <div className="sidebar-brand">
          <div className="brand-mark"><Activity size={20} strokeWidth={2.6} /></div>
          <span>fin<span className="brand-accent">sight</span><sup>AI</sup></span>
          <button className="sidebar-close" onClick={close} aria-label="Close navigation"><X size={19} /></button>
        </div>
        <div className="workspace-switcher">
          <div className="workspace-avatar">{initials || 'U'}</div>
          <div className="workspace-label"><strong>Personal space</strong><span>Free plan</span></div>
          <ChevronDown size={16} className="workspace-chevron" />
        </div>
        <div className="nav-section-label">WORKSPACE</div>
        <nav className="side-nav" aria-label="Main navigation">
          {links.map(({ to, label, icon: Icon, badge, end }) => (
            <NavLink key={to} to={to} end={end} onClick={close} className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`}>
              <Icon size={18} strokeWidth={1.9} /><span>{label}</span>{badge && <span className="nav-badge">{badge}</span>}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-spacer" />
        <div className="sidebar-tip">
          <div className="tip-icon"><Leaf size={17} /></div>
          <div className="tip-title">Small steps, big impact</div>
          <p>You're building better money habits. Keep it up!</p>
          <div className="tip-progress"><span /></div>
          <small>4 day streak <span>✦</span></small>
        </div>
        <div className="sidebar-bottom">
          <NavLink to="/settings" onClick={close} className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`}><Settings size={18} /><span>Settings</span></NavLink>
          <NavLink to="/help" onClick={close} className={({ isActive }) => `nav-link help-link ${isActive ? 'nav-link-active' : ''}`}><CircleHelp size={18} /><span>Help & support</span></NavLink>
          <div className="sidebar-profile">
            <div className="profile-avatar">{initials || 'U'}</div>
            <div className="profile-copy"><strong>{name}</strong><span>Personal account</span></div>
            <ChevronDown size={15} />
          </div>
        </div>
      </aside>
    </>
  )
}
