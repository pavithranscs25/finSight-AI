import { useState } from 'react'
import { ArrowDownRight, ArrowUpRight, BarChart3, Check, ShieldCheck, Sparkles, Wallet } from 'lucide-react'
import { GoogleLogin } from '@react-oauth/google'
import { useNavigate } from 'react-router-dom'
import { API_BASE_URL } from '../api/client.js'
import './Login.css'

function Brand({ light = false }) {
  return (
    <a className={`login-brand ${light ? 'login-brand-light' : ''}`} href="/login" aria-label="FinSight AI home">
      <span className="login-brand-mark"><BarChart3 size={19} strokeWidth={2.5} /></span>
      <span className="login-brand-name">FinSight<span>AI</span></span>
    </a>
  )
}

function FinancePreview() {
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
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID

  async function handleGoogleSuccess(credentialResponse) {
    const googleIdToken = credentialResponse.credential
    if (!googleIdToken) {
      setLoading(false)
      setError('Google did not return an ID token. Please try signing in again.')
      return
    }

    setLoading(true)
    setError('')
    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/google`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: googleIdToken }),
      })
      const contentType = response.headers.get('content-type') || ''
      const result = contentType.includes('application/json')
        ? await response.json()
        : await response.text()

      if (!response.ok) {
        const backendMessage = typeof result === 'string'
          ? result
          : result?.message || result?.error
        throw new Error(backendMessage || `Sign-in failed (HTTP ${response.status}). Please try again.`)
      }

      if (!result || typeof result.token !== 'string' || !result.token
        || result.id === undefined || result.id === null
        || typeof result.name !== 'string' || !result.name
        || typeof result.email !== 'string' || !result.email) {
        throw new Error('The server response is missing the authentication token or required user details.')
      }

      const user = {
        id: result.id,
        name: result.name,
        email: result.email,
        picture: result.picture,
      }
      localStorage.setItem('finsight-auth', JSON.stringify({ token: result.token, user }))
      window.dispatchEvent(new Event('finsight:authenticated'))
      navigate('/')
    } catch (requestError) {
      setError(requestError instanceof TypeError
        ? 'Could not reach the sign-in server. Check that the backend is running and try again.'
        : requestError.message || 'Sign-in failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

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
          {googleClientId
            ? <div className={`google-login-container ${loading ? 'google-login-loading' : ''}`} aria-busy={loading}>
                <GoogleLogin
                  onSuccess={handleGoogleSuccess}
                  onError={() => {
                    setLoading(false)
                    setError('Google sign-in could not be completed. Please try again.')
                  }}
                  click_listener={() => {
                    setError('')
                  }}
                  text="continue_with"
                  theme="outline"
                  shape="rectangular"
                  size="large"
                  logo_alignment="left"
                  width={Math.min(400, window.innerWidth <= 680
                    ? window.innerWidth - 48
                    : Math.max(200, Math.round(window.innerWidth * 0.4 - 60)))}
                  containerProps={{ className: 'google-login-button' }}
                />
                {loading && <div className="google-login-progress" role="status">Signing you in…</div>}
              </div>
            : <div className="login-message" role="alert">Google sign-in is not configured. Set VITE_GOOGLE_CLIENT_ID in the client environment.</div>}
          {error && <div className="login-message login-error" role="alert">{error}</div>}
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
