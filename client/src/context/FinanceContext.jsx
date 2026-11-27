import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { initialBudgets, initialTransactions } from '../data/financeData.js'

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

export function FinanceProvider({ children }) {
  const [transactions, setTransactions] = useState(() => readStorage('finsight-transactions', initialTransactions))
  const [budgets, setBudgets] = useState(() => readStorage('finsight-budgets', initialBudgets))
  const [settings, setSettings] = useState(() => readStorage('finsight-settings', {
    name: 'Aarav Mehta',
    email: 'aarav.mehta@email.com',
    currency: 'INR',
    weeklySummary: true,
    budgetAlerts: true,
  }))

  useEffect(() => localStorage.setItem('finsight-transactions', JSON.stringify(transactions)), [transactions])
  useEffect(() => localStorage.setItem('finsight-budgets', JSON.stringify(budgets)), [budgets])
  useEffect(() => localStorage.setItem('finsight-settings', JSON.stringify(settings)), [settings])

  const value = useMemo(() => ({
    transactions,
    setTransactions,
    budgets,
    setBudgets,
    settings,
    setSettings,
  }), [transactions, budgets, settings])

  return <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>
}

export function useFinance() {
  const context = useContext(FinanceContext)
  if (!context) throw new Error('useFinance must be used within FinanceProvider')
  return context
}
