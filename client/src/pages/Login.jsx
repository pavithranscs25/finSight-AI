import { useState } from 'react'
import { ArrowDownRight, ArrowUpRight, BarChart3, Check, ShieldCheck, Sparkles, Wallet } from 'lucide-react'
import './Login.css'

function Brand({ light = false }) {
  return (
    <a className={`login-brand ${light ? 'login-brand-light' : ''}`} href="/login" aria-label="FinSight AI home">
      <span className="login-brand-mark"><BarChart3 size={19} strokeWidth={2.5} /></span>
      <span className="login-brand-name">FinSight<span>AI</span></span>
    </a>
  )
}

function GoogleIcon() {
  return (
    <svg aria-hidden="true" className="google-icon" viewBox="0 0 48 48">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94a11.05 11.05 0 0 1-4.8 7.25l7.73 5.99c4.52-4.17 7.11-10.31 7.11-17.71Z" />
      <path fill="#FBBC05" d="M10.53 28.59a14.39 14.39 0 0 1 0-9.18l-7.98-6.19a23.9 23.9 0 0 0 0 21.56l7.98-6.19Z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.9-5.8l-7.73-5.99c-2.15 1.45-4.9 2.3-8.17 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z" />
    </svg>
  )
}

function FinancePreview() {
  const bars = [31, 44, 37, 58, 46, 67, 55, 74, 62, 86, 71, 96]

  return (
    <div className="preview-wrap" aria-label="Illustrative finance dashboard preview">
      <div className="preview-orbit preview-orbit-one" />
      <div className="preview-orbit preview-orbit-two" />
      <div className="preview-card">
        <div className="preview-card-top">
          <div className="preview-card-title"><span className="preview-wallet"><Wallet size={16} /></span><span>Overview <small>March 2025</small></span></div>
          <span className="preview-dots">•••</span>
        </div>
        <div className="preview-balance-label">TOTAL BALANCE</div>
        <div className="preview-balance">₹8,42,650<span>.00</span></div>
        <div className="preview-change"><span><ArrowUpRight size={13} /> 12.8%</span> vs. last month</div>
        <div className="preview-chart">
          <div className="preview-chart-grid"><i /><i /><i /></div>
          <svg viewBox="0 0 420 110" preserveAspectRatio="none" role="img" aria-label="Balance trending upward">
            <defs><linearGradient id="previewArea" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#56d8bd" stopOpacity=".25" /><stop offset="100%" stopColor="#56d8bd" stopOpacity="0" /></linearGradient></defs>
            <path d="M0 91 C24 82 31 88 50 75 S78 61 98 72 S129 80 146 59 S175 67 193 48 S225 54 241 42 S268 50 284 31 S315 42 333 26 S365 34 380 17 S406 27 420 8 V110 H0Z" fill="url(#previewArea)" />
            <path d="M0 91 C24 82 31 88 50 75 S78 61 98 72 S129 80 146 59 S175 67 193 48 S225 54 241 42 S268 50 284 31 S315 42 333 26 S365 34 380 17 S406 27 420 8" fill="none" stroke="#59d7b6" strokeWidth="3" vectorEffect="non-scaling-stroke" />
            <circle cx="420" cy="8" r="4" fill="#b9f4e3" stroke="#56d8bd" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          </svg>
          <div className="preview-months"><span>OCT</span><span>NOV</span><span>DEC</span><span>JAN</span><span>FEB</span><span>MAR</span></div>
        </div>
        <div className="preview-divider" />
        <div className="preview-stats">
          <div><span className="preview-stat-icon preview-income"><ArrowDownRight size={15} /></span><span>Income<strong>₹1,24,500</strong></span></div>
          <div><span className="preview-stat-icon preview-expenses"><ArrowUpRight size={15} /></span><span>Expenses<strong>₹68,240</strong></span></div>
          <div><span className="preview-stat-icon preview-savings"><Sparkles size={14} /></span><span>Saved<strong>₹56,260</strong></span></div>
        </div>
      </div>
      <div className="preview-float preview-float-top"><span className="float-icon"><Sparkles size={15} /></span><span><strong>You're on track</strong><small>Nice work this month</small></span><Check size={15} /></div>
      <div className="preview-float preview-float-bottom"><span className="float-trend"><ArrowDownRight size={15} /></span><span><strong>Spending is down</strong><small>4.6% compared to February</small></span></div>
    </div>
  )
}

export default function Login() {
  const [message, setMessage] = useState('')

  return (
    <main className="login-page">
      <section className="login-visual">
        <div className="visual-glow visual-glow-one" />
        <div className="visual-glow visual-glow-two" />
        <div className="visual-top"><Brand light /><span className="visual-secure"><ShieldCheck size={14} /> YOUR MONEY, IN FOCUS</span></div>
        <div className="visual-content">
          <div className="visual-copy">
            <span className="visual-eyebrow"><span /> A CALMER WAY TO MANAGE MONEY</span>
            <h1>Feel good<br />about your <span>finances.</span></h1>
            <p>Bring your money into focus. Understand your habits, find your next step, and make progress at your own pace.</p>
          </div>
          <FinancePreview />
        </div>
        <div className="visual-footer"><span>Thoughtful insights. Your data stays yours.</span><span>01 — YOUR FINANCIAL HOME</span></div>
      </section>

      <section className="login-panel">
        <div className="login-panel-inner">
          <div className="mobile-brand"><Brand /></div>
          <div className="login-heading">
            <span className="login-overline">WELCOME TO FINSIGHT</span>
            <h2>Your next chapter<br />starts with clarity.</h2>
            <p>Sign in to see your finances from a fresh perspective.</p>
          </div>
          <button className="google-button" onClick={() => setMessage('Google sign-in will be available here soon.')}>
            <GoogleIcon />
            <span>Continue with Google</span>
            <span className="google-button-arrow">↗</span>
          </button>
          {message && <div className="login-message" role="status">{message}</div>}
          <div className="login-separator"><span>MADE FOR YOUR PEACE OF MIND</span></div>
          <div className="login-assurances">
            <div><span className="assurance-icon"><ShieldCheck size={16} /></span><span><strong>Private by design</strong><small>Your personal finances stay personal.</small></span></div>
            <div><span className="assurance-icon"><Sparkles size={16} /></span><span><strong>Clarity, not complexity</strong><small>A calmer view of your money.</small></span></div>
          </div>
          <p className="login-terms">By continuing, you agree to our <a href="#terms">Terms</a> and <a href="#privacy">Privacy Policy</a>.</p>
        </div>
        <div className="login-panel-footer"><span>© 2025 FinSight AI</span><span><i /> Your financial journey, thoughtfully supported.</span></div>
      </section>
    </main>
  )
}
