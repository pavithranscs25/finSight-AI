import { lazy, Suspense, useEffect } from 'react'
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import Sidebar from './components/Sidebar.jsx'
import Topbar from './components/Topbar.jsx'
import { getAuthSession, getAuthenticatedUser } from './api/client.js'

const Dashboard = lazy(() => import('./pages/Dashboard.jsx'))
const Transactions = lazy(() => import('./pages/Transactions.jsx'))
const Analytics = lazy(() => import('./pages/Analytics.jsx'))
const Budgets = lazy(() => import('./pages/Budgets.jsx'))
const Insights = lazy(() => import('./pages/Insights.jsx'))
const Settings = lazy(() => import('./pages/Settings.jsx'))
const HelpSupport = lazy(() => import('./pages/HelpSupport.jsx'))
const Login = lazy(() => import('./pages/Login.jsx'))

const pageMeta = {
  '/': ['Your overview', 'YOUR FINANCIAL HOME'],
  '/transactions': ['Transactions', 'YOUR MONEY, IN MOTION'],
  '/analytics': ['Analytics', 'THE BIGGER PICTURE'],
  '/budgets': ['Budgets', 'PLAN WITH PURPOSE'],
  '/insights': ['AI insights', 'A LITTLE MORE CLARITY'],
  '/settings': ['Settings', 'MAKE IT YOURS'],
  '/help': ['Help & support', 'HERE WHEN YOU NEED US'],
}

export default function App() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [title, eyebrow] = pageMeta[pathname] || pageMeta['/']
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  useEffect(() => {
    const redirectToLogin = () => navigate('/login', { replace: true })
    window.addEventListener('finsight:unauthorized', redirectToLogin)
    return () => window.removeEventListener('finsight:unauthorized', redirectToLogin)
  }, [navigate])

  if (pathname === '/login') {
    return <Suspense fallback={<div className="loading-screen" role="status">Loading FinSight AI...</div>}><Login /></Suspense>
  }

  if (!getAuthSession() || !getAuthenticatedUser()) {
    return <Navigate to="/login" replace />
  }

  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main-area">
        <Topbar title={title} eyebrow={eyebrow} />
        <div className="page-content">
          <Suspense fallback={<div className="loading-screen" role="status">Loading your finance overview...</div>}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/transactions" element={<Transactions />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/budgets" element={<Budgets />} />
              <Route path="/insights" element={<Insights />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/help" element={<HelpSupport />} />
              <Route path="*" element={<Dashboard />} />
            </Routes>
          </Suspense>
        </div>
        <footer className="app-footer"><span>© FinSight AI</span><span>Thoughtful money management, made simple.</span><span><i /> Account data from your finance service</span></footer>
      </main>
    </div>
  )
}
