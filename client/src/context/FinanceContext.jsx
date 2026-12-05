import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { getAuthenticatedUser } from '../api/client.js'
import { initialBudgets } from '../data/financeData.js'

const FinanceContext = createContext(null)

function readStorage(key, fallback) {
  try {
    const stored = localStorage.getItem(key)
    return stored ? JSON.parse(stored) : fallback
  } catch (error) {
    console.error(`Unable to read ${key} from local storage.`, error)
    return fallback
  }
}

function readBudgets() {
  const savedBudgets = readStorage('finsight-budgets', [])
  if (!Array.isArray(savedBudgets) || localStorage.getItem('finsight-budgets-user-created') === 'true') {
    return Array.isArray(savedBudgets) ? savedBudgets : []
  }

  return savedBudgets.filter(budget => {
    const sample = initialBudgets.find(item => item.category === budget.category)
    return !sample
      || Number(budget.limit) !== sample.limit
      || Number(budget.spent) !== sample.spent
      || budget.color !== sample.color
  })
}

export function FinanceProvider({ children }) {
  const [budgets, setBudgets] = useState(readBudgets)
  const [settings, setSettings] = useState(() => {
    const user = getAuthenticatedUser()
    return {
      ...readStorage('finsight-settings', {}),
      name: user?.name || '',
      email: user?.email || '',
      currency: readStorage('finsight-settings', {}).currency || 'INR',
      weeklySummary: readStorage('finsight-settings', {}).weeklySummary ?? true,
      budgetAlerts: readStorage('finsight-settings', {}).budgetAlerts ?? true,
    }
  })

  useEffect(() => {
    localStorage.removeItem('finsight-transactions')
    const refreshAccount = () => {
      const user = getAuthenticatedUser()
      setSettings(current => ({
        ...current,
        name: user?.name || '',
        email: user?.email || '',
      }))
    }
    window.addEventListener('finsight:authenticated', refreshAccount)
    window.addEventListener('finsight:unauthorized', refreshAccount)
    return () => {
      window.removeEventListener('finsight:authenticated', refreshAccount)
      window.removeEventListener('finsight:unauthorized', refreshAccount)
    }
  }, [])
  useEffect(() => localStorage.setItem('finsight-budgets', JSON.stringify(budgets)), [budgets])
  useEffect(() => localStorage.setItem('finsight-settings', JSON.stringify({
    currency: settings.currency,
    weeklySummary: settings.weeklySummary,
    budgetAlerts: settings.budgetAlerts,
  })), [settings.currency, settings.weeklySummary, settings.budgetAlerts])

  const value = useMemo(() => ({
    budgets,
    setBudgets,
    settings,
    setSettings,
  }), [budgets, settings])

  return <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>
}

export function useFinance() {
  const context = useContext(FinanceContext)
  if (!context) throw new Error('useFinance must be used within FinanceProvider')
  return context
}
