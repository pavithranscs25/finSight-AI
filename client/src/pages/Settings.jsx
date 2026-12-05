import { useState } from 'react'
import { Bell, Check, ChevronRight, CircleHelp, Globe2, LockKeyhole, UserRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useFinance } from '../context/FinanceContext.jsx'
import './Settings.css'

export default function Settings() {
  const { settings, setSettings } = useFinance()
  const [saved, setSaved] = useState(false)
  function update(key, value) {
    setSettings(current => ({ ...current, [key]: value }))
    setSaved(false)
  }
  return <>
    <div className="settings-intro"><h2>Make FinSight feel like yours</h2><p>Your preferences stay in this browser. You’re always in control.</p></div>
    <div className="settings-layout">
      <nav className="settings-nav"><a className="settings-nav-active" href="#profile"><UserRound size={17} /> Profile</a><a href="#preferences"><Globe2 size={17} /> Preferences</a><a href="#notifications"><Bell size={17} /> Notifications</a><a href="#privacy"><LockKeyhole size={17} /> Privacy & data</a></nav>
      <div className="settings-sections">
        <section className="panel settings-panel" id="profile"><div className="settings-panel-heading"><div className="settings-icon"><UserRound size={17} /></div><div><h3>Personal profile</h3><p>A little about you.</p></div></div>
          <div className="profile-edit"><div className="large-avatar">AM<span /></div><div><strong>{settings.name}</strong><span>Profile photo</span></div></div>
          <div className="settings-form-row"><label className="form-field">Full name<input value={settings.name} onChange={event => update('name', event.target.value)} /></label><div className="form-field"><span>Email address</span><div className="profile-email-value">{settings.email}</div></div></div>
        </section>
        <section className="panel settings-panel" id="preferences"><div className="settings-panel-heading"><div className="settings-icon setting-icon-green"><Globe2 size={17} /></div><div><h3>Preferences</h3><p>Choose how your money is displayed.</p></div></div>
          <label className="setting-select-row"><span><strong>Display currency</strong><small>Used across your dashboard and reports.</small></span><select value={settings.currency} onChange={event => update('currency', event.target.value)}><option value="INR">Indian Rupee (₹ INR)</option><option value="USD">US Dollar ($ USD)</option><option value="EUR">Euro (€ EUR)</option><option value="GBP">British Pound (£ GBP)</option></select></label>
          <div className="setting-info"><span>ⓘ</span>Changing the currency adjusts display formatting only; it does not convert transaction amounts.</div>
        </section>
        <section className="panel settings-panel" id="notifications"><div className="settings-panel-heading"><div className="settings-icon setting-icon-amber"><Bell size={17} /></div><div><h3>Notifications</h3><p>Only the updates you want to see.</p></div></div>
          <label className="toggle-row"><span><strong>Weekly money summary</strong><small>A gentle recap of your spending and saving.</small></span><button className={`toggle ${settings.weeklySummary ? 'toggle-on' : ''}`} role="switch" aria-checked={settings.weeklySummary} onClick={() => update('weeklySummary', !settings.weeklySummary)}><i /></button></label>
          <label className="toggle-row"><span><strong>Budget reminders</strong><small>A heads-up when you’re getting close to a limit.</small></span><button className={`toggle ${settings.budgetAlerts ? 'toggle-on' : ''}`} role="switch" aria-checked={settings.budgetAlerts} onClick={() => update('budgetAlerts', !settings.budgetAlerts)}><i /></button></label>
        </section>
        <section className="panel settings-panel privacy-panel" id="privacy"><div className="settings-panel-heading"><div className="settings-icon setting-icon-purple"><LockKeyhole size={17} /></div><div><h3>Your data, your call</h3><p>Financial activity is loaded from your authenticated account. Preferences stay in this browser.</p></div></div><div className="privacy-status"><span><i /> Account finance data</span><span>Preferences stored on this device</span></div></section>
        <div className="settings-save-row"><div className="save-message">{saved && <><Check size={15} /> Preferences are up to date.</>}</div><button className="button button-primary" onClick={() => setSaved(true)}><Check size={15} /> Save preferences</button></div>
        <Link className="settings-help-link" to="/help"><CircleHelp size={16} /> Need a hand? Get help <ChevronRight size={15} /></Link>
      </div>
    </div>
  </>
}
