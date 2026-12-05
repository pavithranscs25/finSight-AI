import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, BarChart3, CircleHelp, FileText, Lightbulb, Search, ShieldCheck, WalletCards } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import './HelpSupport.css'

const faqs = [
  {
    id: 'signin',
    category: 'Account',
    question: 'How do I sign in?',
    answer: 'FinSight AI uses Google sign-in. Continue with the Google account linked to your finance data; there are no separate email and password fields.',
  },
  {
    id: 'transactions',
    category: 'Transactions',
    question: 'How can I add or update a transaction?',
    answer: 'Open Transactions to add, edit, or delete an entry. Your changes are sent to the finance service and the list refreshes afterward.',
  },
  {
    id: 'csv',
    category: 'Transactions',
    question: 'What columns does a CSV import need?',
    answer: 'Use the column headers Description, Amount, Type, Date, and Category. Type should be Income or Expense, and each row needs a valid date and amount.',
  },
  {
    id: 'analytics',
    category: 'Analytics',
    question: 'Where do the charts get their numbers?',
    answer: 'Dashboard and analytics figures are loaded from your signed-in account’s recorded financial activity. If a chart is empty, check whether transactions have been recorded for that period.',
  },
  {
    id: 'insights',
    category: 'AI insights',
    question: 'Why are AI insights unavailable?',
    answer: 'AI Insights needs the Spring Boot backend and the FastAPI ML service to be running. If the service is available but there is too little expense history, an insufficient-data result is normal.',
  },
  {
    id: 'budgets',
    category: 'Budgets',
    question: 'Are budgets synced to my account?',
    answer: 'Budgets are currently saved in this browser. They are separate from backend transactions and are not synced across devices.',
  },
  {
    id: 'currency',
    category: 'Settings',
    question: 'Does changing currency convert my transaction values?',
    answer: 'No. The currency setting changes how values are displayed; it does not convert the amounts stored in your account.',
  },
  {
    id: 'privacy',
    category: 'Account',
    question: 'How is my financial data protected?',
    answer: 'Protected finance requests use your signed-in session. FinSight AI does not display your authentication token in the interface.',
  },
]

const shortcuts = [
  { to: '/transactions', title: 'Transactions', description: 'Manage entries and CSV imports', icon: FileText },
  { to: '/analytics', title: 'Analytics', description: 'Review trends from your activity', icon: BarChart3 },
  { to: '/budgets', title: 'Budgets', description: 'Manage your local category budgets', icon: WalletCards },
  { to: '/insights', title: 'AI insights', description: 'View account analysis', icon: Lightbulb },
]

const capabilities = [
  { to: '/', title: 'Dashboard', description: 'View income, expenses, balance, and recent transactions from your account.' },
  { to: '/transactions', title: 'Transactions', description: 'Search, filter, add, edit, delete, and import or export transactions.' },
  { to: '/analytics', title: 'Analytics', description: 'Explore spending trends, category totals, and income compared with expenses.' },
  { to: '/budgets', title: 'Budgets', description: 'Create monthly limits for spending categories. Budgets are saved in this browser.' },
  { to: '/insights', title: 'AI Insights', description: 'Review analysis and financial messages based on your recorded activity.' },
  { to: '/settings', title: 'Settings', description: 'Choose a display currency and manage your app preferences.' },
]

export default function HelpSupport() {
  const [query, setQuery] = useState('')
  const [openQuestion, setOpenQuestion] = useState(null)
  const visibleFaqs = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return faqs
    return faqs.filter(item => `${item.category} ${item.question} ${item.answer}`.toLowerCase().includes(term))
  }, [query])

  return (
    <>
      <PageHeader title="Help & support" description="Find answers and get around FinSight AI with confidence." />

      <section className="help-hero">
        <div className="help-hero-icon"><CircleHelp size={22} /></div>
        <div className="help-hero-copy">
          <span className="eyebrow">FIN SIGHT AI HELP CENTER</span>
          <h2>What can we help you with?</h2>
          <p>Search common questions about your account, transactions, budgets, and insights.</p>
          <label className="help-search">
            <Search size={17} />
            <input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search help topics..." aria-label="Search help topics" />
          </label>
        </div>
        <ShieldCheck className="help-hero-decoration" size={94} strokeWidth={1} />
      </section>

      <section className="help-shortcuts" aria-label="Quick links">
        {shortcuts.map(({ to, title, description, icon: Icon }) => (
          <Link className="help-shortcut panel" to={to} key={to}>
            <span className="help-shortcut-icon"><Icon size={18} /></span>
            <span className="help-shortcut-copy"><strong>{title}</strong><small>{description}</small></span>
            <ArrowRight size={15} />
          </Link>
        ))}
      </section>

      <section className="help-capabilities">
        <div className="help-section-heading">
          <div><span className="eyebrow">FINSIGHT AI FEATURES</span><h2>What you can do on this website</h2></div>
        </div>
        <p className="help-capabilities-intro">FinSight AI brings your personal finance tools together in one place. You can:</p>
        <ul className="help-capabilities-list">
          {capabilities.map(({ to, title, description }) => (
            <li key={to}><Link to={to}>{title}</Link> — {description}</li>
          ))}
        </ul>
      </section>

      <section className="help-faq-section">
        <div className="help-section-heading">
          <div><span className="eyebrow">QUICK ANSWERS</span><h2>Frequently asked questions</h2></div>
          <span>{visibleFaqs.length} {visibleFaqs.length === 1 ? 'answer' : 'answers'}</span>
        </div>
        <div className="help-faq-list">
          {visibleFaqs.map(item => {
            const isOpen = openQuestion === item.id
            return (
              <article className={`help-faq-item ${isOpen ? 'help-faq-open' : ''}`} key={item.id}>
                <button type="button" aria-expanded={isOpen} aria-controls={`help-answer-${item.id}`} onClick={() => setOpenQuestion(isOpen ? null : item.id)}>
                  <span><small>{item.category}</small><strong>{item.question}</strong></span>
                  <span className="help-faq-toggle" aria-hidden="true">{isOpen ? '−' : '+'}</span>
                </button>
                {isOpen && <p id={`help-answer-${item.id}`}>{item.answer}</p>}
              </article>
            )
          })}
          {!visibleFaqs.length && <div className="help-no-results">No matching help topics. Try another search.</div>}
        </div>
      </section>
    </>
  )
}
