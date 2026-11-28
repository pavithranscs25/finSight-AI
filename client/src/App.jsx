import { lazy, Suspense, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Sidebar from './components/Sidebar.jsx'
import Topbar from './components/Topbar.jsx'

const Dashboard = lazy(() => import('./pages/Dashboard.jsx'))
const Transactions = lazy(() => import('./pages/Transactions.jsx'))
const Analytics = lazy(() => import('./pages/Analytics.jsx'))
const Budgets = lazy(() => import('./pages/Budgets.jsx'))
const Insights = lazy(() => import('./pages/Insights.jsx'))
const Settings = lazy(() => import('./pages/Settings.jsx'))
const Login = lazy(() => import('./pages/Login.jsx'))

const pageMeta = {
  '/': ['Good morning, Aarav', 'MONDAY, MARCH 17, 2025'],
  '/transactions': ['Transactions', 'YOUR MONEY, IN MOTION'],
  '/analytics': ['Analytics', 'THE BIGGER PICTURE'],
  '/budgets': ['Budgets', 'PLAN WITH PURPOSE'],
  '/insights': ['AI insights', 'A LITTLE MORE CLARITY'],
  '/settings': ['Settings', 'MAKE IT YOURS'],
}

export default function App() {
  const { pathname } = useLocation()
  const [title, eyebrow] = pageMeta[pathname] || pageMeta['/']
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])

  if (pathname === '/login') {
    return <Suspense fallback={<div className="loading-screen" role="status">Loading FinSight AI...</div>}><Login /></Suspense>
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
              <Route path="*" element={<Dashboard />} />
            </Routes>
          </Suspense>
        </div>
        <footer className="app-footer"><span>© FinSight AI</span><span>Thoughtful money management, made simple.</span><span><i /> All data stored locally</span></footer>
      </main>
    </div>
  )
}
